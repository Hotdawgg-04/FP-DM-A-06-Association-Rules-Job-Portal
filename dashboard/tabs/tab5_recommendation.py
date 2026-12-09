import pandas as pd
import streamlit as st

TARGET_DOMAINS = [
    "Data Science & Analytics (N = 313)",
    "Software Engineering (N = 1.441)",
    "Cloud, DevOps & Infra (N = 761)",
    "Cybersecurity & InfoSec (N = 235)",
    "IT PM / BA / UI/UX (N = 422)",
    "Semua Rumpun All-IT (N = 3.172)",
]

PRESETS = [
    {
        "id": "frontend",
        "title": "Profil Web Frontend",
        "domain": "Software Engineering (N = 1.441)",
        "skills": ["React", "JavaScript"],
        "input_label": "Input: {React, JavaScript}",
        "output_summary": "=> TypeScript (Lift 7,15x) • Next.js (Lift 8,03x) • REST API",
        "btn_type": "primary",
    },
    {
        "id": "devops",
        "title": "Profil Cloud & DevOps",
        "domain": "Cloud, DevOps & Infra (N = 761)",
        "skills": ["Docker", "CI/CD"],
        "input_label": "Input: {Docker, CI/CD}",
        "output_summary": "=> Kubernetes (Lift 9,80x) • Terraform + Ansible (Lift 12,3x) • AWS",
        "btn_type": "secondary",
    },
    {
        "id": "network",
        "title": "Profil Network & Infra",
        "domain": "Cloud, DevOps & Infra (N = 761)",
        "skills": ["Cisco / CCNA", "Firewall"],
        "input_label": "Input: {Cisco / CCNA, Firewall}",
        "output_summary": "=> MikroTik (Lift 14,2x) • Routing & Switching • Linux Server",
        "btn_type": "secondary",
    },
]

CARD_THEMES = [
    ("#10B981", "#059669", "#ECFDF5", "#047857"),
    ("#8B5CF6", "#7C3AED", "#FFFBEB", "#B45309"),
    ("#2563EB", "#2563EB", "#EFF6FF", "#1D4ED8"),
    ("#059669", "#0D9488", "#ECFDF5", "#047857"),
]


def render_tab5(rules_raw: pd.DataFrame, rules_filtered: pd.DataFrame) -> None:
    """Render Tab 5: Rekomendasi Skill (Simulasi) matching the hi-fi design."""
    if "sim_domain" not in st.session_state:
        st.session_state.sim_domain = TARGET_DOMAINS[0]
    if "sim_sort" not in st.session_state:
        st.session_state.sim_sort = "confidence"

    all_skills = sorted(
        {
            s.strip()
            for col in ["antecedents_str", "consequents_str"]
            if not rules_raw.empty and col in rules_raw.columns
            for val in rules_raw[col].dropna()
            for s in str(val).split(",")
            if s.strip()
        }
    )
    if not all_skills:
        all_skills = [
            "Python", "SQL", "React", "JavaScript", "TypeScript", "Docker",
            "CI/CD", "Cisco / CCNA", "Firewall", "Git", "REST API", "AWS",
        ]

    if "sim_skills" not in st.session_state:
        default_skills = [s for s in ["Python", "SQL"] if s in all_skills]
        st.session_state.sim_skills = default_skills or all_skills[:2]

    # --- Kartu Utama: Recommender Engine ---
    st.markdown(
        '<div style="background:#FFF; border:1px solid #E2E8F0; border-radius:12px; padding:18px 20px; margin-bottom:14px;">'
        '<div style="font-size:15px; font-weight:700; color:#0F172A;">Simulasi Rekomendasi Keahlian Karier IT (Association Rule Recommender Engine)</div>'
        '<div style="font-size:12px; color:#64748B; margin-top:2px;">Pilih rumpun profesi tujuan &amp; skill yang sudah Anda miliki — sistem mencocokkan aturan (Skill Dimiliki) =&gt; (Next Skill Terbaik)</div>'
        '</div>',
        unsafe_allow_html=True,
    )

    c_dom, c_skl, c_btn = st.columns([1.2, 2.2, 0.8])
    with c_dom:
        st.session_state.sim_domain = st.selectbox(
            "1. TARGET RUMPUN PROFESI IT",
            options=TARGET_DOMAINS,
            index=TARGET_DOMAINS.index(st.session_state.sim_domain)
            if st.session_state.sim_domain in TARGET_DOMAINS
            else 0,
        )
    with c_skl:
        valid_defaults = [s for s in st.session_state.sim_skills if s in all_skills]
        selected_skills = st.multiselect(
            "2. SKILL YANG SUDAH ANDA KUASAI (ANTECEDENTS X)",
            options=all_skills,
            default=valid_defaults,
            placeholder="+ Tambah keahlian lain...",
        )
        st.session_state.sim_skills = selected_skills
    with c_btn:
        st.markdown("<div style='height:28px;'></div>", unsafe_allow_html=True)
        st.button("Analisis Rekomendasi", type="primary", width="stretch")

    # Sort bar
    s_left, s_c1, s_c2 = st.columns([3, 0.9, 0.8])
    skills_label = ", ".join(selected_skills) if selected_skills else "Belum ada skill"
    with s_left:
        st.caption(
            f"Hasil Pencocokan Aturan {{{skills_label}}} => {{Skill Y}} • Menampilkan Top 4 Rekomendasi Utama (Lift > 1)"
        )
    with s_c1:
        if st.button(
            "Urutkan: Confidence",
            type="primary" if st.session_state.sim_sort == "confidence" else "secondary",
            width="stretch",
        ):
            st.session_state.sim_sort = "confidence"
            st.rerun()
    with s_c2:
        if st.button(
            "Urutkan: Lift",
            type="primary" if st.session_state.sim_sort == "lift" else "secondary",
            width="stretch",
        ):
            st.session_state.sim_sort = "lift"
            st.rerun()

    # Match rules
    recs = []
    if selected_skills and not rules_filtered.empty:
        selected_set = {s.lower() for s in selected_skills}
        for _, row in rules_filtered.iterrows():
            ants = {s.strip().lower() for s in str(row["antecedents_str"]).split(",") if s.strip()}
            cons = [s.strip() for s in str(row["consequents_str"]).split(",") if s.strip()]
            if ants and ants.issubset(selected_set):
                new_cons = [c for c in cons if c.lower() not in selected_set]
                if new_cons:
                    recs.append(
                        {
                            "target": ", ".join(new_cons),
                            "antecedents": row["antecedents_str"],
                            "conf": float(row["confidence"]) * 100.0,
                            "lift": float(row["lift"]),
                            "sup": float(row["support"]) * 100.0,
                            "jobs": int(row["support_count"]) if "support_count" in row else 0,
                            "tag": str(row.get("con_domains", "Rekomendasi Skill")),
                        }
                    )

    if recs:
        sort_col = "conf" if st.session_state.sim_sort == "confidence" else "lift"
        top_recs = (
            pd.DataFrame(recs)
            .sort_values(by=[sort_col, "lift"], ascending=False)
            .drop_duplicates(subset=["target"])
            .head(4)
            .to_dict("records")
        )
        grid_cols = st.columns(2)
        for idx, rec in enumerate(top_recs):
            rank_col, acc_col, tag_bg, tag_fg = CARD_THEMES[idx % len(CARD_THEMES)]
            with grid_cols[idx % 2]:
                st.markdown(
                    f'<div style="background:#FFF; border:1px solid #E2E8F0; border-radius:10px; padding:14px 15px; margin-bottom:12px;">'
                    f'<div style="display:flex; justify-content:space-between; align-items:center; gap:8px; margin-bottom:8px;">'
                    f'<div style="display:flex; align-items:center; gap:8px;">'
                    f'<span style="background:{rank_col}; color:#FFF; font-family:\'JetBrains Mono\',monospace; font-size:11px; font-weight:700; padding:2px 7px; border-radius:6px;">#{idx+1}</span>'
                    f'<span style="font-size:14px; font-weight:700; color:#0F172A;">{rec["target"]}</span>'
                    f'</div>'
                    f'<span style="background:{tag_bg}; color:{tag_fg}; font-size:10.5px; font-weight:600; padding:3px 8px; border-radius:999px;">{rec["tag"]}</span>'
                    f'</div>'
                    f'<div style="display:flex; gap:12px; font-size:12px; margin-bottom:8px;">'
                    f'<span style="font-weight:700; color:{acc_col};">Confidence: {rec["conf"]:.1f}%</span>'
                    f'<span style="font-weight:700; color:#0F172A;">Lift: {rec["lift"]:.2f}x</span>'
                    f'<span style="color:#64748B;">Support: {rec["sup"]:.1f}% ({rec["jobs"]} job)</span>'
                    f'</div>'
                    f'<div style="height:5px; border-radius:999px; background:#F1F5F9; overflow:hidden; margin-bottom:8px;">'
                    f'<div style="height:100%; width:{min(100.0, rec["conf"]):.1f}%; background:{rank_col}; border-radius:999px;"></div>'
                    f'</div>'
                    f'<div style="font-size:11.5px; color:#64748B; line-height:1.45;">'
                    f'Kandidat dengan penguasaan <strong>{rec["antecedents"]}</strong> memiliki peluang {rec["conf"]:.1f}% membutuhkan <strong>{rec["target"]}</strong>.'
                    f'</div>'
                    f'</div>',
                    unsafe_allow_html=True,
                )
    else:
        st.info(
            "Belum ada rekomendasi yang cocok dengan kombinasi skill & threshold saat ini. "
            "Coba pilih skill lain atau klik salah satu preset di bawah."
        )

    # --- Kartu Tengah: Preset Simulasi Cepat ---
    st.markdown(
        '<div style="background:#FFF; border:1px solid #E2E8F0; border-radius:12px; padding:16px 20px; margin-top:8px; margin-bottom:12px;">'
        '<div style="font-size:14.5px; font-weight:700; color:#0F172A;">Preset Simulasi Cepat Lintas Rumpun (1-Klik Contoh Profil Kandidat)</div>'
        '<div style="font-size:12px; color:#64748B; margin-top:2px;">Memudahkan pengujian instan berbagai kombinasi skill untuk rumpun Software Engineering, Cloud DevOps, dan Infrastruktur</div>'
        '</div>',
        unsafe_allow_html=True,
    )
    p_cols = st.columns(3)
    for i, preset in enumerate(PRESETS):
        with p_cols[i]:
            st.markdown(
                f'<div style="background:#F8FAFC; border:1px solid #E2E8F0; border-radius:10px; padding:13px 14px; margin-bottom:8px;">'
                f'<div style="font-size:13px; font-weight:700; color:#0F172A; margin-bottom:4px;">{preset["title"]}</div>'
                f'<div style="font-family:\'JetBrains Mono\',monospace; font-size:11.5px; font-weight:600; color:#2563EB; margin-bottom:4px;">{preset["input_label"]}</div>'
                f'<div style="font-size:11.5px; color:#64748B; line-height:1.4;">{preset["output_summary"]}</div>'
                f'</div>',
                unsafe_allow_html=True,
            )
            if st.button("Coba Preset ->", key=f"preset_{preset['id']}", width="stretch"):
                st.session_state.sim_domain = preset["domain"]
                st.session_state.sim_skills = [s for s in preset["skills"] if s in all_skills] or preset["skills"]
                st.rerun()

    # --- Kartu Bawah: Ringkasan Implikasi Strategis ---
    st.markdown(
        """
        <div style="background:#FFF; border:1px solid #E2E8F0; border-radius:12px; padding:18px 20px; margin-top:12px;">
          <div style="font-size:14.5px; font-weight:700; color:#0F172A;">Ringkasan Implikasi Strategis (Tahap 6 CRISP-DM — Deployment Insights)</div>
          <div style="font-size:12px; color:#64748B; margin:3px 0 14px;">Rekomendasi berbasis bukti bagi penyusunan kurikulum kampus, pencari kerja IT, dan rekruter industri</div>
          <div style="display:grid; grid-template-columns:repeat(3,minmax(0,1fr)); gap:14px;">
            <div style="background:#EFF6FF; border:1px solid #BFDBFE; border-radius:12px; padding:15px 16px;">
              <div style="font-size:13px; font-weight:700; color:#1D4ED8; margin-bottom:5px;">1. Kurikulum Inti Perguruan Tinggi</div>
              <div style="font-size:12px; color:#475569; line-height:1.45;">Wajibkan penguasaan skill fondasi ber-Support tertinggi lintas rumpun: Git (20,8%), SQL (19,6%), Python/JS (19,7%), REST API (17,2%), serta praktik CI/CD sejak proyek mata kuliah menengah.</div>
            </div>
            <div style="background:#F5F3FF; border:1px solid #DDD6FE; border-radius:12px; padding:15px 16px;">
              <div style="font-size:13px; font-weight:700; color:#6D28D9; margin-bottom:5px;">2. Modul Peminatan Paket Spesialis (Niche)</div>
              <div style="font-size:12px; color:#475569; line-height:1.45;">Hindari mengajarkan tool secara terisolasi. Industri merekrut dalam bundel ekosistem: PyTorch + TensorFlow (Lift 59,4x), C# + .NET (Lift 15,3x), serta Terraform + Ansible (Lift 12,3x).</div>
            </div>
            <div style="background:#ECFDF5; border:1px solid #A7F3D0; border-radius:12px; padding:15px 16px;">
              <div style="font-size:13px; font-weight:700; color:#047857; margin-bottom:5px;">3. Daya Saing Lintas Domain (T-Shaped)</div>
              <div style="font-size:12px; color:#475569; line-height:1.45;">Sebanyak 541 dari 1.178 Strong Rules (45,9%) bersifat lintas domain. Talenta yang menggabungkan pemrograman inti dengan Cloud/Database (mis. Python + SQL + AWS/Docker) paling diminati pasar.</div>
            </div>
          </div>
        </div>
        """,
        unsafe_allow_html=True,
    )
