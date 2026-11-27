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
│   │   ├── Lokal Indonesia/                         # Dataset mentah 4 portal Indonesia (JANGAN DIEDIT MANUAL)
│   │   │   ├── kalibrr_raw.csv & .json              # 3.354 baris mentah Kalibrr Indonesia
│   │   │   ├── dealls_raw.csv & .json               # 2.426 baris mentah Dealls
│   │   │   ├── techinasia_raw.csv & .json           # 300 baris mentah Tech in Asia Jobs
│   │   │   ├── foundit_raw.csv & .json              # 1.031 baris mentah Foundit Indonesia
│   │   │   └── FP-DM-A-06-DATASET-RAW.csv           # Gabungan mentah 4 portal lokal (7.111 baris)
│   │   └── Global/                                  # (Opsional) Dataset mentah 4 portal global terbuka
│   │       ├── himalayas_raw.csv & .json
│   │       ├── arbeitnow_raw.csv & .json
│   │       ├── remoteok_raw.csv & .json
│   │       ├── remotive_raw.csv & .json
│   │       ├── FP-DM-A-06-DATASET-GLOBAL-RAW.csv    # Gabungan mentah 4 portal global
│   │       └── global_open_raw.csv                  # Arsip gabungan awal sebelumnya
│   └── processed/                                   # Output tahap Data Preparation & Modeling (tahap lanjut)
├── 01_Scraping_Portal_Indonesia.ipynb               # Step 1-2 CRISP-DM: Data Acquisition lokal Indonesia
├── 02_Scraping_Portal_Global_Opsional.ipynb         # Step 1-2 CRISP-DM (Opsional): Data Acquisition global
├── 03_Data_Understanding_and_EDA.ipynb              # Step 2 CRISP-DM: Data Understanding & EDA Visual
├── requirements.txt                                 # Daftar library Python proyek
└── README.md                                        # Panduan dokumentasi tim
```

---

## 2. Status Progres Tim & Peta Kerja Lanjutan (CRISP-DM)

Gunakan daftar ini agar seluruh anggota kelompok mengetahui tahap yang sudah selesai dan tahap yang perlu dikerjakan selanjutnya:

| Tahap CRISP-DM | File Terkait | Status | Keterangan untuk Tim |
| :--- | :--- | :---: | :--- |
| **1. Business Understanding** | Laporan BAB I | **Siap ditulis** | Latar belakang, rumusan masalah, tujuan, dan batasan (*snapshot* lowongan aktif Nov 2026). |
| **2. Data Acquisition (Lokal)** | `01_Scraping_Portal_Indonesia.ipynb` | **Selesai** | Terkumpul **7.111 baris mentah** dari 4 portal Indonesia yang patuh `robots.txt`. |
| **2b. Data Acquisition (Global - Opsional)** | `02_Scraping_Portal_Global_Opsional.ipynb` | **Siap pakai** | Opsional jika ingin memperluas analisis ke pasar global (Himalayas, Arbeitnow, RemoteOK, Remotive). |
| **2c. Data Understanding & EDA** | `03_Data_Understanding_and_EDA.ipynb` | **Selesai** | Memuat profil 17 atribut, 6 dimensi kualitas data, dan grafik EDA untuk bahan BAB III & Streamlit. |
| **3. Data Preparation** | *(Berikutnya: `04_Data_Preparation.ipynb`)* | **Belum dibuat** | Filter lokasi Indonesia + SE/DS, *HTML cleaning*, deduplikasi lintas-portal (*hash*), ekstraksi kamus *skill*, & `TransactionEncoder` (matriks 1/0). |
| **4. Modeling & 5. Evaluation** | *(Berikutnya: `05_Modeling_Apriori.ipynb`)* | **Belum dibuat** | Algoritma **Apriori** (`mlxtend`), tuning `min_support` & `min_confidence`, evaluasi *Support, Confidence, Lift*, analisis per bidang (SE vs DS) & lintas bidang. |
| **6. Deployment (Streamlit)** | *(Berikutnya: `app.py`)* | **Belum dibuat** | Aplikasi Streamlit interaktif (EDA + filter aturan asosiasi + *network graph* skill), lalu di-deploy untuk mendapatkan link PDF. |

---

## 3. Catatan Responsible Scraping (`robots.txt`)

Untuk dokumentasi **BAB II (Metodologi)**, berikut ringkasan audit kepatuhan sumber data:
- **Portal Lokal yang Digunakan (Lolos Audit):**
  - **Kalibrr (`kalibrr.com/robots.txt`)**: Diizinkan pada pencarian publik (`Disallow` hanya `/root` dan `/candidate/profile`).
  - **Dealls (`dealls.com/robots.txt`)**: Diizinkan (`User-agent: *`, `Allow: /`), batas API `limit <= 55`.
  - **Tech in Asia Jobs (`techinasia.com/robots.txt`)**: Diizinkan pada endpoint publik `/api/2.0/job-postings`.
  - **Foundit Indonesia (`foundit.id/robots.txt`)**: Diizinkan pada `active-jobs-sitemap0.xml.gz` dan halaman detail `/job/...` (*HTML Parsing* `BeautifulSoup` + JSON-LD `JobPosting`).
- **Portal yang Dikecualikan:**
  - **LinkedIn, Jora ID, Careerjet ID, NodeFlair**: Dilarang oleh `robots.txt`.
  - **JobStreet, Glints, Indeed, Cake.me, Loker.id, Prosple**: Memblokir akses otomatis (`HTTP 403 Forbidden`).

---

## 4. Panduan Menjalankan Lingkungan & Notebook untuk Anggota Tim

### A. Persiapan Environment
1. Pastikan Python 3.10+ sudah terpasang, lalu install seluruh dependensi dari folder proyek:
   ```bash
   pip install -r requirements.txt
   ```
2. Jika ingin membuka atau mengedit notebook, gunakan **Antigravity IDE / VS Code / Jupyter**.
3. **Penting (Windows/Excel):** Tutup file `.csv` di Excel sebelum menjalankan notebook yang menulis CSV. Jika file masih terkunci, fungsi `safe_to_csv` akan otomatis membuat file cadangan bertanda waktu agar proses tidak gagal.

### B. Aturan Kerja Data Mentah (`data/raw/`)
- **Jangan mengubah isi folder `data/raw/Lokal Indonesia/` secara manual.** Panduan Final Project mewajibkan dataset mentah sebelum *Data Preparation* dikumpulkan apa adanya.
- Semua proses pembersihan, penghapusan duplikat, penyaringan non-IT, dan transformasi harus dilakukan lewat kode Python (di notebook tahap 03/04) dan hasilnya disimpan ke `data/processed/`.
- Perbedaan `.json` dan `.csv`:
  - **`.json`**: Arsip mentah penuh respons asli API (40+ field bersarang) sebagai cadangan bila butuh atribut tambahan tanpa *scraping* ulang.
  - **`.csv`**: Tabel 17 kolom seragam antarportal yang dipakai di pipeline analisis dan dikumpulkan sebagai luaran dataset.

### C. Menjalankan Ulang Notebook Scraping (Jika Diperlukan)
- Di `01_Scraping_Portal_Indonesia.ipynb` dan `02_Scraping_Portal_Global_Opsional.ipynb`, terdapat variabel **`TEST_MODE`** pada sel konfigurasi pertama:
  - `TEST_MODE = True` → mode uji coba cepat (sampel kecil).
  - `TEST_MODE = False` → mode *scraping* penuh semua halaman.

---

## 5. Checklist Luaran Final Project (`FP-DM-A-06`)

Mengacu pada *Panduan Final Project Data Mining*, pastikan seluruh luaran berikut lengkap dan konsisten sebelum pengumpulan:
- [ ] `FP-DM-A-06-REPORT.pdf` — Laporan lengkap BAB I–V (PDF)
- [ ] `FP-DM-A-06-DATASET.csv` — Dataset mentah sebelum *Data Preparation* (`data/raw/Lokal Indonesia/FP-DM-A-06-DATASET-RAW.csv`)
- [ ] `FP-DM-A-06-KODEPROGRAM_1.ipynb` (dan seterusnya berurutan) + `README` penjelasan tiap file jika terpisah
- [ ] `FP-DM-A-06-LINKSTREAMLIT.pdf` — Tautan aplikasi Streamlit aktif (menampilkan EDA & hasil *Association Rules*)
