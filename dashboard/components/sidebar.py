import streamlit as st
from loader import TRACK_CONFIG


def render_sidebar() -> dict:
    """Render the Dark Navy global sidebar and return active filter state."""
    with st.sidebar:
        st.markdown(
            """
            <div style="display:flex; align-items:center; gap:11px; padding-bottom:12px; border-bottom:1px solid rgba(255,255,255,0.08); margin-bottom:14px;">
              <div style="width:36px; height:36px; border-radius:9px; background:linear-gradient(135deg,#2563EB,#1D4ED8); display:flex; align-items:center; justify-content:center; color:#FFF; box-shadow:0 4px 10px rgba(37,99,235,0.35);">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                  <circle cx="12" cy="5" r="2.5"></circle>
                  <circle cx="5" cy="18" r="2.5"></circle>
                  <circle cx="19" cy="18" r="2.5"></circle>
                  <line x1="10.7" y1="7.2" x2="6.3" y2="15.8"></line>
                  <line x1="13.3" y1="7.2" x2="17.7" y2="15.8"></line>
                  <line x1="7.5" y1="18" x2="16.5" y2="18"></line>
                </svg>
              </div>
              <div>
                <div style="font-size:14.5px; font-weight:700; color:#FFF;">IT Skill Association</div>
                <div style="font-size:11px; color:#94A3B8;">Job Portal Indonesia • Apriori</div>
              </div>
            </div>
            """,
            unsafe_allow_html=True,
        )

        track_id = "A"
        cfg = TRACK_CONFIG[track_id]

        st.markdown("##### 1. SEGMEN / RUMPUN PROFESI IT")
        segment_id = st.selectbox(
            "Segmen / Rumpun",
            options=list(cfg["segments"].keys()),
            format_func=lambda k: cfg["segments"][k][0],
            label_visibility="collapsed",
        )

        st.markdown("##### 2. THRESHOLD EVALUASI APRIORI")
        min_support = st.slider(
            "Min Support",
            min_value=0.005,
            max_value=0.100,
            value=cfg["default_min_sup"],
            step=0.005,
            format="%.3f",
        )
        min_jobs = max(1, round(min_support * cfg["valid_tx"]))
        st.caption(f"Support ≥ {min_jobs:,} job")

        min_confidence = st.slider(
            "Min Confidence",
            min_value=0.10,
            max_value=0.95,
            value=0.50,
            step=0.05,
            format="%.2f",
        )
        min_lift = st.slider(
            "Min Lift Ratio",
            min_value=0.80,
            max_value=3.00,
            value=1.00,
            step=0.05,
            format="%.2f",
        )
        cross_domain_only = st.toggle("Hanya Cross-Domain Rules", value=False)
        skill_search = st.text_input(
            "Cari Skill",
            placeholder="Cari skill (mis. Python, Docker)...",
            label_visibility="collapsed",
        )

        st.divider()
        st.markdown(
            """
            <div style="background:#131D31; border:1px solid #1E2D4A; border-radius:10px; padding:11px 12px;">
              <div style="display:flex; align-items:center; gap:7px; font-size:12px; font-weight:700; color:#FFF; margin-bottom:5px;">
                <span style="width:7px; height:7px; border-radius:50%; background:#10B981; display:inline-block;"></span>
                <span>Kelompok FP-DM-A-06</span>
              </div>
              <div style="font-size:11px; color:#94A3B8; line-height:1.45;">
                Data Mining Kelas A • CRISP-DM<br/>
                11 Portal Kerja Indonesia (2025–2026)<br/>
                Algoritma: Apriori (mlxtend)
              </div>
            </div>
            """,
            unsafe_allow_html=True,
        )

    return {
        "track_id": track_id,
        "cfg": cfg,
        "segment_id": segment_id,
        "min_support": min_support,
        "min_confidence": min_confidence,
        "min_lift": min_lift,
        "cross_domain_only": cross_domain_only,
        "skill_search": skill_search,
    }
