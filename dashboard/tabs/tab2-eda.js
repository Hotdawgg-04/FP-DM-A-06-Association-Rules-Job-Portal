(() => {
  "use strict";

  window.DashboardTabs = window.DashboardTabs || {};

  const EDA_DATA = {
    B: {
      datasetFile: "FP-DM-A-06-ALL-IT-DATASET-CLEAN.csv",
      titlesSubtitle: "Frekuensi judul lowongan kerja bersih pada ekosistem All-IT Indonesia",
      topTitles: [
        { title: "IT Support", count: 89, color: "#0D9488", seg: "Infra/Sup" },
        { title: "Full Stack Developer", count: 51, color: "#2563EB", seg: "SE" },
        { title: "DevOps Engineer", count: 33, color: "#2563EB", seg: "SE" },
        { title: "Product Manager", count: 32, color: "#D97706", seg: "PM/BA/UX" },
        { title: "Fullstack Developer", count: 29, color: "#2563EB", seg: "SE" },
        { title: "IT Support Engineer", count: 29, color: "#0D9488", seg: "Infra/Sup" },
        { title: "IT Project Manager", count: 29, color: "#D97706", seg: "PM/BA/UX" },
        { title: "Staff IT", count: 26, color: "#0D9488", seg: "Infra/Sup" },
        { title: "Data Engineer", count: 24, color: "#8B5CF6", seg: "DS" },
        { title: "UI/UX Designer", count: 22, color: "#0284C7", seg: "PM/BA/UX" }
      ],
      topSkills: [
        { name: "Git", pct: 20.8, count: 659, color: "#2563EB", seg: "SE" },
        { name: "Helpdesk / Ticketing", pct: 19.9, count: 631, color: "#0D9488", seg: "Infra/Sup" },
        { name: "JavaScript", pct: 19.7, count: 625, color: "#2563EB", seg: "SE" },
        { name: "Python", pct: 19.7, count: 625, color: "#8B5CF6", seg: "DS" },
        { name: "SQL", pct: 19.6, count: 621, color: "#10B981", seg: "DS" },
        { name: "Artificial Intelligence", pct: 18.5, count: 587, color: "#8B5CF6", seg: "DS" },
        { name: "REST API", pct: 17.2, count: 546, color: "#2563EB", seg: "SE" },
        { name: "CI/CD", pct: 15.1, count: 480, color: "#2563EB", seg: "SE" },
        { name: "PostgreSQL", pct: 15.0, count: 477, color: "#10B981", seg: "SE" },
        { name: "MySQL", pct: 14.2, count: 450, color: "#10B981", seg: "SE" }
      ],
      regions: [
        { name: "Jakarta / Jabodetabek", count: 1640, pct: 51.7, color: "#2563EB" },
        { name: "Indonesia (Nasional / Remote)", count: 802, pct: 25.3, color: "#3B82F6" },
        { name: "Yogyakarta & Jawa Tengah", count: 205, pct: 6.5, color: "#0D9488" },
        { name: "Surabaya & Jawa Timur", count: 174, pct: 5.5, color: "#0D9488" },
        { name: "Bandung & Jawa Barat", count: 129, pct: 4.1, color: "#0D9488" },
        { name: "Medan & Sumatera", count: 79, pct: 2.5, color: "#F59E0B" },
        { name: "Bali & Nusa Tenggara", count: 71, pct: 2.2, color: "#8B5CF6" },
        { name: "Kalimantan & Kawasan Timur", count: 72, pct: 2.3, color: "#64748B" }
      ],
      workModes: [
        { mode: "Onsite", count: 2790, pct: 88.0, color: "#2563EB" },
        { mode: "Hybrid", count: 188, pct: 5.9, color: "#0D9488" },
        { mode: "Remote", count: 94, pct: 3.0, color: "#10B981" },
        { mode: "Unspecified", count: 100, pct: 3.2, color: "#64748B" }
      ],
      histogramStats: "Median: 6,0 • Mean: 7,49",
      histogram: [
        { bucket: "1", label: "1 skill", count: 279, color: "#94A3B8" },
        { bucket: "2-3", label: "2–3 skill", count: 610, color: "#3B82F6" },
        { bucket: "4-6", label: "4–6 skill", count: 747, color: "#2563EB" },
        { bucket: "7-10", label: "7–10 skill", count: 753, color: "#0D9488" },
        { bucket: "11-15", label: "11–15 skill", count: 528, color: "#10B981" },
        { bucket: "16+", label: "16+ skill", count: 263, color: "#8B5CF6" }
      ]
    },
    A: {
      datasetFile: "FP-DM-A-06-SE-DS-DATASET-CLEAN.csv",
      titlesSubtitle: "Frekuensi judul lowongan kerja bersih pada fokus SE & Data Science",
      topTitles: [
        { title: "Full Stack Developer", count: 51, color: "#2563EB", seg: "SE" },
        { title: "DevOps Engineer", count: 31, color: "#2563EB", seg: "SE" },
        { title: "Fullstack Developer", count: 29, color: "#2563EB", seg: "SE" },
        { title: "Data Engineer", count: 24, color: "#8B5CF6", seg: "DS" },
        { title: "Backend Developer", count: 22, color: "#2563EB", seg: "SE" },
        { title: "Frontend Developer", count: 21, color: "#2563EB", seg: "SE" },
        { title: "Data Analyst", count: 19, color: "#8B5CF6", seg: "DS" },
        { title: "Software Engineer", count: 18, color: "#2563EB", seg: "SE" },
        { title: "Data Scientist", count: 15, color: "#8B5CF6", seg: "DS" },
        { title: "Mobile Developer", count: 14, color: "#2563EB", seg: "SE" }
      ],
      topSkills: [
        { name: "Git", pct: 34.8, count: 587, color: "#2563EB", seg: "SE" },
        { name: "JavaScript", pct: 33.4, count: 563, color: "#2563EB", seg: "SE" },
        { name: "Python", pct: 31.6, count: 533, color: "#8B5CF6", seg: "DS" },
        { name: "SQL", pct: 31.2, count: 526, color: "#10B981", seg: "DS" },
        { name: "REST API", pct: 29.8, count: 502, color: "#2563EB", seg: "SE" },
        { name: "PostgreSQL", pct: 24.4, count: 412, color: "#10B981", seg: "SE" },
        { name: "React", pct: 23.8, count: 401, color: "#2563EB", seg: "SE" },
        { name: "Docker", pct: 22.7, count: 383, color: "#0D9488", seg: "SE" },
        { name: "CI/CD", pct: 21.5, count: 362, color: "#2563EB", seg: "SE" },
        { name: "TypeScript", pct: 20.4, count: 344, color: "#2563EB", seg: "SE" }
      ],
      regions: [
        { name: "Jakarta / Jabodetabek", count: 942, pct: 55.9, color: "#2563EB" },
        { name: "Indonesia (Nasional / Remote)", count: 428, pct: 25.4, color: "#3B82F6" },
        { name: "Yogyakarta & Jawa Tengah", count: 108, pct: 6.4, color: "#0D9488" },
        { name: "Surabaya & Jawa Timur", count: 82, pct: 4.9, color: "#0D9488" },
        { name: "Bandung & Jawa Barat", count: 69, pct: 4.1, color: "#0D9488" },
        { name: "Medan & Sumatera", count: 24, pct: 1.4, color: "#F59E0B" },
        { name: "Bali & Nusa Tenggara", count: 19, pct: 1.1, color: "#8B5CF6" },
        { name: "Kalimantan & Kawasan Timur", count: 14, pct: 0.8, color: "#64748B" }
      ],
      workModes: [
        { mode: "Onsite", count: 1412, pct: 83.7, color: "#2563EB" },
        { mode: "Hybrid", count: 142, pct: 8.4, color: "#0D9488" },
        { mode: "Remote", count: 78, pct: 4.6, color: "#10B981" },
        { mode: "Unspecified", count: 54, pct: 3.2, color: "#64748B" }
      ],
      histogramStats: "Median: 7,0 • Mean: 8,73",
      histogram: [
        { bucket: "1", label: "1 skill", count: 92, color: "#94A3B8" },
        { bucket: "2-3", label: "2–3 skill", count: 238, color: "#3B82F6" },
        { bucket: "4-6", label: "4–6 skill", count: 396, color: "#2563EB" },
        { bucket: "7-10", label: "7–10 skill", count: 468, color: "#0D9488" },
        { bucket: "11-15", label: "11–15 skill", count: 312, color: "#10B981" },
        { bucket: "16+", label: "16+ skill", count: 180, color: "#8B5CF6" }
      ]
    }
  };

  const JOB_PREVIEW_ROWS = [
    { portal: "Glints ID", title: "Data Engineer", company: "PT Total Bangun Persada", rumpun: "Data Science & Analytics", seg: "DS", mode: "Hybrid", region: "Jakarta / Jabodetabek", skillCount: 24, skills: "Python, SQL, Apache Spark, Airflow, Docker, Power BI, ETL / ELT", tracks: ["A", "B"] },
    { portal: "Glints ID", title: "AI Agent Engineer (Python)", company: "My Replica", rumpun: "Software Engineering", seg: "SE", mode: "Remote", region: "Indonesia (Nasional / Remote)", skillCount: 27, skills: "Python, FastAPI, Generative AI / LLM, Docker, PostgreSQL, Redis", tracks: ["A", "B"] },
    { portal: "Foundit ID", title: "Senior ML Engineer", company: "fde times", rumpun: "Data Science & Analytics", seg: "DS", mode: "Onsite", region: "Jakarta / Jabodetabek", skillCount: 25, skills: "Python, PyTorch, TensorFlow, Scikit-learn, BigQuery, Kubernetes", tracks: ["A", "B"] },
    { portal: "Foundit ID", title: "OT Cybersecurity Consultant", company: "Yokogawa", rumpun: "Cybersecurity & InfoSec", seg: "Cyber", mode: "Onsite", region: "Jakarta / Jabodetabek", skillCount: 4, skills: "Information Security / Cyber, Artificial Intelligence, CRM", tracks: ["B"] },
    { portal: "Glints ID", title: "Middle IT Infrastructure Eng.", company: "PT. Far Dinamika Teknologi", rumpun: "Network / Infra / SysAdmin", seg: "Infra/Sup", mode: "Hybrid", region: "Jakarta / Jabodetabek", skillCount: 15, skills: "Cisco / CCNA, MikroTik, Firewall, Linux, VMware, Windows Server", tracks: ["B"] },
    { portal: "KitaLulus", title: "IT Support Specialist", company: "PT Sumber Alfaria Trijaya", rumpun: "IT Support & Operations", seg: "Infra/Sup", mode: "Onsite", region: "Surabaya & Jawa Timur", skillCount: 5, skills: "Helpdesk / Ticketing, Hardware Troubleshooting, Windows, LAN, Microsoft Office", tracks: ["B"] },
    { portal: "JSearch", title: "Full Stack Developer", company: "PT Ruang Raya Indonesia", rumpun: "Software Engineering", seg: "SE", mode: "Hybrid", region: "Jakarta / Jabodetabek", skillCount: 12, skills: "TypeScript, React, Next.js, Node.js, PostgreSQL, Git, REST API, Docker", tracks: ["A", "B"] },
    { portal: "Kalibrr", title: "IT Project Manager", company: "Bank Digital Nusantara", rumpun: "IT PM / BA / ERP", seg: "PM/BA/UX", mode: "Onsite", region: "Jakarta / Jabodetabek", skillCount: 8, skills: "Agile / Scrum, Jira, SDLC, SQL, Stakeholder Management, Risk Management", tracks: ["B"] },
    { portal: "Tech in Asia", title: "Backend Engineer (Golang)", company: "Xendit Indonesia", rumpun: "Software Engineering", seg: "SE", mode: "Remote", region: "Indonesia (Nasional / Remote)", skillCount: 14, skills: "Golang, PostgreSQL, Redis, Kafka, Docker, Kubernetes, CI/CD, Git", tracks: ["A", "B"] },
    { portal: "Dealls", title: "UI/UX Designer", company: "PT Astra Digital Internasional", rumpun: "UI/UX & Product Design", seg: "PM/BA/UX", mode: "Hybrid", region: "Bandung & Jawa Barat", skillCount: 6, skills: "Figma, Design System, Wireframing, User Research, Prototyping, Agile / Scrum", tracks: ["B"] },
    { portal: "Fantastic LI", title: "SOC Analyst Tier 2", company: "PT Telkom Sigma", rumpun: "Cybersecurity & InfoSec", seg: "Cyber", mode: "Onsite", region: "Yogyakarta & Jawa Tengah", skillCount: 9, skills: "SIEM / SOC, Network Security, Incident Response, Linux, Firewall, Python", tracks: ["B"] },
    { portal: "LinkedIn API", title: "Data Analyst", company: "PT GoTo Gojek Tokopedia", rumpun: "Data Science & Analytics", seg: "DS", mode: "Hybrid", region: "Jakarta / Jabodetabek", skillCount: 7, skills: "SQL, Python, Power BI / Tableau, BigQuery, A/B Testing, Statistics", tracks: ["A", "B"] },
    { portal: "KitaLulus", title: "Staff IT Operasional", company: "RS Mitra Keluarga", rumpun: "IT Support & Operations", seg: "Infra/Sup", mode: "Onsite", region: "Medan & Sumatera", skillCount: 3, skills: "Helpdesk / Ticketing, Network Troubleshooting, Windows Server", tracks: ["B"] },
    { portal: "Glints ID", title: "SAP Functional Consultant", company: "PT Indofood CBP", rumpun: "IT PM / BA / ERP", seg: "PM/BA/UX", mode: "Onsite", region: "Jakarta / Jabodetabek", skillCount: 5, skills: "SAP / ERP, SQL, Business Process, UAT, Requirement Gathering", tracks: ["B"] },
    { portal: "Careerjet+Jooble", title: "Junior Web Developer", company: "CV Digital Kreasi", rumpun: "Software Engineering", seg: "SE", mode: "Unspecified", region: "Bali & Nusa Tenggara", skillCount: 2, skills: "JavaScript, MySQL", tracks: ["A", "B"] },
    { portal: "Foundit ID", title: "SysAdmin & Cloud Engineer", company: "PT Kalimantan Prima Persada", rumpun: "Network / Infra / SysAdmin", seg: "Infra/Sup", mode: "Onsite", region: "Kalimantan & Kawasan Timur", skillCount: 10, skills: "Linux, AWS, Docker, CI/CD, Bash, VMware, Monitoring, Network Security", tracks: ["B"] }
  ];

  const TEMPLATE = `
    <h2 id="tab-eda-heading" class="sr-only">Eksplorasi Data (EDA)</h2>

    <!-- Top Filter Bar -->
    <div class="eda-filter-bar card">
      <div class="eda-filter-controls">
        <div class="eda-filter-pill">
          <label for="edaRegionFilter" class="eda-filter-label">Wilayah:</label>
          <select id="edaRegionFilter" class="eda-filter-select" aria-label="Filter Wilayah">
            <option value="ALL">Semua Klaster Indonesia (8)</option>
            <option value="Jakarta / Jabodetabek">Jakarta / Jabodetabek</option>
            <option value="Indonesia (Nasional / Remote)">Indonesia (Nasional / Remote)</option>
            <option value="Yogyakarta &amp; Jawa Tengah">Yogyakarta &amp; Jawa Tengah</option>
            <option value="Surabaya &amp; Jawa Timur">Surabaya &amp; Jawa Timur</option>
            <option value="Bandung &amp; Jawa Barat">Bandung &amp; Jawa Barat</option>
            <option value="Medan &amp; Sumatera">Medan &amp; Sumatera</option>
            <option value="Bali &amp; Nusa Tenggara">Bali &amp; Nusa Tenggara</option>
            <option value="Kalimantan &amp; Kawasan Timur">Kalimantan &amp; Kawasan Timur</option>
          </select>
        </div>

        <div class="eda-filter-pill">
          <label for="edaModeFilter" class="eda-filter-label">Mode Kerja:</label>
          <select id="edaModeFilter" class="eda-filter-select" aria-label="Filter Mode Kerja">
            <option value="ALL">Semua Mode (Onsite / Hybrid / Remote)</option>
            <option value="Onsite">Onsite</option>
            <option value="Hybrid">Hybrid</option>
            <option value="Remote">Remote</option>
            <option value="Unspecified">Unspecified</option>
          </select>
        </div>

        <div class="eda-filter-pill">
          <label for="edaSkillRangeFilter" class="eda-filter-label">Rentang Skill:</label>
          <select id="edaSkillRangeFilter" class="eda-filter-select" aria-label="Filter Rentang Skill">
            <option value="ALL">1 – 27 Skill / Lowongan</option>
            <option value="1">1 skill</option>
            <option value="2-3">2–3 skill</option>
            <option value="4-6">4–6 skill</option>
            <option value="7-10">7–10 skill</option>
            <option value="11-15">11–15 skill</option>
            <option value="16+">16+ skill</option>
          </select>
        </div>
      </div>

      <div class="eda-count-pill" id="edaShowingBadge">Menampilkan 3.172 Lowongan</div>
    </div>

    <!-- Row 1: Top Jabatan & Top 10 Keahlian IT -->
    <div class="split-grid">
      <article class="card">
        <header class="card-header">
          <h3 class="card-title">Top Jabatan Pekerjaan IT Paling Banyak Dibuka</h3>
          <p class="card-subtitle" id="edaTitlesSubtitle">Frekuensi judul lowongan kerja bersih pada ekosistem All-IT Indonesia</p>
        </header>
        <div class="eda-list" id="edaTopTitles"></div>
      </article>

      <article class="card">
        <header class="card-header">
          <h3 class="card-title">Top 10 Keahlian IT (Single-Skill Support Tertinggi)</h3>
          <p class="card-subtitle" id="edaSkillsSubtitle">Proporsi kemunculan skill kanonik pada N = 3.172 transaksi lowongan IT</p>
        </header>
        <div class="eda-list" id="edaTopSkills"></div>
      </article>
    </div>

    <!-- Row 2: Sebaran Geografis & Proporsi Mode Kerja + Histogram -->
    <div class="split-grid">
      <article class="card">
        <header class="card-header">
          <h3 class="card-title">Sebaran Geografis Lowongan IT di Indonesia</h3>
          <p class="card-subtitle">Konsentrasi permintaan talenta IT berdasarkan 8 klaster wilayah utama</p>
        </header>
        <div class="eda-list" id="edaRegions"></div>
      </article>

      <article class="card">
        <header class="card-header">
          <h3 class="card-title">Proporsi Mode Kerja &amp; Distribusi Banyak Skill</h3>
          <p class="card-subtitle" id="edaModeSubtitle">Dominasi kerja Onsite (88%) dan distribusi kepadatan skill per lowongan</p>
        </header>

        <div class="eda-subbox">
          <div class="eda-subbox-label" id="edaWorkModeLabel">PROPORSI MODE KERJA (N = 3.172)</div>
          <div class="stacked-bar" id="edaWorkModeBar" role="img" aria-label="Proporsi mode kerja Onsite, Hybrid, Remote, dan Unspecified"></div>
          <div class="mode-legend" id="edaWorkModeLegend"></div>
        </div>

        <div class="eda-histogram-wrap">
          <div class="eda-histogram-head">
            <span class="eda-subbox-label">HISTOGRAM JUMLAH SKILL PER LOWONGAN</span>
            <span class="kpi-badge badge-teal" id="edaHistogramStats">Median: 6,0 &bull; Mean: 7,49</span>
          </div>
          <div class="eda-histogram" id="edaSkillHistogram"></div>
        </div>
      </article>
    </div>

    <!-- Row 3: Dataset Preview Table -->
    <article class="card">
      <header class="card-header card-header-split">
        <div>
          <h3 class="card-title" id="edaDatasetTitle">Pratinjau Transaksi Lowongan Bersih &amp; Hasil Ekstraksi Skill (FP-DM-A-06-ALL-IT-DATASET-CLEAN.csv)</h3>
          <p class="card-subtitle">Tabel interaktif dengan pencarian kata kunci real-time dan tombol unduh CSV</p>
        </div>
        <div class="eda-table-actions">
          <div class="inline-search-box">
            <svg class="inline-search-icon" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
              <circle cx="11" cy="11" r="8"></circle>
              <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
            </svg>
            <input type="search" id="edaTableSearch" class="inline-search-input" placeholder="Cari judul, perusahaan, skill..." autocomplete="off" />
          </div>
          <button type="button" class="btn-export" id="edaDownloadCsvBtn">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
              <polyline points="7 10 12 15 17 10"></polyline>
              <line x1="12" y1="15" x2="12" y2="3"></line>
            </svg>
            <span>Unduh CSV</span>
          </button>
        </div>
      </header>

      <div class="table-responsive">
        <table class="eda-preview-table">
          <thead>
            <tr>
              <th>PORTAL</th>
              <th>JUDUL LOWONGAN</th>
              <th>PERUSAHAAN</th>
              <th>RUMPUN IT</th>
              <th>MODE</th>
              <th>SKILL</th>
              <th>CONTOH SKILL TEREKSTRAKSI</th>
            </tr>
          </thead>
          <tbody id="edaPreviewBody"></tbody>
        </table>
      </div>
    </article>
  `;

  let refs = {};

  function getSkillBucket(count) {
    if (count <= 1) return "1";
    if (count <= 3) return "2-3";
    if (count <= 6) return "4-6";
    if (count <= 10) return "7-10";
    if (count <= 15) return "11-15";
    return "16+";
  }

  function getFilteredPreviewRows(state) {
    const q = (state.edaTableSearch || state.searchQuery).trim().toLowerCase();
    return JOB_PREVIEW_ROWS.filter((row) => {
      if (!row.tracks.includes(state.track)) return false;
      if (state.segment !== "ALL" && state.segment !== "NICHE" && row.seg !== state.segment) return false;
      if (state.edaRegion !== "ALL" && row.region !== state.edaRegion) return false;
      if (state.edaMode !== "ALL" && row.mode !== state.edaMode) return false;
      if (state.edaSkillRange !== "ALL" && getSkillBucket(row.skillCount) !== state.edaSkillRange) return false;
      if (q) {
        const hay = `${row.portal} ${row.title} ${row.company} ${row.rumpun} ${row.skills}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }

  function computeEdaShowingCount(state, TRACKS) {
    const track = TRACKS[state.track];
    const eda = EDA_DATA[state.track];
    let n = track.validTx;

    if (state.segment !== "ALL" && state.segment !== "NICHE") {
      const segObj = track.segments.find((s) => s.id === state.segment);
      if (segObj) n = segObj.count;
    }
    if (state.edaRegion !== "ALL") {
      const reg = eda.regions.find((r) => r.name === state.edaRegion);
      if (reg) n = Math.round(n * (reg.count / track.validTx));
    }
    if (state.edaMode !== "ALL") {
      const wm = eda.workModes.find((m) => m.mode === state.edaMode);
      if (wm) n = Math.round(n * (wm.count / track.validTx));
    }
    if (state.edaSkillRange !== "ALL") {
      const hb = eda.histogram.find((h) => h.bucket === state.edaSkillRange);
      if (hb) n = Math.max(1, Math.round(n * (hb.count / track.validTx)));
    }
    return n;
  }

  function downloadPreviewDatasetCsv(ctx) {
    const { state, showToast } = ctx;
    const eda = EDA_DATA[state.track];
    const rows = getFilteredPreviewRows(state);
    const csvLines = [
      ["portal", "judul_lowongan", "perusahaan", "rumpun_it", "mode", "wilayah", "jumlah_skill", "skill_terekstraksi"].join(",")
    ];

    rows.forEach((r) => {
      csvLines.push([
        `"${r.portal}"`,
        `"${r.title}"`,
        `"${r.company}"`,
        `"${r.rumpun}"`,
        `"${r.mode}"`,
        `"${r.region}"`,
        r.skillCount,
        `"${r.skills}"`
      ].join(","));
    });

    const blob = new Blob([csvLines.join("\n")], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = eda.datasetFile;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);

    showToast(`Berhasil mengunduh ${rows.length} baris sampel dari ${eda.datasetFile}.`);
  }

  function mount(container, ctx) {
    container.innerHTML = TEMPLATE;
    refs = {
      edaRegionFilter: container.querySelector("#edaRegionFilter"),
      edaModeFilter: container.querySelector("#edaModeFilter"),
      edaSkillRangeFilter: container.querySelector("#edaSkillRangeFilter"),
      edaShowingBadge: container.querySelector("#edaShowingBadge"),
      edaTitlesSubtitle: container.querySelector("#edaTitlesSubtitle"),
      edaTopTitles: container.querySelector("#edaTopTitles"),
      edaSkillsSubtitle: container.querySelector("#edaSkillsSubtitle"),
      edaTopSkills: container.querySelector("#edaTopSkills"),
      edaRegions: container.querySelector("#edaRegions"),
      edaModeSubtitle: container.querySelector("#edaModeSubtitle"),
      edaWorkModeLabel: container.querySelector("#edaWorkModeLabel"),
      edaWorkModeBar: container.querySelector("#edaWorkModeBar"),
      edaWorkModeLegend: container.querySelector("#edaWorkModeLegend"),
      edaHistogramStats: container.querySelector("#edaHistogramStats"),
      edaSkillHistogram: container.querySelector("#edaSkillHistogram"),
      edaDatasetTitle: container.querySelector("#edaDatasetTitle"),
      edaTableSearch: container.querySelector("#edaTableSearch"),
      edaDownloadCsvBtn: container.querySelector("#edaDownloadCsvBtn"),
      edaPreviewBody: container.querySelector("#edaPreviewBody")
    };

    const { state } = ctx;

    refs.edaRegionFilter.addEventListener("change", (e) => {
      state.edaRegion = e.target.value;
      render(ctx);
    });
    refs.edaModeFilter.addEventListener("change", (e) => {
      state.edaMode = e.target.value;
      render(ctx);
    });
    refs.edaSkillRangeFilter.addEventListener("change", (e) => {
      state.edaSkillRange = e.target.value;
      render(ctx);
    });
    refs.edaTableSearch.addEventListener("input", (e) => {
      state.edaTableSearch = e.target.value;
      render(ctx);
    });
    refs.edaDownloadCsvBtn.addEventListener("click", () => downloadPreviewDatasetCsv(ctx));

    refs.edaTopSkills.addEventListener("click", (e) => {
      const row = e.target.closest("[data-skill-pick]");
      if (!row) return;
      const skill = row.dataset.skillPick;
      const nextQuery = state.searchQuery === skill ? "" : skill;
      state.edaTableSearch = nextQuery;
      refs.edaTableSearch.value = nextQuery;
      ctx.syncSearchQuery(nextQuery);
    });

    refs.edaRegions.addEventListener("click", (e) => {
      const row = e.target.closest("[data-region-pick]");
      if (!row) return;
      const region = row.dataset.regionPick;
      state.edaRegion = state.edaRegion === region ? "ALL" : region;
      refs.edaRegionFilter.value = state.edaRegion;
      render(ctx);
    });

    const handleModePick = (e) => {
      const item = e.target.closest("[data-mode-pick]");
      if (!item) return;
      const mode = item.dataset.modePick;
      state.edaMode = state.edaMode === mode ? "ALL" : mode;
      refs.edaModeFilter.value = state.edaMode;
      render(ctx);
    };
    refs.edaWorkModeBar.addEventListener("click", handleModePick);
    refs.edaWorkModeLegend.addEventListener("click", handleModePick);

    refs.edaSkillHistogram.addEventListener("click", (e) => {
      const col = e.target.closest("[data-bucket-pick]");
      if (!col) return;
      const bucket = col.dataset.bucketPick;
      state.edaSkillRange = state.edaSkillRange === bucket ? "ALL" : bucket;
      refs.edaSkillRangeFilter.value = state.edaSkillRange;
      render(ctx);
    });
  }

  function render(ctx) {
    if (!refs.edaShowingBadge) return;
    const { state, TRACKS, formatIntID, formatPctID } = ctx;
    const track = TRACKS[state.track];
    const eda = EDA_DATA[state.track];
    const showingCount = computeEdaShowingCount(state, TRACKS);

    refs.edaTableSearch.value = state.edaTableSearch;
    refs.edaShowingBadge.textContent = `Menampilkan ${formatIntID(showingCount)} Lowongan`;

    refs.edaTitlesSubtitle.textContent = eda.titlesSubtitle;
    const titles = eda.topTitles.filter(
      (t) => state.segment === "ALL" || state.segment === "NICHE" || t.seg === state.segment
    );
    const maxTitleCount = titles.length ? titles[0].count : 1;
    refs.edaTopTitles.innerHTML = titles
      .map((t) => {
        const w = Math.max(12, Math.round((t.count / maxTitleCount) * 100));
        return `
          <div class="eda-bar-row">
            <div class="eda-bar-label" title="${t.title}">${t.title}</div>
            <div class="bar-track">
              <div class="bar-fill" style="width: ${w}%; background: ${t.color};"></div>
            </div>
            <div class="eda-bar-metric">${t.count} <span>job</span></div>
          </div>
        `;
      })
      .join("");

    refs.edaSkillsSubtitle.textContent = `Proporsi kemunculan skill kanonik pada N = ${formatIntID(track.validTx)} transaksi lowongan IT`;
    const maxSkillPct = eda.topSkills[0].pct;
    const q = state.searchQuery.trim().toLowerCase();
    refs.edaTopSkills.innerHTML = eda.topSkills
      .map((s) => {
        const w = Math.max(18, Math.round((s.pct / maxSkillPct) * 95));
        const selected = q && s.name.toLowerCase().includes(q) ? "is-selected" : "";
        return `
          <div class="eda-bar-row is-clickable ${selected}" data-skill-pick="${s.name}" title="Klik untuk mencari aturan dengan ${s.name}">
            <div class="eda-bar-label">${s.name}</div>
            <div class="bar-track">
              <div class="bar-fill" style="width: ${w}%; background: ${s.color};"></div>
            </div>
            <div class="eda-bar-metric">${s.pct.toFixed(1).replace(".", ",")}% <span>(${formatIntID(s.count)})</span></div>
          </div>
        `;
      })
      .join("");

    const maxRegionCount = eda.regions[0].count;
    refs.edaRegions.innerHTML = eda.regions
      .map((r) => {
        const w = Math.max(3, Math.round((r.count / maxRegionCount) * 92));
        const selected = state.edaRegion === r.name ? "is-selected" : "";
        return `
          <div class="eda-bar-row is-clickable ${selected}" data-region-pick="${r.name}" title="Klik untuk filter wilayah ${r.name}">
            <div class="eda-bar-label">${r.name}</div>
            <div class="bar-track">
              <div class="bar-fill" style="width: ${w}%; background: ${r.color};"></div>
            </div>
            <div class="eda-bar-metric">${formatIntID(r.count)} <span>(${formatPctID(r.pct)})</span></div>
          </div>
        `;
      })
      .join("");

    const onsitePct = Math.round(eda.workModes[0].pct);
    refs.edaModeSubtitle.textContent = `Dominasi kerja Onsite (${onsitePct}%) dan distribusi kepadatan skill per lowongan`;
    refs.edaWorkModeLabel.textContent = `PROPORSI MODE KERJA (N = ${formatIntID(track.validTx)})`;
    refs.edaWorkModeBar.innerHTML = eda.workModes
      .map((m) => `<div class="stacked-seg" data-mode-pick="${m.mode}" style="width: ${m.pct}%; background: ${m.color};" title="${m.mode}: ${formatIntID(m.count)} (${formatPctID(m.pct)})"></div>`)
      .join("");
    refs.edaWorkModeLegend.innerHTML = eda.workModes
      .map((m) => `
        <span class="mode-legend-item" data-mode-pick="${m.mode}">
          <span class="mode-legend-dot" style="background: ${m.color};"></span>
          <span>${m.mode}: <strong>${formatIntID(m.count)}</strong> (${formatPctID(m.pct)})</span>
        </span>
      `)
      .join("");

    refs.edaHistogramStats.textContent = eda.histogramStats;
    const maxHist = Math.max(...eda.histogram.map((h) => h.count));
    refs.edaSkillHistogram.innerHTML = eda.histogram
      .map((h) => {
        const barHeightPx = Math.max(18, Math.round((h.count / maxHist) * 90));
        const selected = state.edaSkillRange === h.bucket ? "is-selected" : "";
        return `
          <div class="hist-col ${selected}" data-bucket-pick="${h.bucket}" title="Klik untuk filter rentang ${h.label}">
            <span class="hist-count">${formatIntID(h.count)}</span>
            <div class="hist-bar" style="height: ${barHeightPx}px; background: ${h.color};"></div>
            <span class="hist-label">${h.label}</span>
          </div>
        `;
      })
      .join("");

    refs.edaDatasetTitle.textContent = `Pratinjau Transaksi Lowongan Bersih & Hasil Ekstraksi Skill (${eda.datasetFile})`;
    const rows = getFilteredPreviewRows(state);
    if (rows.length === 0) {
      refs.edaPreviewBody.innerHTML = `
        <tr>
          <td colspan="7" style="text-align:center; padding: 22px; color: #64748B;">
            Tidak ada baris pratinjau yang cocok dengan kombinasi filter Wilayah / Mode Kerja / Rentang Skill / kata kunci saat ini.
          </td>
        </tr>
      `;
      return;
    }

    refs.edaPreviewBody.innerHTML = rows
      .map((row) => `
        <tr>
          <td>${row.portal}</td>
          <td class="eda-job-title">${row.title}</td>
          <td>${row.company}</td>
          <td>${row.rumpun}</td>
          <td>${row.mode}</td>
          <td class="eda-skill-num">${row.skillCount}</td>
          <td class="eda-skill-extract">${row.skills}</td>
        </tr>
      `)
      .join("");
  }

  window.DashboardTabs.eda = { mount, render };
})();
