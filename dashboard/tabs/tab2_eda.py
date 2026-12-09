from html import escape
import math

import pandas as pd
import plotly.express as px
import streamlit as st


REGION_LABELS = {
    "Jakarta / Jabodetabek": "Jakarta / Jabodetabek",
    "Indonesia (Lainnya / Remote ID)": "Indonesia (Nasional / Remote)",
    "Yogyakarta & Jawa Tengah": "Yogyakarta & Jawa Tengah",
    "Surabaya & Jawa Timur": "Surabaya & Jawa Timur",
    "Bandung & Jawa Barat": "Bandung & Jawa Barat",
    "Medan & Sumatera": "Medan & Sumatera",
    "Bali": "Bali & Nusa Tenggara",
    "Kalimantan": "Kalimantan & Kawasan Timur",
    "Sulawesi & Indonesia Timur": "Kalimantan & Kawasan Timur",
    "Indonesia (Unspecified)": "Kalimantan & Kawasan Timur",
}
REGION_ORDER = [
    "Jakarta / Jabodetabek",
    "Indonesia (Nasional / Remote)",
    "Yogyakarta & Jawa Tengah",
    "Surabaya & Jawa Timur",
    "Bandung & Jawa Barat",
    "Medan & Sumatera",
    "Bali & Nusa Tenggara",
    "Kalimantan & Kawasan Timur",
]
CHART_COLORS = ["#2563EB", "#0D9488", "#D97706", "#8B5CF6", "#0284C7"]
SKILL_COLORS = [
    "#2563EB",
    "#0D9488",
    "#7C3AED",
    "#0891B2",
    "#059669",
    "#D97706",
    "#4F46E5",
    "#0284C7",
    "#10B981",
    "#0F766E",
]


def _number(value: int) -> str:
    return f"{value:,}".replace(",", ".")


def _percent(value: float) -> str:
    return f"{value:.1f}".replace(".", ",") + "%"


def _skills_for_rows(df: pd.DataFrame) -> pd.Series:
    """Split the semicolon-delimited canonical skills into individual skills."""
    skills = df.get("skills_extracted", pd.Series(dtype="object"))
    return (
        skills.fillna("")
        .astype(str)
        .str.split(r"\s*[;|]\s*")
        .explode()
        .str.strip()
        .loc[lambda values: values.ne("")]
    )


def _bar_chart(
    data: pd.DataFrame,
    *,
    x: str,
    y: str,
    text: str,
    color: str,
    height: int = 310,
):
    fig = px.bar(
        data,
        x=x,
        y=y,
        orientation="h",
        text=text,
        color_discrete_sequence=[color],
    )
    fig.update_traces(
        textposition="outside",
        cliponaxis=False,
        marker_line_width=0,
        hovertemplate="%{y}<br>%{x}<extra></extra>",
    )
    fig.update_layout(paper_bgcolor="rgba(0,0,0,0)", plot_bgcolor="rgba(0,0,0,0)", 
        height=height,
        showlegend=False,
        margin=dict(l=4, r=58, t=4, b=4),
        xaxis=dict(showgrid=False, showticklabels=False, zeroline=False),
        yaxis=dict(autorange="reversed", title=None, tickfont=dict(size=11)),
        font=dict(color="#334155", size=11),
    )
    return fig


def _render_preview(df: pd.DataFrame) -> None:
    st.markdown("### Pratinjau Transaksi Lowongan Bersih & Hasil Ekstraksi Skill")
    st.caption(
        "Cari secara langsung pada hasil yang difilter, lalu unduh hasil pencarian sebagai CSV."
    )

    search_col, download_col = st.columns([4, 1])
    with search_col:
        query = st.text_input(
            "Cari transaksi",
            placeholder="Cari portal, jabatan, perusahaan, rumpun IT, mode, atau skillâ€¦",
            label_visibility="collapsed",
            key="eda_transaction_search",
        ).strip()

    columns = [
        ("PORTAL", "source_portal"),
        ("JUDUL LOWONGAN", "job_title"),
        ("PERUSAHAAN", "company_name"),
        ("RUMPUN IT", "domain_label"),
        ("MODE", "work_mode_clean"),
        ("SKILL", "skill_count"),
        ("CONTOH SKILL TEREKSTRAKSI", "skills_extracted"),
    ]
    searchable = df.copy()
    if query:
        search_columns = [
            column
            for _, column in columns
            if column in searchable.columns
        ]
        matches = searchable[search_columns].fillna("").astype(str).agg(" ".join, axis=1)
        searchable = searchable.loc[matches.str.contains(query, case=False, regex=False)]

    result_count = len(searchable)
    page_size = 12
    page_count = max(1, math.ceil(result_count / page_size))
    with download_col:
        export_columns = {
            column: label
            for label, column in columns
            if column in searchable.columns
        }
        csv_data = searchable[list(export_columns)].rename(
            columns=export_columns
        ).to_csv(index=False).encode("utf-8-sig")
        st.download_button(
            "Unduh CSV",
            data=csv_data,
            file_name="pratinjau_lowongan_eda.csv",
            mime="text/csv",
            width="stretch",
            icon=":material/download:",
        )

    st.caption(f"Menampilkan {_number(result_count)} dari {_number(len(df))} lowongan")
    page = 1
    if page_count > 1:
        page = st.selectbox(
            "Halaman pratinjau",
            options=range(1, page_count + 1),
            format_func=lambda value: f"Halaman {value} dari {page_count}",
            label_visibility="collapsed",
            key="eda_transaction_page",
        )

    page_rows = searchable.iloc[(page - 1) * page_size : page * page_size]
    header_html = "".join(f"<th>{escape(label)}</th>" for label, _ in columns)
    rows_html = []
    for _, row in page_rows.iterrows():
        cells = []
        for label, column in columns:
            value = row.get(column, "")
            if label == "CONTOH SKILL TEREKSTRAKSI":
                skills = [
                    skill.strip()
                    for skill in str(value if pd.notna(value) else "").replace("|", ";").split(";")
                    if skill.strip()
                ]
                tags = "".join(
                    f'<span class="eda-skill-tag">{escape(skill)}</span>'
                    for skill in skills[:8]
                )
                if len(skills) > 8:
                    tags += f'<span class="eda-skill-more">+{len(skills) - 8}</span>'
                cells.append(f"<td><div class=\"eda-skill-tags\">{tags}</div></td>")
            else:
                rendered = (
                    _number(int(value))
                    if label == "SKILL" and pd.notna(value)
                    else str(value if pd.notna(value) else "")
                )
                cells.append(f"<td>{escape(rendered)}</td>")
        rows_html.append(f"<tr>{''.join(cells)}</tr>")

    if rows_html:
        table_html = f"""
        <div class="eda-table-scroll">
          <table class="eda-preview-table">
            <thead><tr>{header_html}</tr></thead>
            <tbody>{''.join(rows_html)}</tbody>
          </table>
        </div>
        """
        st.markdown(
            """
            <style>
            .eda-table-scroll { overflow-x:auto; background:#fff; border:1px solid #E2E8F0; border-radius:10px; }
            .eda-preview-table { width:100%; min-width:1050px; border-collapse:collapse; font-size:11px; }
            .eda-preview-table th { padding:11px 10px; background:#F1F5F9; color:#64748B; text-align:left; font-size:9px; letter-spacing:.03em; white-space:nowrap; }
            .eda-preview-table td { padding:10px; border-bottom:1px solid #F1F5F9; color:#475569; vertical-align:middle; }
            .eda-preview-table tbody tr:nth-child(even) { background:#FAFBFD; }
            .eda-preview-table tbody tr:last-child td { border-bottom:0; }
            .eda-skill-tags { display:flex; flex-wrap:wrap; gap:4px; min-width:210px; }
            .eda-skill-tag { display:inline-block; padding:3px 6px; border-radius:999px; background:#EFF6FF; color:#1D4ED8; font-size:9px; white-space:nowrap; }
            .eda-skill-more { color:#64748B; font-size:9px; padding:3px 2px; }
            </style>
            """,
            unsafe_allow_html=True,
        )
        st.markdown(table_html, unsafe_allow_html=True)
    else:
        st.info("Tidak ada lowongan yang cocok dengan pencarian.")


def render_tab2(df_clean: pd.DataFrame) -> None:
    """Render the interactive EDA tab."""
    if df_clean.empty:
        st.warning("Dataset bersih tidak ditemukan.")
        return

    regions = (
        df_clean.get("region_cluster", pd.Series(index=df_clean.index, dtype="object"))
        .fillna("Lainnya")
        .map(lambda value: REGION_LABELS.get(value, value))
    )
    region_options = [label for label in REGION_ORDER if label in set(regions)]
    region_options.extend(sorted(set(regions) - set(region_options)))
    modes = (
        df_clean.get("work_mode_clean", pd.Series(index=df_clean.index, dtype="object"))
        .fillna("Unspecified")
        .replace({"Tidak Disebutkan": "Unspecified"})
    )
    mode_options = sorted(modes.unique())
    max_skill_filter = 27

    with st.container(border=True):
        filter_cols = st.columns([1.3, 1.3, 1.5, 0.9])
        with filter_cols[0]:
            selected_region = st.selectbox(
                "Wilayah",
                options=["Semua Klaster Indonesia (8)", *region_options],
                key="eda_region_filter",
            )
        with filter_cols[1]:
            selected_mode = st.selectbox(
                "Mode Kerja",
                options=["Semua Mode (Onsite / Hybrid / Remote)", *mode_options],
                key="eda_mode_filter",
            )
        with filter_cols[2]:
            skill_range = st.slider(
                "Rentang Skill: 1â€“27 Skill / Lowongan",
                min_value=1,
                max_value=max_skill_filter,
                value=(1, max_skill_filter),
                help="Pilihan 27 mencakup lowongan dengan 27 skill atau lebih agar semua data tetap terhitung.",
                key="eda_skill_range",
            )

        filtered = df_clean.copy()
        if selected_region != "Semua Klaster Indonesia (8)":
            filtered = filtered.loc[regions.eq(selected_region)]
        if selected_mode != "Semua Mode (Onsite / Hybrid / Remote)":
            filtered = filtered.loc[modes.eq(selected_mode)]
        skill_counts = pd.to_numeric(
            filtered.get("skill_count", pd.Series(0, index=filtered.index)),
            errors="coerce",
        ).fillna(0)
        lower_skill, upper_skill = skill_range
        skill_mask = skill_counts.ge(lower_skill)
        if upper_skill < max_skill_filter:
            skill_mask &= skill_counts.le(upper_skill)
        filtered = filtered.loc[skill_mask]

        with filter_cols[3]:
            st.markdown(
                f"""
                <div style="margin-top:27px; padding:7px 10px; border-radius:999px; background:#EFF6FF; color:#1D4ED8; font-size:11px; font-weight:700; text-align:center; white-space:nowrap;">
                  Menampilkan {_number(len(filtered))} Lowongan
                </div>
                """,
                unsafe_allow_html=True,
            )

    total = len(filtered)
    if total == 0:
        st.info("Tidak ada lowongan pada kombinasi filter tersebut.")
        return

    st.markdown("")
    row1_left, row1_right = st.columns(2)
    with row1_left:
        st.markdown("#### Top Jabatan Pekerjaan IT Paling Banyak Dibuka")
        st.caption("Jumlah lowongan bersih berdasarkan judul jabatan")
        title_counts = (
            filtered.get("job_title", pd.Series(dtype="object"))
            .fillna("Tidak disebutkan")
            .value_counts()
            .head(10)
            .rename_axis("Jabatan")
            .reset_index(name="Jumlah")
        )
        title_counts["Label"] = title_counts["Jumlah"].map(lambda value: f"{value} job")
        title_fig = _bar_chart(
            title_counts,
            x="Jumlah",
            y="Jabatan",
            text="Label",
            color="#0D9488",
        )
        st.plotly_chart(title_fig, width="stretch", key="eda_top_titles")

    with row1_right:
        st.markdown("#### Top 10 Keahlian IT (Single-Skill Support Tertinggi)")
        st.caption("Jumlah transaksi lowongan yang memuat tiap skill kanonik")
        skill_counts_top = (
            _skills_for_rows(filtered)
            .value_counts()
            .head(10)
            .rename_axis("Skill")
            .reset_index(name="Jumlah")
        )
        display_names = {
            "Helpdesk / Ticketing": "Helpdesk/Ticketing",
        }
        skill_counts_top["Skill"] = skill_counts_top["Skill"].replace(display_names)
        skill_counts_top["Persentase"] = skill_counts_top["Jumlah"] / total * 100
        skill_counts_top["Label"] = skill_counts_top.apply(
            lambda row: f"{_percent(row['Persentase'])} ({_number(row['Jumlah'])})",
            axis=1,
        )
        skill_fig = _bar_chart(
            skill_counts_top,
            x="Jumlah",
            y="Skill",
            text="Label",
            color="#2563EB",
        )
        st.plotly_chart(skill_fig, width="stretch", key="eda_top_skills")

    row2_left, row2_right = st.columns(2)
    with row2_left:
        st.markdown("#### Sebaran Geografis Lowongan IT di Indonesia")
        st.caption("Klaster wilayah berdasarkan lokasi lowongan")
        filtered_regions = regions.loc[filtered.index]
        region_counts = filtered_regions.value_counts().reindex(REGION_ORDER, fill_value=0)
        region_data = region_counts.rename_axis("Wilayah").reset_index(name="Jumlah")
        region_data["Label"] = region_data.apply(
            lambda row: (
                f"{_number(row['Jumlah'])} "
                f"({_percent(row['Jumlah'] / total * 100)})"
            ),
            axis=1,
        )
        region_fig = _bar_chart(
            region_data,
            x="Jumlah",
            y="Wilayah",
            text="Label",
            color="#2563EB",
            height=330,
        )
        st.plotly_chart(region_fig, width="stretch", key="eda_regions")

    with row2_right:
        st.markdown("#### Proporsi Mode Kerja & Distribusi Banyak Skill")
        st.caption(f"Distribusi dari {_number(total)} lowongan terfilter")
        filtered_modes = modes.loc[filtered.index].value_counts()
        mode_colors = {
            "Onsite": "#2563EB",
            "Hybrid": "#0D9488",
            "Remote": "#8B5CF6",
            "Unspecified": "#94A3B8",
        }
        mode_rows = [
            (mode, int(filtered_modes.get(mode, 0)))
            for mode in ["Onsite", "Hybrid", "Remote", "Unspecified"]
        ]
        mode_bar = "".join(
            f'<span style="width:{count / total * 100:.3f}%;background:{mode_colors[mode]};"></span>'
            for mode, count in mode_rows
            if count
        )
        mode_legend = "".join(
            f'<span style="display:inline-flex;align-items:center;gap:4px;margin:3px 10px 3px 0;font-size:10px;color:#475569;">'
            f'<i style="width:7px;height:7px;border-radius:50%;background:{mode_colors[mode]};"></i>'
            f'{escape(mode)}: {_number(count)} ({_percent(count / total * 100)})</span>'
            for mode, count in mode_rows
        )
        st.markdown(
            f"""
            <div style="padding:10px 12px 4px;border:1px solid #E2E8F0;border-radius:9px;background:#fff;">
              <div style="font-size:9px;color:#64748B;letter-spacing:.04em;margin-bottom:7px;">PROPORSI MODE KERJA (N = {_number(total)})</div>
              <div style="height:10px;display:flex;overflow:hidden;border-radius:999px;background:#F1F5F9;">{mode_bar}</div>
              <div style="margin:5px 0 4px;">{mode_legend}</div>
            </div>
            """,
            unsafe_allow_html=True,
        )

        numeric_skills = pd.to_numeric(
            filtered.get("skill_count", pd.Series(0, index=filtered.index)),
            errors="coerce",
        ).fillna(0)
        bins = [
            ("1 skill", numeric_skills.eq(1)),
            ("2â€“3 skill", numeric_skills.between(2, 3)),
            ("4â€“6 skill", numeric_skills.between(4, 6)),
            ("7â€“10 skill", numeric_skills.between(7, 10)),
            ("11â€“15 skill", numeric_skills.between(11, 15)),
            ("16+ skill", numeric_skills.ge(16)),
        ]
        histogram = pd.DataFrame(
            [{"Rentang": label, "Jumlah": int(mask.sum())} for label, mask in bins]
        )
        histogram["Label"] = histogram["Jumlah"].map(_number)
        hist_fig = px.bar(
            histogram,
            x="Rentang",
            y="Jumlah",
            text="Label",
            color="Rentang",
            color_discrete_sequence=SKILL_COLORS,
        )
        hist_fig.update_traces(textposition="outside", cliponaxis=False)
        hist_fig.update_layout(paper_bgcolor="rgba(0,0,0,0)", plot_bgcolor="rgba(0,0,0,0)", 
            height=220,
            showlegend=False,
            margin=dict(l=4, r=8, t=20, b=4),
            xaxis=dict(title=None, tickfont=dict(size=9)),
            yaxis=dict(title=None, showgrid=False, showticklabels=False, zeroline=False),
            font=dict(color="#334155", size=10),
            )
        median = numeric_skills.median()
        mean = numeric_skills.mean()
        skill_summary = (
            f"Median: {median:.1f} â€¢ Mean: {mean:.2f}".replace(".", ",")
            .rstrip("0")
            .rstrip(",")
        )
        st.markdown(
            f'<div style="display:flex;justify-content:space-between;align-items:center;margin-top:12px;">'
            f'<span style="font-size:9px;color:#64748B;letter-spacing:.04em;">HISTOGRAM JUMLAH SKILL PER LOWONGAN</span>'
            f'<span style="padding:4px 8px;border-radius:999px;background:#ECFDF5;color:#059669;font-size:9px;font-weight:700;">'
            f'{skill_summary}'
            f'</span></div>',
            unsafe_allow_html=True,
        )
        st.plotly_chart(hist_fig, width="stretch", key="eda_skill_histogram")

    st.markdown("")
    _render_preview(filtered)


