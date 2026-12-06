# FP-DM-A-06 — Association Rule Mining Job Portal (Indonesia)

**Cakupan Proyek (Tersedia 2 Jalur Terpisah untuk Eksperimen & Laporan):**
- **Jalur A (Fokus Software Engineering & Data Science):** *Penerapan Association Rule Mining Menggunakan Algoritma Apriori untuk Mengungkap Pola Kebutuhan Skill Bidang Software Engineering dan Data Science Melalui Web Scraping*
- **Jalur B (Ekspansi All-IT / ICT — 7 Rumpun):** *Cakupan Seluruh Bidang Teknologi Informasi / ICT (Software Engineering, Data Science, IT Support, Network/Infra, Cybersecurity, UI/UX, & IT PM/BA/ERP)*

Proyek ini disusun mengikuti framework **CRISP-DM**, modul kuliah Data Mining (*Week 1–10*, *Modul Eps 4 & Eps 7*), ketentuan **Panduan Final Project Data Mining**, serta paper acuan *Association Rule Mining for Uncovering Co-occurring Skill Sets in Multi-Portal ICT Job Advertisements* (Samwi et al., 2026).

---

## 1. Struktur Folder Proyek

```text
FP-DM-A-06-Association Rules Job Portal/
├── data/
│   ├── raw/
│   │   ├── Lokal Indonesia/                         # Dataset mentah portal Indonesia (JANGAN DIEDIT MANUAL)
│   │   │   ├── kalibrr_raw.csv & .json              # Kalibrr Indonesia (Public Search JSON)
│   │   │   ├── dealls_raw.csv & .json               # Dealls Indonesia (Public JSON + Detail HTML/JSON-LD)
│   │   │   ├── glints_raw.csv & .json               # Glints Indonesia (Official Sitemap + __NEXT_DATA__/JSON-LD)
│   │   │   ├── techinasia_raw.csv & .json           # Tech in Asia Jobs (Public JSON)
│   │   │   ├── foundit_raw.csv & .json              # Foundit Indonesia (Sitemap + BeautifulSoup JSON-LD)
│   │   │   ├── kitalulus_raw.csv & .json            # KitaLulus Indonesia (Sitemap + BeautifulSoup HTML)
│   │   │   ├── FP-DM-A-06-DATASET-RAW.csv           # Gabungan mentah 6 portal lokal Indonesia (9.564 baris)
│   │   │   ├── Ekspansi IT/                         # Output 01c_Scraping_Ekspansi_IT_Indonesia.ipynb (Non-SE/DS IT)
│   │   │   │   ├── kalibrr_ext_raw.csv & .json
│   │   │   │   ├── glints_ext_raw.csv & .json
│   │   │   │   ├── foundit_ext_raw.csv & .json
│   │   │   │   ├── kitalulus_ext_raw.csv & .json
│   │   │   │   └── FP-DM-A-06-DATASET-RAW-EKSPANSI-IT.csv  # Tambahan 2.334 baris All-IT
│   │   │   └── Official API/                        # Output dari 01b_Official_API_Access_Indonesia.ipynb
│   │   │       ├── careerjet_api_raw.csv & .json
│   │   │       ├── jooble_api_raw.csv & .json
│   │   │       ├── jsearch_api_raw.csv & .json
│   │   │       ├── fantastic_linkedin_raw.csv & .json
│   │   │       ├── rapidapi_linkedin_raw.csv & .json
│   │   │       └── FP-DM-A-06-DATASET-OFFICIAL-API-RAW.csv
│   │   └── Global/                                  # (Opsional) Dataset mentah portal global terbuka
│   │       ├── himalayas_raw.csv & .json
│   │       ├── arbeitnow_raw.csv & .json
│   │       ├── remoteok_raw.csv & .json
│   │       ├── remotive_raw.csv & .json
│   │       └── FP-DM-A-06-DATASET-GLOBAL-RAW.csv    # Gabungan mentah 4 portal global
│   └── processed/                                   # Output Data Preparation & Modeling terpisah per jalur
│       ├── SE_DS/                                   # Jalur A: Khusus Software Engineering & Data Science
│       │   ├── FP-DM-A-06-SE-DS-DATASET-CLEAN.csv          # 1.686 transaksi SE & DS bersih + metadata
│       │   ├── FP-DM-A-06-SE-DS-APRIORI-MATRIX-*.csv       # Matriks biner 1/0 (ALL, SE, DS) — input Apriori
│       │   ├── FP-DM-A-06-SE-DS-ITEMSETS-ALL.csv           # 1.238 frequent itemsets (max_len=3)
│       │   ├── FP-DM-A-06-SE-DS-RULES-*.csv                # Association rules + metrik (ALL, SE, DS, NICHE)
│       │   ├── FP-DM-A-06-SE-DS-PREP-SUMMARY.json
│       │   └── FP-DM-A-06-SE-DS-MODEL-SUMMARY.json
│       └── ALL_IT/                                  # Jalur B: Cakupan All-IT / ICT (7 Rumpun)
│           ├── FP-DM-A-06-ALL-IT-DATASET-CLEAN.csv         # 3.172 transaksi All-IT bersih + metadata
│           ├── FP-DM-A-06-ALL-IT-APRIORI-MATRIX-*.csv      # Matriks biner 1/0 (ALL + 5 segmen rumpun)
│           ├── FP-DM-A-06-ALL-IT-ITEMSETS-ALL.csv          # 997 frequent itemsets (max_len=3)
│           ├── FP-DM-A-06-ALL-IT-RULES-*.csv               # Association rules + metrik (ALL, SE, DS, INFRA-SUPPORT, CYBERSECURITY, PM-BA-UIUX, NICHE)
│           ├── FP-DM-A-06-ALL-IT-PREP-SUMMARY.json
│           └── FP-DM-A-06-ALL-IT-MODEL-SUMMARY.json
├── 01_Scraping_Portal_Indonesia.ipynb               # Data Acquisition Lokal Utama (6 Portal: 9.564 baris)
├── 01b_Official_API_Access_Indonesia.ipynb          # Data Acquisition via API Access (5 Sumber: 1.723 baris)
├── 01c_Scraping_Ekspansi_IT_Indonesia.ipynb         # Ekspansi Terfokus Sub-Bidang IT Non-SE/DS (4 Portal: 2.334 baris)
├── 02_Scraping_Portal_Global_Opsional.ipynb         # Data Acquisition Global Opsional (Himalayas, Arbeitnow, RemoteOK, Remotive)
├── 03_Data_Understanding_and_EDA.ipynb              # Step 2 (Jalur SE & DS): Data Understanding (11.287 baris)
├── 03b_Data_Understanding_and_EDA_All_IT.ipynb      # Step 2 (Jalur All-IT / ICT): Data Understanding (13.621 baris)
├── 04_Data_Preparation.ipynb                        # Step 3 (Jalur SE & DS): 1.686 transaksi bersih -> processed/SE_DS/
├── 04b_Data_Preparation_All_IT.ipynb                # Step 3 (Jalur All-IT / ICT): 3.172 transaksi bersih -> processed/ALL_IT/
├── 05_Data_Modeling_&_Evaluation.ipynb              # Step 4 & 5 (Jalur SE & DS): Apriori, Sensitivitas, Evaluasi, & Visualisasi
├── 05b_Data_Modeling_&_Evaluation_All_IT.ipynb      # Step 4 & 5 (Jalur All-IT / ICT): Apriori Lintas 7 Rumpun & Perbandingan Jalur
├── .env.example                                     # Template variabel API Key untuk tim
├── .gitignore                                       # Melindungi .env dan file sementara agar tidak ter-push
├── requirements.txt                                 # Daftar library Python proyek
└── README.md                                        # Panduan dokumentasi tim
```

---

## 2. Status Progres Tim & Peta Kerja Lanjutan (CRISP-DM)

| Tahap CRISP-DM | File Terkait | Status | Keterangan untuk Tim |
| :--- | :--- | :---: | :--- |
| **1. Business Understanding** | Laporan BAB I | **Siap ditulis** | Latar belakang, rumusan masalah, tujuan, dan batasan masalah. |
| **2a. Data Acquisition (Lokal Utama)** | `01_Scraping_Portal_Indonesia.ipynb` | **Selesai (6 Portal)** | Terkumpul **9.564 baris mentah** dari Kalibrr (`3.354`), Dealls (`2.426`), Glints ID (`1.953`), Foundit ID (`1.031`), KitaLulus (`500`), & Tech in Asia (`300`). |
| **2a+. Data Acquisition (Ekspansi IT)** | `01c_Scraping_Ekspansi_IT_Indonesia.ipynb` | **Selesai (`+2.334` baris)** | Ekspansi terfokus sub-bidang IT Non-SE/DS (*Support, Network, Cyber, UI/UX, PM/BA/ERP*): Kalibrr (`1.077`), Glints (`483`), KitaLulus (`417`), Foundit (`357`). |
| **2b. Data Acquisition (API Access Lokal)** | `01b_Official_API_Access_Indonesia.ipynb` | **Selesai (`1.723` baris)** | Terkumpul **1.723 baris mentah** dari Careerjet (`883`), Fantastic LinkedIn (`400`), JSearch (`283`), LinkedIn RapidAPI (`150`), & Jooble (`7`). |
| **2c. Data Acquisition (Global - Opsional)** | `02_Scraping_Portal_Global_Opsional.ipynb` | **Siap pakai** | Opsional untuk pembanding pasar global (Himalayas, Arbeitnow, RemoteOK, Remotive). |
| **2d. Data Understanding (SE & DS)** | `03_Data_Understanding_and_EDA.ipynb` | **Selesai (`11.287` baris)** | Audit kualitas & EDA gabungan `01` + `01b` khusus konteks SE & Data Science. |
| **2d+. Data Understanding (All-IT)** | `03b_Data_Understanding_and_EDA_All_IT.ipynb` | **Selesai (`13.621` baris)** | Audit kualitas & EDA gabungan `01` + `01c` + `01b` pada 7 rumpun All-IT / ICT. |
| **3. Data Preparation (SE & DS)** | `04_Data_Preparation.ipynb` | **Selesai (`1.686` transaksi)** | 4-Tier Dedup + anti-substring regex -> **`1.686` transaksi valid** (`109` skill; SE=`1.383`, DS=`311`) di `data/processed/SE_DS/`. |
| **3+. Data Preparation (All-IT)** | `04b_Data_Preparation_All_IT.ipynb` | **Selesai (`3.172` transaksi)** | 4-Tier Dedup + 7 rumpun + `152` skill -> **`3.172` transaksi valid** di `data/processed/ALL_IT/`. |
| **4. Modeling & 5. Evaluation (SE & DS)** | `05_Data_Modeling_&_Evaluation.ipynb` | **Selesai (`1.602` strong rules ALL)** | Apriori (`max_len=3`), uji sensitivitas `min_support`, evaluasi *Support/Confidence/Lift/Leverage/Conviction/Zhang*, 6 visualisasi (Modul Eps 7 + Samwi et al.). |
| **4+. Modeling & 5+. Evaluation (All-IT)** | `05b_Data_Modeling_&_Evaluation_All_IT.ipynb` | **Selesai (`1.178` strong rules ALL)** | Apriori agregat `ALL` (`min_support=0.02`) + 5 segmen rumpun (`SE, DS, INFRA_SUPPORT, CYBERSECURITY, PM_BA_UIUX`) + `NICHE` + perbandingan Jalur A vs B. |
| **6. Deployment (Streamlit)** | *(Berikutnya: `app.py`)* | **Belum dibuat** | Aplikasi Streamlit interaktif (EDA + eksplorasi aturan asosiasi + visualisasi *network* + rekomendasi skill). |

---

## 3. Catatan Responsible Scraping (`robots.txt`) & Pemisahan Metode

Untuk dokumentasi **BAB II (Metodologi)** sesuai modul *Week 10*:
1. **Portal Lokal di `01_Scraping_Portal_Indonesia.ipynb` & `01c_Scraping_Ekspansi_IT_Indonesia.ipynb` (Tanpa API Key, Lolos Audit `robots.txt`):**
   - **Kalibrr (`kalibrr.com/robots.txt`)**: Diizinkan pada pencarian publik.
   - **Dealls (`dealls.com/robots.txt`)**: Diizinkan (`Allow: /`), `limit <= 55` + pengayaan halaman detail HTML/JSON-LD (`Deskripsi Pekerjaan` & `Kualifikasi`).
   - **Glints Indonesia (`glints.com/robots.txt`)**: Parameter `?` pada `/explore?*` dibatasi, namun menyediakan sitemap resmi `sitemap_index.xml` (`756` file `sitemap_job_id_*.xml`) dan mengizinkan halaman detail `/id/opportunities/jobs/{slug}/{uuid}` (`__NEXT_DATA__` + JSON-LD `JobPosting`).
   - **Tech in Asia Jobs (`techinasia.com/robots.txt`)**: Diizinkan pada `/api/2.0/job-postings`.
   - **Foundit Indonesia (`foundit.id/robots.txt`)**: Diizinkan pada `active-jobs-sitemap0.xml.gz` + HTML Parsing `BeautifulSoup` (JSON-LD `JobPosting`).
   - **KitaLulus (`kitalulus.com/robots.txt`)**: Diizinkan untuk `User-Agent: *` melalui `sitemap.xml` (`189` file `sitemap-jobs/job-detail-*.xml`) + HTML Parsing `BeautifulSoup`.
2. **Official API Access di `01b_Official_API_Access_Indonesia.ipynb` (Berbasis API Key Resmi):**
   - **Careerjet Official API v4 (`locale_code=id_ID`)**: Pengganti resmi karena halaman HTML Careerjet melarang *bot crawler*.
   - **Jooble Official API (`jooble.org/api/{key}`)**: Agregator lowongan resmi.
   - **JSearch via RapidAPI (`country=id`)**: Mengambil hasil indeks Google for Jobs Indonesia.
   - **Fantastic.jobs & LinkedIn Job Search RapidAPI**: Mengambil lowongan aktif LinkedIn Indonesia secara terstruktur.
3. **Portal yang Tidak Di-scrape Langsung:**
   - **LinkedIn, Jora ID, NodeFlair**: Dilarang oleh `robots.txt`.
   - **JobStreet (`id.jobstreet.com` / `ph.jobstreet.com`)**: Melarang `/api/jobsearch/`, `/graphql`, serta `*/job/` pada `robots.txt` dan menerapkan proteksi anti-bot **Cloudflare Challenge (`HTTP 403` — `Just a moment...`)**.
   - **Indeed, Cake.me, Loker.id, Prosple, Dicoding**: Diblokir proteksi server/WAF (`HTTP 403` / `202`).

---

## 4. Panduan Kerja untuk Anggota Tim

### A. Persiapan Environment
```bash
pip install -r requirements.txt
```
- Tutup file `.csv` di Excel sebelum menjalankan sel penyimpanan CSV pada notebook.

### B. Struktur Modular Akuisisi Data (`01` + `01c` + `01b`)
- `01_Scraping_Portal_Indonesia.ipynb` menyimpan data utama (`9.564` baris) di `data/raw/Lokal Indonesia/FP-DM-A-06-DATASET-RAW.csv`.
- `01c_Scraping_Ekspansi_IT_Indonesia.ipynb` secara otomatis melewati `(source_portal, job_id)` dan URL yang sudah ada di `01`, mengambil khusus sub-bidang IT Non-SE/DS (`2.334` baris), dan menyimpannya terpisah di `data/raw/Lokal Indonesia/Ekspansi IT/FP-DM-A-06-DATASET-RAW-EKSPANSI-IT.csv`.

### C. Menggunakan Notebook Official & Third-Party API (`01b_Official_API_Access_Indonesia.ipynb`)

> **⚠️ PERHATIAN PENTING UNTUK TIM (RATE LIMIT & TRIAL BERBAYAR):**
> - **Jangan asal menekan `Run All` pada `01b_Official_API_Access_Indonesia.ipynb`!** Data dari seluruh provider API saat ini **sudah terkumpul (`1.723` baris)** di `data/raw/Lokal Indonesia/Official API/`.
> - Menjalankan ulang sel `fetch_*` akan **mengirim *request* baru dan memotong kuota API**, sedangkan isi file CSV hanya akan **ditimpa (*overwrite*)**, bukan bertambah. Jika hanya ingin menggabungkan ulang file CSV lokal, jalankan **Bagian 1** dan **Bagian 7** saja (0 *request* API).
> - Perhatikan batas kuota & status paket masing-masing API sebelum menjalankan:
>   1. **Fantastic.jobs Direct API:** Berjalan di **Free 14-day Trial** (`28 Nov – 12 Des 2026`) dengan batas **500 lowongan & 100 *requests* per 2 minggu**. Setelah kuota habis atau masa *trial* berakhir, akses akan berhenti dan paket lanjutannya berbayar.
>   2. **JSearch (RapidAPI):** Paket **Basic (\$0/bln)** memiliki *Hard Limit* **200 *requests*/bulan** (maks `1.000 req/jam`). Jangan ubah ke paket berbayar tanpa persetujuan tim.
>   3. **LinkedIn Job Search API (RapidAPI):** Kuota gratis sangat terbatas (~25 *requests* / ~150–250 lowongan per bulan); berhati-hati terhadap batas *overage* atau paket berbayar pada akun RapidAPI.
>   4. **Jooble API:** Batas default **100 *requests*/hari**.
>   5. **Careerjet Official API:** Memerlukan alamat IP publik terdaftar di tab *"Alamat IP server"* dashboard Careerjet serta header `Referer` yang sesuai.

1. Salin file `.env.example` menjadi `.env`, lalu isi API Key Anda di dalam `.env` (`CAREERJET_API_KEY`, `CAREERJET_REFERER`, `JOOBLE_API_KEY`, `RAPIDAPI_KEY`, `FANTASTIC_API_KEY`, `RAPIDAPI_LINKEDIN_KEY`). File `.env` otomatis diabaikan oleh `.gitignore` sehingga aman dan tidak akan ikut ter-push ke GitHub.
2. Buka `01b_Official_API_Access_Indonesia.ipynb` dan jalankan **hanya sel provider yang diperlukan** (selalu uji dengan `TEST_MODE = True` terlebih dahulu).
3. Hasilnya tersimpan rapi di `data/raw/Lokal Indonesia/Official API/` dalam format `.json` & `.csv` per provider.

### D. Aturan Data Mentah (`data/raw/`)
- **Jangan mengedit manual file di dalam `data/raw/`.** Seluruh pembersihan dan penggabungan antara `FP-DM-A-06-DATASET-RAW.csv`, `FP-DM-A-06-DATASET-RAW-EKSPANSI-IT.csv`, dan `FP-DM-A-06-DATASET-OFFICIAL-API-RAW.csv` dilakukan secara terprogram pada tahap **Data Preparation (`04_Data_Preparation.ipynb`)** dan disimpan ke `data/processed/`.

---

## 5. Checklist Luaran Final Project (`FP-DM-A-06`)

- [ ] `FP-DM-A-06-REPORT.pdf` — Laporan lengkap BAB I–V (PDF)
- [ ] `FP-DM-A-06-DATASET.csv` — Dataset mentah sebelum *Data Preparation*
- [ ] `FP-DM-A-06-KODEPROGRAM_1.ipynb` (dan seterusnya berurutan) + `README` penjelasan tiap file
- [ ] `FP-DM-A-06-LINKSTREAMLIT.pdf` — Tautan aplikasi Streamlit aktif (menampilkan EDA & hasil *Association Rules*)
