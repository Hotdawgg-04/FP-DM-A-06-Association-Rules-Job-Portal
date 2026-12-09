import base64
from pathlib import Path
import streamlit as st


def _get_bg_css() -> str:
    img_path = Path(__file__).resolve().parent.parent / "assts" / "pict.jpg"
    if img_path.exists():
        b64 = base64.b64encode(img_path.read_bytes()).decode("utf-8")
        return (
            f'background: linear-gradient(rgba(9, 11, 14, 0.55), rgba(9, 11, 14, 0.65)), '
            f'url("data:image/jpeg;base64,{b64}") !important;\n'
            f'            background-size: cover !important;\n'
            f'            background-position: center !important;\n'
            f'            background-attachment: fixed !important;'
        )
    return (
        "background: linear-gradient(135deg, #090B0E 0%, #14171D 50%, #0B0D11 100%) !important;"
    )


def inject_global_styles() -> None:
    """Inject Dark Smoked Glassmorphism / Spatial Glass UI CSS with wallpaper."""
    bg_css = _get_bg_css()
    st.markdown(
        """
        <style>
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;600&display=swap');

        html, body, [class*="css"] {
            font-family: "Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
            color: #F8FAFC;
        }

        code, pre, [data-testid="stMetricValue"] {
            font-family: "JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
            font-variant-numeric: tabular-nums;
            color: #F8FAFC !important;
        }

        /* 1. Wallpaper Background */
        .stApp,
        [data-testid="stAppViewContainer"] {
            __BG_CSS__
            color: #F8FAFC !important;
            --primary-color: #10B981;
        }

        h1, h2, h3, h4, p, span, div {
            color: #F8FAFC;
        }

        .stCaption, [data-testid="stCaptionContainer"] p {
            color: #94A3B8 !important;
        }

        /* Hide Streamlit default top navbar & footer, keep sidebar visible */
        header[data-testid="stHeader"],
        #MainMenu,
        footer {
            display: none !important;
        }

        .block-container {
            padding-top: 1.5rem !important;
            padding-bottom: 2rem !important;
            padding-left: 2rem !important;
            padding-right: 2rem !important;
            max-width: 100% !important;
        }

        [data-testid="stVerticalBlock"] {
            gap: 0.9rem;
        }

        /* 2. Dark Smoked Glass Sidebar */
        [data-testid="stSidebar"] {
            background: rgba(20, 23, 29, 0.62) !important;
            backdrop-filter: blur(22px) saturate(140%) !important;
            -webkit-backdrop-filter: blur(22px) saturate(140%) !important;
            border-right: 1px solid rgba(255, 255, 255, 0.14) !important;
        }
        [data-testid="stSidebar"] * {
            color: #F8FAFC;
        }
        [data-testid="stSidebar"] .stCaption,
        [data-testid="stSidebar"] label p {
            color: #94A3B8 !important;
        }
        [data-testid="stSidebar"] hr {
            border-color: rgba(255, 255, 255, 0.12);
        }
        [data-testid="stSidebar"] [data-baseweb="select"] > div,
        [data-testid="stSidebar"] [data-baseweb="input"] > div,
        [data-testid="stSidebar"] input {
            background-color: rgba(255, 255, 255, 0.06) !important;
            color: #F8FAFC !important;
            border-color: rgba(255, 255, 255, 0.15) !important;
        }
        [data-testid="stSidebar"] [data-baseweb="select"] span,
        [data-testid="stSidebar"] [data-baseweb="select"] svg {
            color: #F8FAFC !important;
            fill: #F8FAFC !important;
        }

        /* 3. Absolute Dark Liquid Glassmorphism Cards & Containers */
        [data-testid="stPlotlyChart"],
        [data-testid="stDataFrame"],
        [data-testid="stTable"],
        [data-testid="stMetric"],
        [data-testid="stExpander"],
        [data-testid="stAlert"],
        [data-testid="stVerticalBlockBorderWrapper"],
        [data-testid="stMarkdownContainer"] div[style*="background:#FFF"],
        [data-testid="stMarkdownContainer"] div[style*="background: #FFF"],
        [data-testid="stMarkdownContainer"] div[style*="background:#FFFFFF"],
        [data-testid="stMarkdownContainer"] div[style*="background: #FFFFFF"],
        [data-testid="stMarkdownContainer"] div[style*="background:#F8FAFC"],
        [data-testid="stMarkdownContainer"] div[style*="background: #F8FAFC"],
        [data-testid="stMarkdownContainer"] div[style*="background:#EFF6FF"],
        [data-testid="stMarkdownContainer"] div[style*="background:#F5F3FF"],
        [data-testid="stMarkdownContainer"] div[style*="background:#ECFDF5"],
        [data-testid="stMarkdownContainer"] div[style*="background-color:#FFF"],
        [data-testid="stMarkdownContainer"] div[style*="background-color: #FFF"] {
            background: linear-gradient(
                145deg,
                rgba(255, 255, 255, 0.11) 0%,
                rgba(255, 255, 255, 0.04) 50%,
                rgba(15, 23, 42, 0.58) 100%
            ) !important;
            backdrop-filter: blur(24px) saturate(165%) !important;
            -webkit-backdrop-filter: blur(24px) saturate(165%) !important;
            border: 1px solid rgba(255, 255, 255, 0.22) !important;
            border-top: 1px solid rgba(255, 255, 255, 0.36) !important;
            box-shadow:
                0 12px 32px rgba(0, 0, 0, 0.45),
                inset 0 1px 0 rgba(255, 255, 255, 0.24),
                inset 0 -1px 0 rgba(255, 255, 255, 0.05) !important;
            border-radius: 20px !important;
            transition: all 0.25s ease !important;
        }

        /* Ensure dark-mode readable text inside custom HTML cards */
        [data-testid="stMarkdownContainer"] div[style*="color:#0F172A"] {
            color: #F8FAFC !important;
        }
        [data-testid="stMarkdownContainer"] div[style*="color:#475569"],
        [data-testid="stMarkdownContainer"] div[style*="color:#64748B"],
        [data-testid="stMarkdownContainer"] span[style*="color:#64748B"] {
            color: #CBD5E1 !important;
        }

        [data-testid="stPlotlyChart"],
        [data-testid="stDataFrame"] {
            padding: 12px;
        }

        /* Transparent Glass Tables (HTML & DataFrame) */
        [data-testid="stMarkdownContainer"] table {
            background: transparent !important;
            color: #F8FAFC !important;
        }
        [data-testid="stMarkdownContainer"] table th {
            background: rgba(255, 255, 255, 0.06) !important;
            color: #CBD5E1 !important;
            border-color: rgba(255, 255, 255, 0.10) !important;
        }
        [data-testid="stMarkdownContainer"] table td {
            background: transparent !important;
            color: #E2E8F0 !important;
            border-color: rgba(255, 255, 255, 0.08) !important;
        }
        [data-testid="stMarkdownContainer"] table tbody tr:hover td {
            background: rgba(255, 255, 255, 0.08) !important;
        }

        [data-testid="stPlotlyChart"]:hover,
        [data-testid="stDataFrame"]:hover,
        [data-testid="stMetric"]:hover,
        [data-testid="stMarkdownContainer"] div[style*="background:#FFF"]:hover,
        [data-testid="stMarkdownContainer"] div[style*="background:#FFFFFF"]:hover {
            transform: translateY(-2px);
            border-color: rgba(255, 255, 255, 0.28) !important;
        }

        /* Smoked Glass Tabs */
        .stTabs [data-baseweb="tab-list"] {
            gap: 8px;
            background: rgba(20, 23, 29, 0.56);
            backdrop-filter: blur(20px) saturate(140%);
            -webkit-backdrop-filter: blur(20px) saturate(140%);
            padding: 6px 10px;
            border-radius: 16px;
            border: 1px solid rgba(255, 255, 255, 0.15);
        }
        .stTabs [data-baseweb="tab"] {
            border-radius: 10px;
            padding: 8px 16px;
            font-weight: 500;
            color: #94A3B8;
            transition: all 0.2s ease;
        }
        .stTabs [data-baseweb="tab"]:hover {
            background-color: rgba(255, 255, 255, 0.08);
            color: #F8FAFC;
        }
        .stTabs [aria-selected="true"] {
            background-color: rgba(16, 185, 129, 0.18) !important;
            color: #34D399 !important;
            font-weight: 600;
            border: 1px solid rgba(52, 211, 153, 0.40);
        }

        /* Buttons */
        .stButton > button {
            background: rgba(255, 255, 255, 0.08) !important;
            color: #F8FAFC !important;
            border: 1px solid rgba(255, 255, 255, 0.18) !important;
            border-radius: 12px !important;
            transition: all 0.2s ease !important;
        }
        .stButton > button:hover {
            background: rgba(255, 255, 255, 0.15) !important;
            border-color: rgba(255, 255, 255, 0.35) !important;
            transform: translateY(-1px);
        }
        .stButton > button[kind="primary"] {
            background: rgba(16, 185, 129, 0.24) !important;
            color: #34D399 !important;
            border-color: rgba(52, 211, 153, 0.45) !important;
        }

        /* Animations */
        @keyframes fadeSlideUp {
            from {
                opacity: 0;
                transform: translateY(10px);
            }
            to {
                opacity: 1;
                transform: translateY(0);
            }
        }

        @keyframes barGrowX {
            from {
                transform: scaleX(0);
                opacity: 0.4;
            }
            to {
                transform: scaleX(1);
                opacity: 1;
            }
        }

        [data-testid="stMarkdownContainer"] div[style*="border-radius:999px"] > div {
            transform-origin: left center;
            animation: barGrowX 650ms cubic-bezier(0.22, 1, 0.36, 1) both;
        }

        .stTabs [data-baseweb="tab-panel"],
        [data-testid="stPlotlyChart"],
        [data-testid="stDataFrame"] {
            animation: fadeSlideUp 380ms cubic-bezier(0.22, 1, 0.36, 1) both;
        }

        @media (prefers-reduced-motion: reduce) {
            .stTabs [data-baseweb="tab-panel"],
            [data-testid="stPlotlyChart"],
            [data-testid="stDataFrame"] {
                animation: none !important;
            }
            .stButton > button:hover {
                transform: none !important;
            }
        }
        </style>\n        """.replace("__BG_CSS__", bg_css),
        unsafe_allow_html=True,
    )

