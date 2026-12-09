import math

import networkx as nx
import pandas as pd
import plotly.graph_objects as go
import streamlit as st


COMMUNITY_COLORS = {
    "Programming & Web": "#3B82F6",
    "Databases": "#10B981",
    "Cloud, DevOps & Infra": "#14B8A6",
    "Data Science & AI": "#A855F7",
}
COMMUNITY_LAYOUT = {
    "Programming & Web": {
        "center": (-1.25, 0.88),
        "label": "KOMUNITAS WEB & API",
        "fill": "rgba(37,99,235,.10)",
    },
    "Data Science & AI": {
        "center": (1.25, 0.88),
        "label": "KOMUNITAS DATA SCIENCE & AI",
        "fill": "rgba(124,58,237,.12)",
    },
    "Databases": {
        "center": (-1.25, -0.95),
        "label": "DB & CLOUD DEVOPS",
        "fill": "rgba(13,148,136,.12)",
    },
    "Cloud, DevOps & Infra": {
        "center": (1.25, -0.95),
        "label": "IT SUPPORT & JARINGAN",
        "fill": "rgba(217,119,6,.10)",
    },
}
DATABASE_SKILLS = {
    "bigquery",
    "mongodb",
    "mysql",
    "nosql",
    "postgresql",
    "redis",
    "sql",
    "sql server",
    "sqlite",
}
DATA_SCIENCE_SKILLS = {
    "artificial intelligence",
    "generative ai / llm",
    "machine learning",
    "pandas",
    "python",
    "pytorch",
    "scikit-learn",
    "statistics",
    "tensorflow",
}
PROGRAMMING_SKILLS = {
    ".net",
    "c#",
    "c++",
    "css",
    "git",
    "go",
    "html",
    "java",
    "javascript",
    "node.js",
    "react",
    "rest api",
    "typescript",
}


def _format_number(value: int) -> str:
    return f"{int(value):,}".replace(",", ".")


def _format_percent(value: float) -> str:
    return f"{value * 100:.1f}".replace(".", ",") + "%"


def _format_lift(value: float) -> str:
    return f"{value:.2f}".replace(".", ",") + "x"


def _skill_counts(df_clean: pd.DataFrame) -> pd.Series:
    if "skills_extracted" not in df_clean.columns:
        return pd.Series(dtype="int64")
    skills = (
        df_clean["skills_extracted"]
        .fillna("")
        .astype(str)
        .str.replace("|", ";", regex=False)
        .str.split(";")
        .explode()
        .str.strip()
    )
    return skills.loc[skills.ne("")].value_counts()


def _community(skill: str) -> str:
    normalized = skill.strip().lower()
    if normalized in DATA_SCIENCE_SKILLS:
        return "Data Science & AI"
    if normalized in DATABASE_SKILLS:
        return "Databases"
    if normalized in PROGRAMMING_SKILLS:
        return "Programming & Web"
    return "Cloud, DevOps & Infra"


def _skill_tokens(value: object) -> list[str]:
    return [skill.strip() for skill in str(value).split(",") if skill.strip()]


def _network_edges(
    rules_raw: pd.DataFrame,
    rules_niche: pd.DataFrame,
    segment_id: str,
    limit: int,
) -> pd.DataFrame:
    parts = [rules_raw] if not rules_raw.empty else []
    if segment_id == "ALL" and not rules_niche.empty:
        parts.append(rules_niche)
    if not parts:
        return pd.DataFrame()

    rules = pd.concat(parts, ignore_index=True)
    rules = rules.loc[rules["lift"] > 1].copy()
    edges = []
    for _, row in rules.iterrows():
        antecedents = _skill_tokens(row["antecedents_str"])
        consequents = _skill_tokens(row["consequents_str"])
        if len(antecedents) != 1 or len(consequents) != 1:
            continue
        source, target = antecedents[0], consequents[0]
        if source == target:
            continue
        edges.append(
            {
                "source": source,
                "target": target,
                "support_count": int(row.get("support_count", 0)),
                "confidence": float(row["confidence"]),
                "lift": float(row["lift"]),
                "support": float(row["support"]),
            }
        )
    if not edges:
        return pd.DataFrame()

    edge_data = pd.DataFrame(edges)
    edge_data["score"] = edge_data["support_count"] * edge_data["lift"].map(math.log1p)
    edge_data = edge_data.sort_values(
        ["score", "support_count", "lift"], ascending=False
    ).drop_duplicates(["source", "target"])

    selected = {}
    for community in COMMUNITY_COLORS:
        candidates = edge_data.loc[
            edge_data.apply(
                lambda edge: (
                    _community(edge["source"]) == community
                    or _community(edge["target"]) == community
                ),
                axis=1,
            )
        ]
        if not candidates.empty:
            highest_lift = candidates.nlargest(1, "lift").iloc[0]
            selected[(highest_lift["source"], highest_lift["target"])] = highest_lift
        seen_pairs = set()
        for _, edge in candidates.iterrows():
            undirected_pair = frozenset((edge["source"], edge["target"]))
            if undirected_pair in seen_pairs:
                continue
            seen_pairs.add(undirected_pair)
            selected[(edge["source"], edge["target"])] = edge
            if len(seen_pairs) == 3:
                break

    for _, edge in edge_data.iterrows():
        if len(selected) >= limit:
            break
        selected.setdefault((edge["source"], edge["target"]), edge)
    chosen = pd.DataFrame(selected.values())
    return chosen.sort_values(
        ["score", "support_count", "lift"], ascending=False
    ).head(limit).reset_index(drop=True)


def _graph_layout(graph: nx.DiGraph) -> dict[str, tuple[float, float]]:
    positions = {}
    for community, details in COMMUNITY_LAYOUT.items():
        nodes = [node for node in graph.nodes if _community(node) == community]
        if not nodes:
            continue
        community_graph = graph.subgraph(nodes).to_undirected()
        local_positions = nx.spring_layout(
            community_graph,
            seed=41,
            k=0.8,
            scale=0.55,
            center=details["center"],
            weight="lift",
        )
        positions.update(
            {node: (float(position[0]), float(position[1])) for node, position in local_positions.items()}
        )
    return positions


def _ecosystem_figure(
    edges: pd.DataFrame,
    skill_counts: pd.Series,
    transaction_count: int,
) -> go.Figure | None:
    if edges.empty:
        return None

    graph = nx.DiGraph()
    for _, edge in edges.iterrows():
        graph.add_edge(
            edge["source"],
            edge["target"],
            lift=float(edge["lift"]),
            confidence=float(edge["confidence"]),
            support_count=int(edge["support_count"]),
        )
    positions = _graph_layout(graph)
    max_lift = max(float(edge["lift"]) for _, edge in edges.iterrows())
    max_support = max(int(skill_counts.get(node, 0)) for node in graph.nodes) or 1

    fig = go.Figure()
    for community, details in COMMUNITY_LAYOUT.items():
        if not any(_community(node) == community for node in graph.nodes):
            continue
        cx, cy = details["center"]
        fig.add_shape(
            type="circle",
            x0=cx - 0.78,
            y0=cy - 0.63,
            x1=cx + 0.78,
            y1=cy + 0.63,
            fillcolor=details["fill"],
            line=dict(color="rgba(148,163,184,.12)", width=1),
            layer="below",
        )
        fig.add_annotation(
            x=cx,
            y=cy + 0.52,
            text=details["label"],
            showarrow=False,
            font=dict(size=8, color="#AAB8CF"),
        )

    for _, edge in edges.iterrows():
        source = edge["source"]
        target = edge["target"]
        x0, y0 = positions[source]
        x1, y1 = positions[target]
        community_color = COMMUNITY_COLORS[_community(source)]
        lift = float(edge["lift"])
        line_width = 1 + 4.2 * math.sqrt(lift / max_lift)
        hover = (
            f"{source} â†’ {target}<br>"
            f"Support: {_format_number(edge['support_count'])} lowongan<br>"
            f"Confidence: {_format_percent(edge['confidence'])}<br>"
            f"Lift: {_format_lift(lift)}"
        )
        fig.add_trace(
            go.Scatter(
                x=[x0, x1],
                y=[y0, y1],
                mode="lines",
                line=dict(color=community_color, width=line_width),
                hovertext=[hover, hover],
                hoverinfo="text",
                showlegend=False,
            )
        )
        fig.add_annotation(
            x=x1,
            y=y1,
            ax=x0,
            ay=y0,
            xref="x",
            yref="y",
            axref="x",
            ayref="y",
            showarrow=True,
            arrowhead=2,
            arrowsize=0.7,
            arrowwidth=line_width,
            arrowcolor=community_color,
            text="",
        )

    for _, edge in edges.nlargest(10, "score").iterrows():
        x0, y0 = positions[edge["source"]]
        x1, y1 = positions[edge["target"]]
        fig.add_annotation(
            x=(x0 + x1) / 2,
            y=(y0 + y1) / 2,
            text=_format_lift(float(edge["lift"])),
            showarrow=False,
            bgcolor="rgba(9,13,22,.86)",
            borderpad=2,
            font=dict(size=8, color="#E2E8F0"),
        )

    for community, color in COMMUNITY_COLORS.items():
        community_nodes = [
            node for node in graph.nodes if _community(node) == community
        ]
        if not community_nodes:
            continue
        node_counts = [int(skill_counts.get(node, 0)) for node in community_nodes]
        fig.add_trace(
            go.Scatter(
                x=[positions[node][0] for node in community_nodes],
                y=[positions[node][1] for node in community_nodes],
                mode="markers+text",
                name=community,
                text=[
                    f"{node} ({_format_number(int(skill_counts.get(node, 0)))})"
                    for node in community_nodes
                ],
                textposition="bottom center",
                textfont=dict(size=8, color="#F8FAFC"),
                hovertext=[
                    f"{node}<br>Support: {_format_number(count)} lowongan"
                    f" ({_format_percent(count / transaction_count)})<br>{community}"
                    for node, count in zip(community_nodes, node_counts)
                ],
                hoverinfo="text",
                marker=dict(
                    size=[
                        12 + 15 * math.sqrt(count / max_support)
                        for count in node_counts
                    ],
                    color=color,
                    line=dict(width=1.5, color="#E2E8F0"),
                    opacity=0.96,
                ),
                showlegend=False,
            )
        )

    fig.update_layout(
        height=560,
        margin=dict(l=8, r=8, t=8, b=8),
        hovermode="closest",
        paper_bgcolor="rgba(11, 19, 36, 0.82)",
        plot_bgcolor="rgba(15, 23, 42, 0.82)",
        xaxis=dict(
            range=[-2.25, 2.25],
            visible=False,
            fixedrange=True,
            scaleanchor="y",
            scaleratio=1,
        ),
        yaxis=dict(range=[-1.75, 1.72], visible=False, fixedrange=True),
        showlegend=False,
    )
    return fig


def _focus_rules(
    rules_raw: pd.DataFrame, focus: str
) -> tuple[pd.DataFrame, pd.DataFrame]:
    if rules_raw.empty:
        return pd.DataFrame(), pd.DataFrame()

    incoming = []
    outgoing = []
    for _, row in rules_raw.iterrows():
        antecedents = _skill_tokens(row["antecedents_str"])
        consequents = _skill_tokens(row["consequents_str"])
        if len(antecedents) != 1 or len(consequents) != 1:
            continue
        confidence = float(row["confidence"])
        lift = float(row["lift"])
        if consequents[0] == focus and confidence >= 0.5 and lift > 1:
            incoming.append(row)
        if antecedents[0] == focus and confidence >= 0.25 and lift > 2:
            outgoing.append(row)

    columns = list(rules_raw.columns)
    incoming_df = pd.DataFrame(incoming, columns=columns)
    outgoing_df = pd.DataFrame(outgoing, columns=columns)
    if not incoming_df.empty:
        incoming_df = (
            incoming_df.sort_values(
                ["confidence", "support_count", "lift"], ascending=False
            )
            .drop_duplicates("antecedents_str")
            .head(4)
        )
    if not outgoing_df.empty:
        outgoing_df = (
            outgoing_df.sort_values(
                ["confidence", "support_count", "lift"], ascending=False
            )
            .drop_duplicates("consequents_str")
            .head(3)
        )
    return incoming_df, outgoing_df


def _ego_figure(
    focus: str,
    focus_count: int,
    incoming: pd.DataFrame,
    outgoing: pd.DataFrame,
) -> go.Figure | None:
    if incoming.empty and outgoing.empty:
        return None

    fig = go.Figure()
    incoming_y = (
        [0.82 - 1.64 * index / max(len(incoming) - 1, 1) for index in range(len(incoming))]
        if not incoming.empty
        else []
    )
    outgoing_y = (
        [0.82 - 1.64 * index / max(len(outgoing) - 1, 1) for index in range(len(outgoing))]
        if not outgoing.empty
        else []
    )

    for direction, frame, y_positions in [
        ("incoming", incoming, incoming_y),
        ("outgoing", outgoing, outgoing_y),
    ]:
        for (_, row), y_pos in zip(frame.iterrows(), y_positions):
            neighbor = (
                _skill_tokens(row["antecedents_str"])[0]
                if direction == "incoming"
                else _skill_tokens(row["consequents_str"])[0]
            )
            x0, x1 = (-0.68, -0.12) if direction == "incoming" else (0.12, 0.68)
            source_x, target_x = (x0, x1) if direction == "incoming" else (x0, x1)
            color = COMMUNITY_COLORS[_community(neighbor)]
            lift = float(row["lift"])
            hover = (
                f"{row['antecedents_str']} â†’ {row['consequents_str']}<br>"
                f"Confidence: {_format_percent(float(row['confidence']))}<br>"
                f"Lift: {_format_lift(lift)}"
            )
            fig.add_trace(
                go.Scatter(
                    x=[source_x, target_x],
                    y=[y_pos, 0] if direction == "incoming" else [0, y_pos],
                    mode="lines",
                    line=dict(color=color, width=1.3 + min(lift, 10) / 3),
                    hovertext=[hover, hover],
                    hoverinfo="text",
                    showlegend=False,
                )
            )
            fig.add_annotation(
                x=target_x if direction == "incoming" else target_x,
                y=0 if direction == "incoming" else y_pos,
                ax=source_x if direction == "incoming" else source_x,
                ay=y_pos if direction == "incoming" else 0,
                xref="x",
                yref="y",
                axref="x",
                ayref="y",
                showarrow=True,
                arrowhead=2,
                arrowsize=0.7,
                arrowwidth=1.2 + min(lift, 10) / 3,
                arrowcolor=color,
                text="",
            )

    for frame, y_positions, direction in [
        (incoming, incoming_y, "incoming"),
        (outgoing, outgoing_y, "outgoing"),
    ]:
        for (_, row), y_pos in zip(frame.iterrows(), y_positions):
            neighbor = (
                _skill_tokens(row["antecedents_str"])[0]
                if direction == "incoming"
                else _skill_tokens(row["consequents_str"])[0]
            )
            x_pos = -0.88 if direction == "incoming" else 0.88
            text = (
                f"{neighbor} ({_format_percent(float(row['confidence']))})"
                if direction == "incoming"
                else f"â†’ {neighbor} ({_format_percent(float(row['confidence']))})"
            )
            fig.add_trace(
                go.Scatter(
                    x=[x_pos],
                    y=[y_pos],
                    mode="markers+text",
                    text=[text],
                    textposition="middle left" if direction == "incoming" else "middle right",
                    textfont=dict(size=9, color="#334155"),
                    hovertext=[f"{hover_text}<br>Lift: {_format_lift(float(row['lift']))}" for hover_text in [neighbor]],
                    hoverinfo="text",
                    marker=dict(
                        size=15,
                        color=COMMUNITY_COLORS[_community(neighbor)],
                        line=dict(width=1.5, color="#FFFFFF"),
                    ),
                    showlegend=False,
                )
            )

    fig.add_trace(
        go.Scatter(
            x=[0],
            y=[0],
            mode="markers+text",
            text=[f"{focus.upper()} ({_format_number(focus_count)})"],
            textposition="middle center",
            textfont=dict(size=10, color="#FFFFFF", family="Inter"),
            hovertext=[f"{focus}<br>Support: {_format_number(focus_count)} lowongan"],
            hoverinfo="text",
            marker=dict(size=38, color="#2563EB", line=dict(width=2, color="#FFFFFF")),
            showlegend=False,
        )
    )
    fig.update_layout(paper_bgcolor="rgba(0,0,0,0)", plot_bgcolor="rgba(0,0,0,0)", 
        height=250,
        margin=dict(l=8, r=8, t=8, b=8),
        xaxis=dict(range=[-1.48, 1.48], visible=False, fixedrange=True),
        yaxis=dict(range=[-1.12, 1.12], visible=False, fixedrange=True),
        hovermode="closest",
    )
    return fig


def _render_ego_summary(
    focus: str,
    incoming: pd.DataFrame,
    outgoing: pd.DataFrame,
) -> None:
    rows = []
    for direction, frame in [("Masuk", incoming), ("Keluar", outgoing)]:
        for _, row in frame.iterrows():
            antecedent = _skill_tokens(row["antecedents_str"])[0]
            consequent = _skill_tokens(row["consequents_str"])[0]
            rows.append(
                {
                    "ARAH ATURAN": f"{direction} ({antecedent} â†’ {consequent})",
                    "PASANGAN SKILL": f"{antecedent} â†’ {consequent}",
                    "CONF": _format_percent(float(row["confidence"])),
                    "LIFT": _format_lift(float(row["lift"])),
                }
            )
    st.markdown(f"##### RINGKASAN ATURAN MASUK & KELUAR TERKUAT ({focus.upper()})")
    if not rows:
        st.info("Tidak ada aturan satu-hop dengan Lift > 1 untuk skill ini.")
        return
    st.dataframe(
        pd.DataFrame(rows),
        width="stretch",
        hide_index=True,
        height=min(300, 38 + 35 * len(rows)),
    )


def _render_focus(
    rules_raw: pd.DataFrame,
    rules_niche: pd.DataFrame,
    segment_id: str,
    skill_counts: pd.Series,
    transaction_count: int,
) -> None:
    st.markdown("#### Focus-Skill Ego Network (Sub-Jaringan 1-Hop)")
    st.caption("Aturan masuk (? â†’ Skill) di kiri dan aturan keluar (Skill â†’ ?) di kanan.")
    if skill_counts.empty:
        st.info("Data skill tidak tersedia untuk membangun ego network.")
        return

    skills = list(skill_counts.index)
    default_skill = "Python" if "Python" in skill_counts.index else skills[0]
    if st.session_state.get("network_focus_active") not in skill_counts.index:
        st.session_state["network_focus_active"] = default_skill
    if st.session_state.get("network_focus_select") not in skill_counts.index:
        st.session_state["network_focus_select"] = st.session_state["network_focus_active"]

    focus_col, button_col = st.columns([5, 1])
    with focus_col:
        selected_focus = st.selectbox(
            "Fokus Skill",
            options=skills,
            format_func=lambda skill: (
                f"{skill} (Support "
                f"{_format_percent(int(skill_counts[skill]) / transaction_count)}"
                f" â€¢ {_format_number(int(skill_counts[skill]))} Lowongan)"
            ),
            key="network_focus_select",
        )
    with button_col:
        st.markdown("<div style='height:28px'></div>", unsafe_allow_html=True)
        if st.button("Ganti Skill", key="network_change_focus"):
            st.session_state["network_focus_active"] = selected_focus

    focus = st.session_state["network_focus_active"]
    focus_count = int(skill_counts[focus])
    incoming, outgoing = _focus_rules(rules_raw, focus)
    ego = _ego_figure(focus, focus_count, incoming, outgoing)
    if ego is not None:
        st.plotly_chart(ego, width="stretch", key="network_ego_graph")
    else:
        st.info(f"Belum ada relasi satu-hop untuk {focus}.")
    _render_ego_summary(focus, incoming, outgoing)


def _render_controls(top_edges: int) -> None:
    community_labels = [
        ("Programming & Web", "#3B82F6"),
        ("Databases", "#10B981"),
        ("Cloud, DevOps & Infra", "#14B8A6"),
        ("Data Science & AI", COMMUNITY_COLORS["Data Science & AI"]),
    ]
    legend = "".join(
        f'<span style="display:inline-flex;align-items:center;gap:4px;padding:4px 7px;border-radius:999px;background:{color}16;color:{color};font-size:9px;font-weight:600;white-space:nowrap;">'
        f'<i style="width:7px;height:7px;border-radius:50%;background:{color};"></i>{label}</span>'
        for label, color in community_labels
    )
    cols = st.columns([1.15, 1.0, 1.05, 3.4])
    with cols[0]:
        st.select_slider(
            "Top Edges",
            options=[20, 30, 45, 60, 75],
            value=top_edges,
            format_func=lambda value: f"Top {value} Edges (Lift > 1)",
            label_visibility="collapsed",
            key="network_top_edges",
        )
    with cols[1]:
        st.markdown(
            '<div style="padding:8px 9px;border:1px solid #E2E8F0;border-radius:999px;background:#fff;color:#475569;font-size:9px;text-align:center;white-space:nowrap;">Tebal Garis = Lift</div>',
            unsafe_allow_html=True,
        )
    with cols[2]:
        st.markdown(
            '<div style="padding:8px 9px;border:1px solid #E2E8F0;border-radius:999px;background:#fff;color:#475569;font-size:9px;text-align:center;white-space:nowrap;">Ukuran Node = Support</div>',
            unsafe_allow_html=True,
        )
    with cols[3]:
        st.markdown(
            f'<div style="display:flex;justify-content:flex-end;flex-wrap:wrap;gap:4px;">{legend}</div>',
            unsafe_allow_html=True,
        )


def _render_insight_cards() -> None:
    insights = [
        (
            "Hub Sentralitas #1: Git & REST API",
            "Menghubungkan hampir seluruh rumpun Frontend, Backend, Mobile, hingga DevOps.",
            "#EFF6FF",
            "#2563EB",
        ),
        (
            "Jembatan Lintas Rumpun: Python + SQL",
            "Menjembatani Software Engineering dengan Data Science, ETL, dan analitik.",
            "#F5F3FF",
            "#7C3AED",
        ),
        (
            "Akselerator Infrastruktur: Docker + Cloud",
            "Pengikat utama antara tim pengembang aplikasi modern dengan tim SysAdmin dan DevOps.",
            "#F0FDFA",
            "#0D9488",
        ),
    ]
    cards = "".join(
        f'<div style="padding:13px 15px;border-radius:11px;background:{background};border:1px solid {color}20;">'
        f'<div style="font-size:11px;font-weight:700;color:{color};margin-bottom:6px;">{title}</div>'
        f'<div style="font-size:9px;color:#475569;line-height:1.45;">{description}</div></div>'
        for title, description, background, color in insights
    )
    st.markdown(
        f'<div style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px;margin-top:14px;">{cards}</div>',
        unsafe_allow_html=True,
    )


def render_tab4(
    rules_raw: pd.DataFrame,
    rules_niche: pd.DataFrame,
    df_clean: pd.DataFrame,
    segment_id: str,
) -> None:
    """Render the interactive directed skill network and one-hop ego graph."""
    if df_clean.empty:
        st.info("Dataset bersih tidak ditemukan untuk membangun jaringan skill.")
        return

    skill_counts = _skill_counts(df_clean)
    transaction_count = len(df_clean)
    controls = st.container(border=True)
    with controls:
        top_edges = st.session_state.get("network_top_edges", 45)
        _render_controls(top_edges)

    edges = _network_edges(rules_raw, rules_niche, segment_id, top_edges)
    left, right = st.columns([1.16, 0.94])
    with left:
        st.markdown("#### Graf Berarah Ekosistem Keahlian IT (Directed Skill Network)")
        st.caption("4 komunitas keahlian yang terbentuk alami dari ko-okurensi lowongan kerja IT Indonesia.")
        network = _ecosystem_figure(edges, skill_counts, transaction_count)
        if network is None:
            st.info("Tidak ada relasi dengan Lift > 1 untuk divisualisasikan.")
        else:
            st.plotly_chart(network, width="stretch", key="network_ecosystem")

    with right:
        _render_focus(
            rules_raw,
            rules_niche,
            segment_id,
            skill_counts,
            transaction_count,
        )

    _render_insight_cards()




