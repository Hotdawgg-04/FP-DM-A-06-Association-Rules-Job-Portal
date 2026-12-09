from html import escape
import math

import pandas as pd
import plotly.express as px
import plotly.graph_objects as go
import streamlit as st


SEGMENT_KEYS = {
    "ALL": "ALL",
    "SE": "SE",
    "DS": "DS",
    "Infra/Sup": "INFRA_SUPPORT",
    "Cyber": "CYBERSECURITY",
    "PM/BA/UX": "PM_BA_UIUX",
    "NICHE": "ALL",
}
CORE_SKILLS = [
    ("React", "React"),
    ("JS", "JavaScript"),
    ("Git", "Git"),
    ("REST API", "REST API"),
    ("Postgres", "PostgreSQL"),
    ("MySQL", "MySQL"),
]
RULE_COLORS = {
    "High Lift (â‰¥5x)": "#7C3AED",
    "High Lift (4xâ€“5x)": "#10B981",
    "Core Rules (Sup â‰¥8%)": "#2563EB",
    "Core / Moderate Positive": "#0D9488",
    "Di Bawah Conf 50% / Lift < 1": "#E11D48",
}


def _number(value: int) -> str:
    return f"{int(value):,}".replace(",", ".")


def _decimal(value: float, digits: int = 2) -> str:
    return f"{value:.{digits}f}".replace(".", ",")


def _percent(value: float) -> str:
    return f"{value * 100:.1f}".replace(".", ",") + "%"


def _sensitivity_for_segment(summary: dict, segment_id: str) -> list[dict]:
    segment_key = SEGMENT_KEYS.get(segment_id, "ALL")
    rows = summary.get("sensitivity_table", [])
    matching = [
        row
        for row in rows
        if str(row.get("Segmen", "")).startswith(f"{segment_key} (")
    ]
    if not matching:
        matching = [
            row
            for row in rows
            if str(row.get("Segmen", "")).startswith("ALL (")
        ]
    return sorted(matching, key=lambda row: row["min_support"], reverse=True)


def _transactions(df_clean: pd.DataFrame) -> list[set[str]]:
    if "skills_extracted" not in df_clean.columns:
        return []
    return [
        {skill.strip() for skill in str(value).replace("|", ";").split(";") if skill.strip()}
        for value in df_clean["skills_extracted"].fillna("")
    ]


def _pair_metrics(
    transactions: list[set[str]], antecedent: str, consequent: str
) -> dict | None:
    if not transactions:
        return None
    ant_count = sum(antecedent in row for row in transactions)
    con_count = sum(consequent in row for row in transactions)
    together = sum(antecedent in row and consequent in row for row in transactions)
    if not ant_count or not con_count:
        return None
    total = len(transactions)
    return {
        "support": together / total,
        "support_count": together,
        "confidence": together / ant_count,
        "lift": (together * total) / (ant_count * con_count),
    }


def _rule_category(row: pd.Series) -> str:
    confidence = float(row.get("confidence", 0))
    lift = float(row.get("lift", 0))
    support = float(row.get("support", 0))
    if confidence < 0.5 or lift < 1:
        return "Di Bawah Conf 50% / Lift < 1"
    if lift >= 5:
        return "High Lift (â‰¥5x)"
    if lift >= 4:
        return "High Lift (4xâ€“5x)"
    if support >= 0.08:
        return "Core Rules (Sup â‰¥8%)"
    return "Core / Moderate Positive"


def _combined_rules(
    rules_raw: pd.DataFrame,
    rules_niche: pd.DataFrame,
    segment_id: str,
) -> pd.DataFrame:
    parts = []
    if not rules_raw.empty:
        main_rules = rules_raw.copy()
        main_rules["dataset_source"] = "Rules diekspor"
        parts.append(main_rules)
    if segment_id == "ALL" and not rules_niche.empty:
        niche_rules = rules_niche.copy()
        niche_rules["dataset_source"] = "Niche specialized"
        parts.append(niche_rules)
    if not parts:
        return pd.DataFrame()
    combined = pd.concat(parts, ignore_index=True)
    combined["category_label"] = combined.apply(
        lambda row: (
            "Niche Specialized"
            if row["dataset_source"] == "Niche specialized"
            else _rule_category(row)
        ),
        axis=1,
    )
    return combined


def _kpi_cards(
    summary: dict,
    sensitivity: list[dict],
    rules_raw: pd.DataFrame,
    rules_niche: pd.DataFrame,
    segment_id: str,
    cfg: dict,
) -> tuple[dict, dict | None, float]:
    segment_key = SEGMENT_KEYS.get(segment_id, "ALL")
    segment_metrics = summary.get("segment_metrics", {}).get(segment_key, {})
    segment_thresholds = summary.get("thresholds", {}).get(segment_key, {})
    default_support = float(
        segment_metrics.get(
            "min_support",
            segment_thresholds.get("min_support", cfg.get("default_min_sup", 0.02)),
        )
    )
    support_row = next(
        (
            row
            for row in sensitivity
            if math.isclose(float(row["min_support"]), default_support, abs_tol=1e-9)
        ),
        sensitivity[0] if sensitivity else None,
    )

    frequent_itemsets = int(
        segment_metrics.get(
            "frequent_itemsets",
            support_row.get("Frequent_Itemsets", 0) if support_row else 0,
        )
    )
    rules_exported = int(
        segment_metrics.get(
            "rules_exported_conf20",
            support_row.get("Rules_Conf>=0.20", len(rules_raw)) if support_row else len(rules_raw),
        )
    )
    candidate_rules = int(
        support_row.get("Rules_All", rules_exported) if support_row else rules_exported
    )
    strong_rules = int(
        segment_metrics.get(
            "strong_rules",
            (
                (
                    (rules_raw["confidence"] >= 0.5)
                    & (rules_raw["lift"] > 1)
                ).sum()
                if not rules_raw.empty
                else 0
            ),
        )
    )
    cross_domain = int(
        segment_metrics.get(
            "strong_cross_domain",
            (
                (
                    (rules_raw["confidence"] >= 0.5)
                    & (rules_raw["lift"] > 1)
                    & rules_raw.get("is_cross_domain", pd.Series(False, index=rules_raw.index))
                ).sum()
                if not rules_raw.empty
                else 0
            ),
        )
    )
    niche_count = int(
        summary.get("niche_scan", {}).get("rules_count", len(rules_niche))
    )
    niche_min_lift = (
        float(rules_niche["lift"].min())
        if not rules_niche.empty and "lift" in rules_niche.columns
        else float(summary.get("niche_scan", {}).get("min_lift", 0))
    )
    levels = {
        "L1": int(support_row.get("L1", 0)) if support_row else 0,
        "L2": int(support_row.get("L2", 0)) if support_row else 0,
        "L3": int(support_row.get("L3", 0)) if support_row else 0,
    }
    return (
        {
            "frequent_itemsets": frequent_itemsets,
            "rules_exported": rules_exported,
            "candidate_rules": candidate_rules,
            "strong_rules": strong_rules,
            "cross_domain": cross_domain,
            "niche_count": niche_count,
            "levels": levels,
            "default_support": default_support,
        },
        support_row,
        niche_min_lift,
    )


def _render_kpis(metrics: dict, niche_min_lift: float) -> None:
    cards = [
        (
            "FREQUENT ITEMSETS",
            _number(metrics["frequent_itemsets"]),
            (
                f"Apriori ALL (min_sup={metrics['default_support']:.2f}, max_len=3)"
            ),
            "L1: {L1}  L2: {L2}  L3: {L3}".format(**metrics["levels"]),
            "#2563EB",
            "#EFF6FF",
        ),
        (
            "ATURAN DIEKSPOR",
            _number(metrics["rules_exported"]),
            f"Dari {_number(metrics['candidate_rules'])} kandidat aturan asosiasi",
            "Conf â‰¥ 20%",
            "#0D9488",
            "#ECFDF5",
        ),
        (
            "STRONG RULES (LIFT > 1)",
            _number(metrics["strong_rules"]),
            "Memenuhi Conf â‰¥ 50% & asosiasi positif",
            f"{_number(metrics['cross_domain'])} Cross-Domain",
            "#2563EB",
            "#EFF6FF",
        ),
        (
            "NICHE SPECIALIZED RULES",
            _number(metrics["niche_count"]),
            "Paket skill spesialis (supâ‰¥1%, confâ‰¥60%)",
            f"Lift â†’ {_decimal(niche_min_lift, 1)}x",
            "#7C3AED",
            "#F5F3FF",
        ),
    ]
    html_cards = "".join(
        f'<div style="background:#fff;border:1px solid #E2E8F0;border-radius:11px;padding:13px 14px;min-width:0;box-shadow:0 1px 2px rgba(15,23,42,.04);">'
        f'<div style="display:flex;justify-content:space-between;align-items:center;gap:6px;margin-bottom:8px;">'
        f'<span style="font-size:9px;font-weight:700;letter-spacing:.035em;color:#64748B;border-left:3px solid {color};padding-left:7px;white-space:nowrap;">{escape(title)}</span>'
        f'<span style="font-size:8px;font-weight:700;padding:3px 6px;border-radius:999px;background:{badge_bg};color:{color};white-space:nowrap;">{escape(badge)}</span>'
        f'</div><div style="font:700 25px \'JetBrains Mono\',monospace;color:#0F172A;">{escape(value)}</div>'
        f'<div style="font-size:9px;color:#64748B;margin-top:5px;line-height:1.35;">{escape(description)}</div></div>'
        for title, value, description, badge, color, badge_bg in cards
    )
    st.markdown(
        f'<div style="display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:11px;margin:0 0 15px;">{html_cards}</div>',
        unsafe_allow_html=True,
    )


def _render_sensitivity(sensitivity: list[dict], default_support: float) -> None:
    st.markdown("#### Sensitivitas Parameter min_support (0.10 â†’ 0.01)")
    st.caption("Perbandingan jumlah frequent itemsets dan strong rules untuk tiap ambang support.")
    if not sensitivity:
        st.info("Ringkasan sensitivitas belum tersedia untuk segmen ini.")
        return

    ordered = sorted(sensitivity, key=lambda row: row["min_support"], reverse=True)
    supports = [float(row["min_support"]) for row in ordered]
    tick_labels = []
    for support in supports:
        decimals = 3 if not math.isclose(support * 100, round(support * 100)) else 2
        label = f"{support:.{decimals}f}"
        if math.isclose(support, default_support, abs_tol=1e-9):
            label += " â€¢ OPTIMAL"
        tick_labels.append(label)
    itemsets = [int(row["Frequent_Itemsets"]) for row in ordered]
    strong_rules = [int(row["Rules_Strong(C>=0.5,L>1)"]) for row in ordered]
    segment_label = str(ordered[0].get("Segmen", ""))
    sample_count_text = segment_label.rsplit("N=", 1)[-1].split(")", 1)[0]
    fallback_count = int(sample_count_text.replace(",", "").replace(".", "") or 0)
    optimal_count = next(
        (
            int(row["min_count"])
            for row in ordered
            if math.isclose(float(row["min_support"]), default_support, abs_tol=1e-9)
        ),
        round(default_support * fallback_count),
    )
    st.markdown(
        f"""
        <div style="padding:8px 11px;margin:0 0 8px;border-radius:8px;background:#EFF6FF;border:1px solid #DBEAFE;color:#1D4ED8;font-size:10px;line-height:1.4;">
          <strong>Titik Optimal</strong> &nbsp; min_support = {default_support:.2f} (â‰¥{_number(optimal_count)} job)
          &nbsp; â€” keseimbangan antara cakupan frequent itemsets dan kekuatan aturan.
        </div>
        """,
        unsafe_allow_html=True,
    )
    fig = go.Figure()
    itemset_colors = [
        "#1D4ED8" if math.isclose(value, default_support, abs_tol=1e-9) else "#60A5FA"
        for value in supports
    ]
    strong_colors = [
        "#059669" if math.isclose(value, default_support, abs_tol=1e-9) else "#5EEAD4"
        for value in supports
    ]
    fig.add_bar(
        name="Frequent Itemsets",
        x=tick_labels,
        y=itemsets,
        marker_color=itemset_colors,
        text=itemsets,
        textposition="outside",
        cliponaxis=False,
    )
    fig.add_bar(
        name="Strong Rules",
        x=tick_labels,
        y=strong_rules,
        marker_color=strong_colors,
        text=strong_rules,
        textposition="outside",
        cliponaxis=False,
    )
    fig.update_layout(paper_bgcolor="rgba(0,0,0,0)", plot_bgcolor="rgba(0,0,0,0)", 
        barmode="group",
        height=300,
        margin=dict(l=5, r=8, t=10, b=58),
        legend=dict(orientation="h", y=-0.26, x=0),
        xaxis=dict(title=None, tickfont=dict(size=9), categoryorder="array", categoryarray=tick_labels),
        yaxis=dict(title=None, showgrid=True, gridcolor="#E2E8F0", zeroline=False),
        font=dict(color="#334155", size=9),
        )
    st.plotly_chart(fig, width="stretch", key="model_sensitivity")
    st.caption("Bar kiri: Frequent Itemsets  â€¢  Bar kanan: Strong Rules (Conf â‰¥50%, Lift >1)")


def _rules_for_scatter(
    rules_raw: pd.DataFrame,
    rules_niche: pd.DataFrame,
    comparison_rules: pd.DataFrame,
    track_id: str,
    segment_id: str,
) -> pd.DataFrame:
    parts = []
    if not rules_raw.empty:
        active = rules_raw.copy()
        active["Dataset"] = "Jalur aktif"
        parts.append(active)
    if segment_id == "ALL" and not rules_niche.empty:
        niche = rules_niche.copy()
        niche["Dataset"] = "Niche"
        parts.append(niche)
    if track_id == "B" and not comparison_rules.empty:
        weak = comparison_rules.loc[
            (comparison_rules["confidence"] < 0.5)
            | (comparison_rules["lift"] < 1)
        ].copy()
        if not weak.empty:
            weak["Dataset"] = "Jalur A (pembanding)"
            parts.append(weak)
    if not parts:
        return pd.DataFrame()

    rules = pd.concat(parts, ignore_index=True)
    rules = rules.drop_duplicates(
        subset=["antecedents_str", "consequents_str", "support", "confidence", "lift", "Dataset"]
    )
    rules["Kategori"] = rules.apply(_rule_category, axis=1)
    rules.loc[rules["Dataset"] == "Niche", "Kategori"] = rules.loc[
        rules["Dataset"] == "Niche", "lift"
    ].map(lambda lift: "High Lift (â‰¥5x)" if lift >= 5 else "High Lift (4xâ€“5x)")
    return rules


def _render_scatter(
    rules_raw: pd.DataFrame,
    rules_niche: pd.DataFrame,
    comparison_rules: pd.DataFrame,
    df_clean: pd.DataFrame,
    track_id: str,
    segment_id: str,
) -> None:
    st.markdown("#### Scatter Plot Evaluasi: Support vs Confidence (Warna = Lift)")
    st.caption("Setiap titik merepresentasikan aturan asosiasi; hover untuk melihat metrik dan pasangan skill.")
    rules = _rules_for_scatter(
        rules_raw, rules_niche, comparison_rules, track_id, segment_id
    )
    if rules.empty:
        st.info("Tidak ada rules untuk diplot.")
        return

    fig = px.scatter(
        rules,
        x="support",
        y="confidence",
        color="Kategori",
        color_discrete_map=RULE_COLORS,
        size="support_count" if "support_count" in rules.columns else None,
        size_max=13,
        hover_data={
            "antecedents_str": True,
            "consequents_str": True,
            "lift": ":.2f",
            "Dataset": True,
            "support_count": True if "support_count" in rules.columns else False,
        },
        labels={
            "support": "Support (0.01 â†’ 0.11)",
            "confidence": "Confidence",
            "Kategori": "Kategori Rule",
        },
        opacity=0.76,
    )
    fig.add_hline(
        y=0.5,
        line_dash="dash",
        line_color="#E11D48",
        annotation_text="Conf = 50%",
        annotation_position="bottom right",
        annotation_font_color="#E11D48",
    )

    transactions = _transactions(df_clean)
    named_pairs = [
        ("PyTorch", "TensorFlow", "PyTorch â†” TensorFlow"),
        ("React", "JavaScript", "React â†’ JS"),
        ("C#", ".NET", "C# â†’ .NET"),
        ("MySQL", "PostgreSQL", "MySQL â†’ PostgreSQL"),
        ("Python", "JavaScript", "Python â†” JS"),
    ]
    annotation_offsets = [(-5, -26), (-36, -28), (-25, 30), (10, 28), (24, -26)]
    for (antecedent, consequent, label), (ax, ay) in zip(named_pairs, annotation_offsets):
        metrics = _pair_metrics(transactions, antecedent, consequent)
        if not metrics or not 0.01 <= metrics["support"] <= 0.11:
            continue
        fig.add_annotation(
            x=metrics["support"],
            y=metrics["confidence"],
            text=label,
            showarrow=True,
            arrowhead=1,
            ax=ax,
            ay=ay,
            bgcolor="rgba(255,255,255,.92)",
            bordercolor="#CBD5E1",
            borderpad=3,
            font=dict(size=8, color="#334155"),
        )
    fig.update_layout(paper_bgcolor="rgba(0,0,0,0)", plot_bgcolor="rgba(0,0,0,0)", 
        height=330,
        margin=dict(l=8, r=8, t=10, b=48),
        legend=dict(orientation="h", y=-0.3, x=0, font=dict(size=8)),
        xaxis=dict(range=[0.01, 0.11], tickformat=".0%", gridcolor="#E2E8F0", zeroline=False),
        yaxis=dict(range=[0.18, 1.04], tickformat=".0%", gridcolor="#E2E8F0", zeroline=False),
        font=dict(color="#334155", size=9),
        hovermode="closest",
    )
    st.plotly_chart(fig, width="stretch", key="model_support_confidence")
    legend_html = "".join(
        f'<span style="display:inline-flex;align-items:center;gap:5px;padding:4px 7px;margin:2px;border-radius:999px;background:{color}18;color:{color};font-size:8px;font-weight:600;">'
        f'<i style="width:7px;height:7px;border-radius:50%;background:{color};"></i>{escape(label)}</span>'
        for label, color in [
            ("Ungu/Hijau: High Lift (â‰¥4x)", "#7C3AED"),
            ("Biru: Core Rules (Sup â‰¥8%)", "#2563EB"),
            ("Merah: Conf <50% / Lift <1", "#E11D48"),
        ]
    )
    st.markdown(legend_html, unsafe_allow_html=True)


def _render_heatmap(df_clean: pd.DataFrame) -> None:
    st.markdown("#### Heatmap Asosiasi 1 - 1 (Confidence % pada Core Skills)")
    st.caption("Baris (Antecedent X) - Kolom (Consequent Y); confidence dihitung langsung dari transaksi.")
    transactions = _transactions(df_clean)
    labels = [label for label, _ in CORE_SKILLS]
    skills = [skill for _, skill in CORE_SKILLS]
    confidence_matrix = []
    count_matrix = []
    text_matrix = []
    for antecedent in skills:
        row_values = []
        row_counts = []
        row_text = []
        for consequent in skills:
            metrics = (
                None
                if antecedent == consequent
                else _pair_metrics(transactions, antecedent, consequent)
            )
            value = metrics["confidence"] if metrics else None
            row_values.append(value)
            row_counts.append(metrics["support_count"] if metrics else 0)
            row_text.append("â€”" if value is None else _percent(value))
        confidence_matrix.append(row_values)
        count_matrix.append(row_counts)
        text_matrix.append(row_text)

    fig = go.Figure(
        data=go.Heatmap(
            z=confidence_matrix,
            x=labels,
            y=labels,
            zmin=0,
            zmax=1,
            colorscale=[
                [0, "#EFF6FF"],
                [0.35, "#93C5FD"],
                [0.7, "#3B82F6"],
                [1, "#1D4ED8"],
            ],
            text=text_matrix,
            texttemplate="%{text}",
            customdata=count_matrix,
            colorbar=dict(title="Conf.", tickformat=".0%", thickness=9, len=0.78),
            hovertemplate="Antecedent: %{y}<br>Consequent: %{x}<br>Confidence: %{z:.1%}<br>Co-occur: %{customdata} jobs<extra></extra>",
        )
    )
    fig.update_layout(paper_bgcolor="rgba(0,0,0,0)", plot_bgcolor="rgba(0,0,0,0)", 
        height=310,
        margin=dict(l=4, r=20, t=6, b=36),
        xaxis=dict(title="Kolom (Consequent Y)", side="bottom", tickfont=dict(size=9)),
        yaxis=dict(title="Baris (Antecedent X)", autorange="reversed", tickfont=dict(size=9)),
        font=dict(color="#334155", size=9),
        )
    st.plotly_chart(fig, width="stretch", key="model_core_heatmap")


def _exact_rule(rules: pd.DataFrame, antecedent: str, consequent: str) -> pd.Series | None:
    if rules.empty:
        return None
    matched = rules.loc[
        rules["antecedents_str"].str.strip().eq(antecedent)
        & rules["consequents_str"].str.strip().eq(consequent)
    ]
    return matched.iloc[0] if not matched.empty else None


def _rule_detail(rule: pd.Series | None) -> str:
    if rule is None:
        return "tidak tersedia"
    return f"Conf {_percent(float(rule['confidence']))}, Lift {_decimal(float(rule['lift']), 2)}x"


def _render_insights(
    df_clean: pd.DataFrame,
    comparison_rules: pd.DataFrame,
    track_id: str,
) -> None:
    transactions = _transactions(df_clean)
    react_to_js = _pair_metrics(transactions, "React", "JavaScript")
    js_to_react = _pair_metrics(transactions, "JavaScript", "React")
    swift_to_ios = _pair_metrics(transactions, "Swift", "iOS")
    ios_to_swift = _pair_metrics(transactions, "iOS", "Swift")

    def direction(label: str, metrics: dict | None) -> str:
        value = _percent(metrics["confidence"]) if metrics else "â€”"
        return f"<strong>{escape(label)}</strong> {value}"

    asymmetry = (
        direction("React â†’ JavaScript:", react_to_js)
        + " &nbsp;vs&nbsp; "
        + direction("JavaScript â†’ React:", js_to_react)
        + "<br/>"
        + direction("Swift â†’ iOS:", swift_to_ios)
        + " &nbsp;vs&nbsp; "
        + direction("iOS â†’ Swift:", ios_to_swift)
        + "<br/><span style=\"color:#64748B;\">Support pasangan sama, tetapi confidence bergantung pada arah aturan.</span>"
    )

    python_js = (
        _rule_detail(_exact_rule(comparison_rules, "Python", "JavaScript")),
        _rule_detail(_exact_rule(comparison_rules, "JavaScript", "Python")),
    )
    sql_js = (
        _rule_detail(_exact_rule(comparison_rules, "SQL", "JavaScript")),
        _rule_detail(_exact_rule(comparison_rules, "JavaScript", "SQL")),
    )
    source_label = "Jalur A (SE & DS)" if track_id == "B" else "Jalur A aktif"
    substitution = (
        f"<strong>Python â†” JavaScript</strong>: {escape(python_js[0])} vs {escape(python_js[1])}.<br/>"
        f"<strong>SQL â†” JavaScript</strong>: {escape(sql_js[0])} vs {escape(sql_js[1])}.<br/>"
        f"<span style=\"color:#64748B;\">Contoh metrik berasal dari {source_label}; lift &lt;1 berarti ko-kemunculan di bawah ekspektasi independen. "
    )
    if track_id == "B":
        current_python = _pair_metrics(transactions, "Python", "JavaScript")
        current_sql = _pair_metrics(transactions, "SQL", "JavaScript")
        if current_python and current_sql:
            substitution += (
                f"Di Jalur B, lift keduanya masing-masing {_decimal(current_python['lift'], 2)}x dan "
                f"{_decimal(current_sql['lift'], 2)}x.</span>"
            )
        else:
            substitution += "</span>"
    else:
        substitution += "</span>"

    insight_cards = [
        (
            "1. Asimetri Confidence (A â‡’ B â‰  B â‡’ A)",
            asymmetry,
            "#EFF6FF",
            "#2563EB",
        ),
        (
            "2. Jebakan Support Tinggi namun Lift < 1 (Substitusi)",
            substitution,
            "#FFF1F2",
            "#E11D48",
        ),
    ]
    cards_html = "".join(
        f'<div style="padding:12px 13px;border-radius:9px;background:{bg};border-left:3px solid {color};margin-bottom:9px;">'
        f'<div style="font-size:10.5px;font-weight:700;color:{color};margin-bottom:7px;">{escape(title)}</div>'
        f'<div style="font-size:9.5px;color:#334155;line-height:1.55;">{body}</div></div>'
        for title, body, bg, color in insight_cards
    )
    st.markdown("#### Temuan Evaluasi Kritis: Asimetri Arah & Jebakan Lift < 1")
    st.markdown(
        f'<div style="padding:12px;background:#fff;border:1px solid #E2E8F0;border-radius:11px;">{cards_html}</div>',
        unsafe_allow_html=True,
    )


def _render_rules_table(rules: pd.DataFrame, track_id: str, segment_id: str) -> None:
    st.markdown("#### Tabel Eksplorasi Association Rules Lengkap")
    st.caption(f"{_number(len(rules))} rules; tabel dapat diurutkan melalui header kolom.")
    if rules.empty:
        st.info("Tidak ada association rules untuk ditampilkan.")
        return

    rows = rules.copy()
    rows = rows.sort_values(
        ["support_count", "confidence", "lift"],
        ascending=[False, False, False],
        kind="stable",
    )
    def badge(row: pd.Series) -> str:
        if row["dataset_source"] == "Niche specialized":
            return "ðŸŸ£ Niche Specialized"
        if float(row["lift"]) < 1:
            return "ðŸ”´ Lift < 1 (Substitusi)"
        if float(row["lift"]) >= 4:
            return "ðŸŸ£ High-Lift Stack"
        if bool(row.get("is_cross_domain", False)) and float(row["confidence"]) >= 0.5:
            return "ðŸ”µ Core Cross-Domain"
        if float(row["confidence"]) >= 0.5:
            return "ðŸŸ¢ Core Intra-Domain"
        return "ðŸŸ¡ Moderate Positive"

    table = pd.DataFrame(
        {
            "ANTECEDENTS (X)": rows["antecedents_str"],
            "CONSEQUENTS (Y)": rows["consequents_str"],
            "PASANGAN DOMAIN": rows["domain_pair"].fillna("â€”"),
            "SUPPORT (N)": rows.apply(
                lambda row: (
                    f"{_percent(float(row['support']))} "
                    f"({_number(int(row['support_count']))})"
                ),
                axis=1,
            ),
            "CONF": rows["confidence"].map(_percent),
            "LIFT": rows["lift"].map(lambda value: f"{_decimal(float(value), 2)}x"),
            "CONVICTION": rows["conviction"].map(
                lambda value: "âˆž" if math.isinf(float(value)) else _decimal(float(value), 2)
            ),
            "KATEGORI RULE": rows.apply(badge, axis=1),
        }
    )
    header_col, download_col = st.columns([4, 1])
    with header_col:
        st.caption("Sorting tersedia di header; gunakan toolbar tabel untuk mencari rules.")
    with download_col:
        st.download_button(
            "Unduh CSV",
            data=table.to_csv(index=False).encode("utf-8-sig"),
            file_name=f"association_rules_{track_id}_{segment_id}.csv",
            mime="text/csv",
            width="stretch",
            icon=":material/download:",
        )
    st.dataframe(
        table,
        width="stretch",
        hide_index=True,
        height=420,
        column_config={
            "ANTECEDENTS (X)": st.column_config.TextColumn(width="medium"),
            "CONSEQUENTS (Y)": st.column_config.TextColumn(width="medium"),
            "PASANGAN DOMAIN": st.column_config.TextColumn(width="medium"),
            "SUPPORT (N)": st.column_config.TextColumn(width="small"),
            "CONF": st.column_config.TextColumn(width="small"),
            "LIFT": st.column_config.TextColumn(width="small"),
            "CONVICTION": st.column_config.TextColumn(width="small"),
            "KATEGORI RULE": st.column_config.TextColumn(width="medium"),
        },
    )


def render_tab3(
    rules_raw: pd.DataFrame,
    rules_niche: pd.DataFrame,
    comparison_rules: pd.DataFrame,
    df_clean: pd.DataFrame,
    model_summary: dict,
    track_id: str,
    segment_id: str,
    cfg: dict,
) -> None:
    """Render the interactive Apriori evaluation tab."""
    sensitivity = _sensitivity_for_segment(model_summary, segment_id)
    metrics, _, niche_min_lift = _kpi_cards(
        model_summary,
        sensitivity,
        rules_raw,
        rules_niche,
        segment_id,
        cfg,
    )
    _render_kpis(metrics, niche_min_lift)

    first_left, first_right = st.columns(2)
    with first_left:
        _render_sensitivity(sensitivity, metrics["default_support"])
    with first_right:
        _render_scatter(
            rules_raw,
            rules_niche,
            comparison_rules,
            df_clean,
            track_id,
            segment_id,
        )

    second_left, second_right = st.columns(2)
    with second_left:
        _render_heatmap(df_clean)
    with second_right:
        _render_insights(df_clean, comparison_rules, track_id)

    st.markdown("")
    _render_rules_table(
        _combined_rules(rules_raw, rules_niche, segment_id),
        track_id,
        segment_id,
    )


