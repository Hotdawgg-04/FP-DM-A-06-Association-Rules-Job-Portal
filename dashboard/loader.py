import json
from pathlib import Path
import pandas as pd
import streamlit as st

DATA_DIR = Path(__file__).resolve().parent.parent / "data" / "processed"

TRACK_CONFIG = {
    "B": {
        "name": "Jalur B — All-IT 7 Rumpun (3.172)",
        "short": "Jalur B",
        "dir": DATA_DIR / "ALL_IT",
        "prefix": "FP-DM-A-06-ALL-IT",
        "total_raw": 13621,
        "valid_tx": 3172,
        "retention": "23,3%",
        "skills_count": 152,
        "avg_skill": "7,49",
        "median_skill": "6,0",
        "default_min_sup": 0.02,
        "segments": {
            "ALL": ("ALL — 7 Rumpun IT (3.172)", "RULES-ALL.csv"),
            "SE": ("SE — Software Engineering (1.441)", "RULES-SE.csv"),
            "Infra/Sup": ("Infra/Sup — Support & Infra (761)", "RULES-INFRA-SUPPORT.csv"),
            "PM/BA/UX": ("PM/BA/UX — Product, BA & UX (422)", "RULES-PM-BA-UIUX.csv"),
            "DS": ("DS — Data Science & Analytics (313)", "RULES-DS.csv"),
            "Cyber": ("Cyber — Cybersecurity (235)", "RULES-CYBERSECURITY.csv"),
            "NICHE": ("NICHE — Rules Niche / Spesifik", "RULES-NICHE.csv"),
        },
        "funnel": [
            ("1. Raw Gabungan (01+01c+01b)", 13621, 100.0),
            ("2a. Dedup Intra-Sumber", 11129, 81.7),
            ("2b. Dedup Overlap LinkedIn", 11056, 81.2),
            ("2c. Dedup Hash Title+Company", 9226, 67.7),
            ("2d. Dedup Deskripsi Identik", 9150, 67.2),
            ("3a. Filter Wilayah Indonesia", 9131, 67.0),
            ("3b. Filter Domain All-IT (7 Rumpun)", 3363, 24.7),
            ("4. Transaksi Valid (>= 1 Skill)", 3172, 23.3),
        ],
    },
    "A": {
        "name": "Jalur A — Fokus SE & DS (1.686)",
        "short": "Jalur A",
        "dir": DATA_DIR / "SE_DS",
        "prefix": "FP-DM-A-06-SE-DS",
        "total_raw": 11287,
        "valid_tx": 1686,
        "retention": "14,9%",
        "skills_count": 109,
        "avg_skill": "8,73",
        "median_skill": "7,0",
        "default_min_sup": 0.03,
        "segments": {
            "ALL": ("ALL — SE & Data Science (1.686)", "RULES-ALL.csv"),
            "SE": ("SE — Software Engineering (1.375)", "RULES-SE.csv"),
            "DS": ("DS — Data Science & Analytics (303)", "RULES-DS.csv"),
            "NICHE": ("NICHE — Rules Spesifik (1.117)", "RULES-NICHE.csv"),
        },
        "funnel": [
            ("1. Raw Gabungan Scraping Utama", 11287, 100.0),
            ("2. Dedup Lintas Portal", 7640, 67.7),
            ("3a. Filter Wilayah Indonesia", 7590, 67.2),
            ("3b. Filter Domain SE & DS", 1810, 16.0),
            ("4. Transaksi Valid (>= 1 Skill)", 1686, 14.9),
        ],
    },
}


@st.cache_data(show_spinner=False)
def load_rules(track_id: str, segment_id: str) -> pd.DataFrame:
    cfg = TRACK_CONFIG[track_id]
    _, filename = cfg["segments"][segment_id]
    path = cfg["dir"] / f"{cfg['prefix']}-{filename}"
    if not path.exists():
        return pd.DataFrame()
    df = pd.read_csv(path, encoding="utf-8-sig")
    if "is_cross_domain" in df.columns:
        df["is_cross_domain"] = df["is_cross_domain"].astype(bool)
    return df


@st.cache_data(show_spinner=False)
def load_clean_dataset(track_id: str) -> pd.DataFrame:
    cfg = TRACK_CONFIG[track_id]
    path = cfg["dir"] / f"{cfg['prefix']}-DATASET-CLEAN.csv"
    if not path.exists():
        return pd.DataFrame()
    return pd.read_csv(path, encoding="utf-8-sig", low_memory=False)


@st.cache_data(show_spinner=False)
def load_model_summary(track_id: str) -> dict:
    cfg = TRACK_CONFIG[track_id]
    path = cfg["dir"] / f"{cfg['prefix']}-MODEL-SUMMARY.json"
    if not path.exists():
        raise FileNotFoundError(f"Ringkasan model tidak ditemukan: {path}")
    with path.open(encoding="utf-8-sig") as file:
        return json.load(file)
