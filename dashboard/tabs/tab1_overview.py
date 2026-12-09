import pandas as pd
import streamlit as st


def render_tab1(
    cfg: dict,
    df_clean: pd.DataFrame,
    rules_filtered: pd.DataFrame,
    min_support: float,
    min_confidence: float,
    min_lift: float,
) -> None:
    """Render Tab 1: Overview & Funnel matching the hi-fi design."""
    cross_cnt = (
        int(rules_filtered["is_cross_domain"].sum())
        if not rules_filtered.empty and "is_cross_domain" in rules_filtered.columns
        else 0
    )

    # Row 1: 4 KPI Cards
    st.markdown(
        f"""
        <div style="display:grid; grid-template-columns:repeat(4,minmax(0,1fr)); gap:14px; margin-bottom:18px;">
          <div style="background:#FFF; border:1px solid #E2E8F0; border-radius:12px; padding:15px 16px; box-shadow:0 1px 2px rgba(15,23,42,0.04);">
            <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; margin-bottom:8px;">
              <span style="font-size:10.5px; font-weight:700; letter-spacing:0.04em; color:#64748B; text-transform:uppercase; padding-left:8px; border-left:3px solid #2563EB;">TOTAL DATA MENTAH</span>
              <span style="padding:3px 8px; border-radius:999px; font-size:10.5px; font-weight:600; background:#EFF6FF; color:#2563EB;">11 Portal + API</span>
            </div>
            <div style="font-size:27px; font-weight:700; color:#0F172A; font-family:'JetBrains Mono',monospace;">{cfg['total_raw']:,}</div>
            <div style="font-size:11.5px; color:#64748B; margin-top:4px;">Gabungan scraping utama, ekspansi IT &amp; API</div>
          </div>

          <div style="background:#FFF; border:1px solid #E2E8F0; border-radius:12px; padding:15px 16px; box-shadow:0 1px 2px rgba(15,23,42,0.04);">
            <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; margin-bottom:8px;">
              <span style="font-size:10.5px; font-weight:700; letter-spacing:0.04em; color:#64748B; text-transform:uppercase; padding-left:8px; border-left:3px solid #14B8A6;">TRANSAKSI VALID BERSIH</span>
              <span style="padding:3px 8px; border-radius:999px; font-size:10.5px; font-weight:600; background:#ECFDF5; color:#0F766E;">{cfg['retention']} Retensi</span>
            </div>
            <div style="font-size:27px; font-weight:700; color:#0F172A; font-family:'JetBrains Mono',monospace;">{cfg['valid_tx']:,}</div>
            <div style="font-size:11.5px; color:#64748B; margin-top:4px;">Lowongan {cfg['short']} Indonesia (&gt;= 1 skill valid)</div>
          </div>

          <div style="background:#FFF; border:1px solid #E2E8F0; border-radius:12px; padding:15px 16px; box-shadow:0 1px 2px rgba(15,23,42,0.04);">
            <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; margin-bottom:8px;">
              <span style="font-size:10.5px; font-weight:700; letter-spacing:0.04em; color:#64748B; text-transform:uppercase; padding-left:8px; border-left:3px solid #0EA5E9;">TAKSONOMI SKILL KANONIK</span>
              <span style="padding:3px 8px; border-radius:999px; font-size:10.5px; font-weight:600; background:#ECFDF5; color:#059669;">Avg {cfg['avg_skill']} / job</span>
            </div>
            <div style="font-size:27px; font-weight:700; color:#0F172A; font-family:'JetBrains Mono',monospace;">{cfg['skills_count']}</div>
            <div style="font-size:11.5px; color:#64748B; margin-top:4px;">Median {cfg['median_skill']} skill per lowongan kerja IT</div>
          </div>

          <div style="background:#FFF; border:1px solid #E2E8F0; border-radius:12px; padding:15px 16px; box-shadow:0 1px 2px rgba(15,23,42,0.04);">
            <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; margin-bottom:8px;">
              <span style="font-size:10.5px; font-weight:700; letter-spacing:0.04em; color:#64748B; text-transform:uppercase; padding-left:8px; border-left:3px solid #8B5CF6;">STRONG ASSOCIATION RULES</span>
              <span style="padding:3px 8px; border-radius:999px; font-size:10.5px; font-weight:600; background:#F5F3FF; color:#7C3AED;">{cross_cnt:,} Cross-Domain</span>
            </div>
            <div style="font-size:27px; font-weight:700; color:#0F172A; font-family:'JetBrains Mono',monospace;">{len(rules_filtered):,}</div>
            <div style="font-size:11.5px; color:#64748B; margin-top:4px;">Apriori min_sup={min_support:.2f}, Conf&gt;={int(min_confidence*100)}%, Lift&gt;{min_lift:.2f}</div>
          </div>
        </div>
        """,
        unsafe_allow_html=True,
    )

    # Row 2: Funnel & Proporsi Rumpun + Portal Chips
    c1, c2 = st.columns(2)
    with c1:
        funnel_rows_html = "".join(
            f"""
            <div style="display:grid; grid-template-columns:minmax(160px,42%) 1fr auto; align-items:center; gap:12px; margin-bottom:10px;">
              <div style="font-size:12px; font-weight:500; color:#475569; white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">{lbl}</div>
              <div style="height:10px; border-radius:999px; background:#F1F5F9; overflow:hidden;">
                <div style="height:100%; width:{pct}%; border-radius:999px; background:{'#334155' if idx==0 else ('#0D9488' if 'Filter Wilayah' in lbl else ('#059669' if idx==len(cfg['funnel'])-1 else '#2563EB'))};"></div>
              </div>
              <div style="font-family:'JetBrains Mono',monospace; font-size:11.5px; font-weight:600; color:#0F172A; text-align:right; min-width:108px;">{cnt:,} <span style="color:#64748B; font-weight:500;">({pct}%)</span></div>
            </div>
            """
            for idx, (lbl, cnt, pct) in enumerate(cfg["funnel"])
        )
        st.markdown(
            f"""
            <div style="background:#FFF; border:1px solid #E2E8F0; border-radius:12px; padding:18px 20px; box-shadow:0 1px 2px rgba(15,23,42,0.04);">
              <div style="font-size:14.5px; font-weight:700; color:#0F172A;">Data Reduction Funnel (Tahap 01 &rarr; 04b)</div>
              <div style="font-size:12px; color:#64748B; margin:3px 0 14px;">Penyaringan berlapis deduplikasi lintas portal, filter wilayah Indonesia &amp; ekstraksi kamus skill kanonik</div>
              {funnel_rows_html}
              <div style="margin-top:16px; padding:11px 13px; border-radius:8px; background:#ECFDF5; border:1px solid #A7F3D0; color:#065F46; font-size:12px; line-height:1.45;">
                Eliminasi terbesar terjadi pada penyaringan non-IT umum dan penghapusan duplikat lintas aggregator.
              </div>
            </div>
            """,
            unsafe_allow_html=True,
        )

    with c2:
        dom_html = ""
        if not df_clean.empty and "domain_label" in df_clean.columns:
            dom_counts = df_clean["domain_label"].value_counts()
            total_dom = dom_counts.sum()
            colors = ["#2563EB", "#0D9488", "#D97706", "#8B5CF6", "#E11D48", "#10B981", "#0284C7"]
            for i, (dom_name, dom_cnt) in enumerate(dom_counts.items()):
                pct = (dom_cnt / total_dom) * 100
                col = colors[i % len(colors)]
                dom_html += (
                    f'<div style="display:grid; grid-template-columns:minmax(150px,40%) 1fr auto; align-items:center; gap:12px; margin-bottom:10px;">'
                    f'<div style="font-size:12.5px; font-weight:500; color:#475569;">{dom_name}</div>'
                    f'<div style="height:10px; border-radius:999px; background:#F1F5F9; overflow:hidden;">'
                    f'<div style="height:100%; width:{max(pct*1.8, 4):.1f}%; border-radius:999px; background:{col};"></div>'
                    f'</div>'
                    f'<div style="font-family:\'JetBrains Mono\',monospace; font-size:11.5px; font-weight:600; color:#0F172A; text-align:right; min-width:108px;">{dom_cnt:,} <span style="color:#64748B; font-weight:500;">({pct:.1f}%)</span></div>'
                    f'</div>'
                )

        portal_chips_html = ""
        if not df_clean.empty and "source_portal" in df_clean.columns:
            for p_name, p_cnt in df_clean["source_portal"].value_counts().items():
                portal_chips_html += f'<span style="display:inline-flex; align-items:center; gap:6px; padding:5px 10px; border-radius:999px; border:1px solid #E2E8F0; background:#F8FAFC; font-size:11.5px; font-weight:600; color:#334155;">{p_name} &bull; {p_cnt:,}</span>'

        st.markdown(
            f"""
            <div style="background:#FFF; border:1px solid #E2E8F0; border-radius:12px; padding:18px 20px; box-shadow:0 1px 2px rgba(15,23,42,0.04);">
              <div style="font-size:14.5px; font-weight:700; color:#0F172A;">Proporsi Rumpun Profesi IT &amp; Sumber Portal</div>
              <div style="font-size:12px; color:#64748B; margin:3px 0 14px;">Distribusi {cfg['valid_tx']:,} transaksi bersih berdasarkan rumpun jabatan &amp; portal kerja</div>
              {dom_html}
              <div style="margin-top:16px; padding-top:14px; border-top:1px solid #E2E8F0;">
                <div style="font-size:10.5px; font-weight:700; letter-spacing:0.05em; text-transform:uppercase; color:#64748B; margin-bottom:10px;">KONTRIBUSI PORTAL LOWONGAN BERSIH (N = {cfg['valid_tx']:,})</div>
                <div style="display:flex; flex-wrap:wrap; gap:7px;">{portal_chips_html}</div>
              </div>
            </div>
            """,
            unsafe_allow_html=True,
        )

    # Row 3: Comparison Matrix Table
    st.markdown(
        """
        <div style="background:#FFF; border:1px solid #E2E8F0; border-radius:12px; padding:18px 20px; margin-top:18px; box-shadow:0 1px 2px rgba(15,23,42,0.04);">
          <div style="font-size:14.5px; font-weight:700; color:#0F172A;">Matriks Komparasi Ekosistem: Jalur A (Fokus SE &amp; Data Science) vs Jalur B (All-IT / ICT 7 Rumpun)</div>
          <div style="font-size:12px; color:#64748B; margin:3px 0 14px;">Pengguna dapat berpindah jalur kapan saja melalui panel kontrol sebelah kiri (Sidebar Global)</div>
          <div style="overflow-x:auto;">
            <table style="width:100%; border-collapse:collapse; font-size:12.5px;">
              <thead>
                <tr>
                  <th style="text-align:left; padding:11px 14px; font-size:10.5px; font-weight:700; color:#64748B; background:#F8FAFC; border-top:1px solid #E2E8F0; border-bottom:1px solid #E2E8F0;">DIMENSI EVALUASI</th>
                  <th style="text-align:left; padding:11px 14px; font-size:10.5px; font-weight:700; color:#64748B; background:#F8FAFC; border-top:1px solid #E2E8F0; border-bottom:1px solid #E2E8F0;">JALUR A &mdash; FOKUS SE &amp; DATA SCIENCE (03&ndash;05)</th>
                  <th style="text-align:left; padding:11px 14px; font-size:10.5px; font-weight:700; color:#2563EB; background:#EFF6FF; border-top:1px solid #E2E8F0; border-bottom:1px solid #E2E8F0;">JALUR B &mdash; EKOSISTEM ALL-IT / ICT 7 RUMPUN (03b&ndash;05b)</th>
                </tr>
              </thead>
              <tbody>
                <tr><td style="padding:12px 14px; font-weight:600; border-bottom:1px solid #F1F5F9;">Cakupan Rumpun Profesi</td><td style="padding:12px 14px; color:#475569; border-bottom:1px solid #F1F5F9;">2 Rumpun Spesialis (SE: 1.375, DS: 303, Irisan: 8)</td><td style="padding:12px 14px; background:rgba(239,246,255,0.35); border-bottom:1px solid #F1F5F9;">7 Rumpun Lengkap (SE, Support, PM/BA, DS, Cyber, Infra, UI/UX)</td></tr>
                <tr><td style="padding:12px 14px; font-weight:600; border-bottom:1px solid #F1F5F9;">Volume Data Mentah &rarr; Valid</td><td style="padding:12px 14px; color:#475569; border-bottom:1px solid #F1F5F9;">11.287 baris raw &rarr; 1.686 transaksi bersih (14,9%)</td><td style="padding:12px 14px; background:rgba(239,246,255,0.35); border-bottom:1px solid #F1F5F9;">13.621 baris raw &rarr; 3.172 transaksi bersih (+88,1% populasi)</td></tr>
                <tr><td style="padding:12px 14px; font-weight:600; border-bottom:1px solid #F1F5F9;">Dimensi Matriks Transaksi</td><td style="padding:12px 14px; color:#475569; border-bottom:1px solid #F1F5F9;">1.686 &times; 109 skill kanonik (Rata-rata 8,73 skill/lowongan)</td><td style="padding:12px 14px; background:rgba(239,246,255,0.35); border-bottom:1px solid #F1F5F9;">3.172 &times; 152 skill kanonik (Rata-rata 7,49 &bull; Median 6,0 skill)</td></tr>
                <tr><td style="padding:12px 14px; font-weight:600; border-bottom:1px solid #F1F5F9;">Skenario Parameter Apriori</td><td style="padding:12px 14px; color:#475569; border-bottom:1px solid #F1F5F9;">min_sup=0.03 (ALL/SE), 0.05 (DS), max_len=3</td><td style="padding:12px 14px; background:rgba(239,246,255,0.35); border-bottom:1px solid #F1F5F9;">min_sup=0.02 (ALL), 0.03 (SE/Infra/PM), 0.05 (DS/Cyber)</td></tr>
                <tr><td style="padding:12px 14px; font-weight:600;">Output Frequent Itemsets &amp; Rules</td><td style="padding:12px 14px; color:#475569;">1.238 itemsets &bull; 1.602 Strong Rules &bull; 1.117 Niche Rules</td><td style="padding:12px 14px; background:rgba(239,246,255,0.35);">997 itemsets &bull; 1.178 Strong Rules (541 lintas domain) &bull; 1.066 Niche</td></tr>
              </tbody>
            </table>
          </div>
        </div>
        """,
        unsafe_allow_html=True,
    )
