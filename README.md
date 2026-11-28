# FP-DM-A-06 — Association Rule Mining Job Portal

**Judul Proyek:**
> *Penerapan Association Rule Mining Menggunakan Algoritma Apriori untuk Mengungkap Pola Kebutuhan Skill Bidang Software Engineering dan Data Science Melalui Web Scraping*

Proyek ini disusun mengikuti framework **CRISP-DM**, modul kuliah Data Mining (*Week 1–10*), ketentuan **Panduan Final Project Data Mining**, serta paper acuan *Association Rule Mining for Uncovering Co-occurring Skill Sets in Multi-Portal ICT Job Advertisements* (Samwi et al., 2026).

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
│   │   │   ├── FP-DM-A-06-DATASET-RAW.csv           # Gabungan mentah 6 portal lokal Indonesia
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
│   └── processed/                                   # Output tahap Data Preparation & Modeling (tahap lanjut)
├── 01_Scraping_Portal_Indonesia.ipynb               # Data Acquisition Lokal (Kalibrr, Dealls, Glints, TIA, Foundit, KitaLulus)
├── 01b_Official_API_Access_Indonesia.ipynb          # Data Acquisition Lokal via Official API Key (Careerjet, Jooble, JSearch, LinkedIn)
├── 02_Scraping_Portal_Global_Opsional.ipynb         # Data Acquisition Global Opsional (Himalayas, Arbeitnow, RemoteOK, Remotive)
├── 03_Data_Understanding_and_EDA.ipynb              # Step 2 CRISP-DM: Data Understanding & EDA Visual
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
| **2a. Data Acquisition (Lokal)** | `01_Scraping_Portal_Indonesia.ipynb` | **Selesai (6 Portal)** | Terkumpul **9.564 baris mentah** dari Kalibrr (`3.354`), Dealls (`2.426`), Glints ID (`1.953`), Foundit ID (`1.031`), KitaLulus (`500`), & Tech in Asia (`300`). |
| **2b. Data Acquisition (API Access Lokal)** | `01b_Official_API_Access_Indonesia.ipynb` | **Selesai (`1.723` baris)** | Terkumpul **1.723 baris mentah** dari Careerjet (`883`), Fantastic LinkedIn (`400`), JSearch (`283`), LinkedIn RapidAPI (`150`), & Jooble (`7`). |
| **2c. Data Acquisition (Global - Opsional)** | `02_Scraping_Portal_Global_Opsional.ipynb` | **Siap pakai** | Opsional untuk pembanding pasar global (Himalayas, Arbeitnow, RemoteOK, Remotive). |
| **2d. Data Understanding & EDA** | `03_Data_Understanding_and_EDA.ipynb` | **Selesai (Gabungan `11.287` baris)** | Mengaudit gabungan 6 portal scraping + 5 sumber API Access (17 atribut mentah, 6 dimensi kualitas, & grafik EDA). |
| **3. Data Preparation** | *(Berikutnya: `04_Data_Preparation.ipynb`)* | **Belum dibuat** | Filter lokasi Indonesia + SE/DS, *HTML cleaning*, deduplikasi lintas-portal (*hash*), ekstraksi kamus *skill*, & `TransactionEncoder` (matriks 1/0). |
| **4. Modeling & 5. Evaluation** | *(Berikutnya: `05_Modeling_Apriori.ipynb`)* | **Belum dibuat** | Algoritma **Apriori** (`mlxtend`), tuning `min_support` & `min_confidence`, evaluasi *Support, Confidence, Lift*, analisis per bidang (SE vs DS) & lintas bidang. |
| **6. Deployment (Streamlit)** | *(Berikutnya: `app.py`)* | **Belum dibuat** | Aplikasi Streamlit interaktif (EDA + filter aturan asosiasi + *network graph* skill). |

---

## 3. Catatan Responsible Scraping (`robots.txt`) & Pemisahan Metode

Untuk dokumentasi **BAB II (Metodologi)** sesuai modul *Week 10*:
1. **Portal Lokal di `01_Scraping_Portal_Indonesia.ipynb` (Tanpa API Key, Lolos Audit `robots.txt`):**
   - **Kalibrr (`kalibrr.com/robots.txt`)**: Diizinkan pada pencarian publik.
   - **Dealls (`dealls.com/robots.txt`)**: Diizinkan (`Allow: /`), `limit <= 55` + pengayaan halaman detail HTML/JSON-LD (`Deskripsi Pekerjaan` & `Kualifikasi`).
   - **Glints Indonesia (`glints.com/robots.txt`)**: Parameter `?` pada `/explore?*` dibatasi, namun menyediakan sitemap resmi `sitemap_index.xml` (`756` file `sitemap_job_id_*.xml`) dan mengizinkan halaman detail `/id/opportunities/jobs/{slug}/{uuid}` (`__NEXT_DATA__` + JSON-LD `JobPosting`).
   - **Tech in Asia Jobs (`techinasia.com/robots.txt`)**: Diizinkan pada `/api/2.0/job-postings`.
   - **Foundit Indonesia (`foundit.id/robots.txt`)**: Diizinkan pada `active-jobs-sitemap0.xml.gz` + HTML Parsing `BeautifulSoup` (JSON-LD `JobPosting`).
   - **KitaLulus (`kitalulus.com/robots.txt`)**: Diizinkan untuk `User-Agent: *` melalui `sitemap.xml` (`189` file `sitemap-jobs/job-detail-*.xml`) + HTML Parsing `BeautifulSoup` (menyimpan pula riwayat lowongan historis seperti paper acuan).
2. **Official API Access di `01b_Official_API_Access_Indonesia.ipynb` (Berbasis API Key Resmi):**
   - **Careerjet Official API v4 (`locale_code=id_ID`)**: Pengganti resmi karena halaman HTML Careerjet melarang *bot crawler*. Daftar kunci gratis di akun Publisher Careerjet (`careerjet.co.id/partners/api`).
   - **Jooble Official API (`jooble.org/api/{key}`)** *(atau `id.jooble.org` bila mendaftar di domain `.id`)*: Agregator lowongan resmi (`jooble.org/api/about`).
   - **JSearch via RapidAPI (`country=id`)**: Mengambil hasil indeks Google for Jobs Indonesia (mencakup lowongan dari LinkedIn, Indeed, JobStreet, dll. tanpa melanggar proteksi `403` situs asli).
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

### B. Menambahkan Data KitaLulus Tanpa Mengulang 4 Portal Sebelumnya
Karena 4 portal pertama di `data/raw/Lokal Indonesia/` sudah lengkap (`7.111` baris), Anda cukup membuka `01_Scraping_Portal_Indonesia.ipynb` lalu menjalankan:
1. Sel **Bagian 1** (*Import Library & Konfigurasi*),
2. Sel **Bagian 7** (*Portal 5 — KitaLulus Indonesia*),
3. Sel **Bagian 8** (*Penggabungan Dataset Mentah Portal Indonesia*).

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
- **Jangan mengedit manual file di dalam `data/raw/`.** Seluruh pembersihan dan penggabungan antara `FP-DM-A-06-DATASET-RAW.csv` dan `FP-DM-A-06-DATASET-OFFICIAL-API-RAW.csv` dilakukan secara terprogram pada tahap **Data Preparation** dan disimpan ke `data/processed/`.

---

## 5. Checklist Luaran Final Project (`FP-DM-A-06`)

- [ ] `FP-DM-A-06-REPORT.pdf` — Laporan lengkap BAB I–V (PDF)
- [ ] `FP-DM-A-06-DATASET.csv` — Dataset mentah sebelum *Data Preparation*
- [ ] `FP-DM-A-06-KODEPROGRAM_1.ipynb` (dan seterusnya berurutan) + `README` penjelasan tiap file
- [ ] `FP-DM-A-06-LINKSTREAMLIT.pdf` — Tautan aplikasi Streamlit aktif (menampilkan EDA & hasil *Association Rules*)
