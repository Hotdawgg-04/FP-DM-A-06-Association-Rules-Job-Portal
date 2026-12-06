(() => {
  "use strict";

  window.DashboardTabs = window.DashboardTabs || {};

  const TARGET_DOMAINS = [
    { id: "DS", label: "Data Science & Analytics (N = 313)", n: 313 },
    { id: "SE", label: "Software Engineering (N = 1.441)", n: 1441 },
    { id: "Infra/Sup", label: "Cloud, DevOps & Infra (N = 761)", n: 761 },
    { id: "Cyber", label: "Cybersecurity & InfoSec (N = 235)", n: 235 },
    { id: "PM/BA/UX", label: "IT PM / BA / UI/UX (N = 422)", n: 422 },
    { id: "ALL", label: "Semua Rumpun All-IT (N = 3.172)", n: 3172 }
  ];

  const SUGGESTED_SKILLS = [
    "Python", "SQL", "React", "JavaScript", "TypeScript", "Docker", "CI/CD",
    "Cisco / CCNA", "Firewall", "Git", "REST API", "Node.js", "PostgreSQL",
    "AWS", "Kubernetes", "Linux", "Golang", "Java", "Figma", "SIEM / SOC",
    "Machine Learning", "PyTorch", "TensorFlow", "Next.js", "Terraform"
  ];

  const RECOMMENDATION_RULES = [
    // Data Science ({Python, SQL})
    {
      triggers: ["Python", "SQL"],
      domain: "DS",
      target: "ETL / ELT Pipeline",
      tag: "Databases & Big Data",
      tagTone: "badge-teal",
      rankColor: "#10B981",
      accentColor: "#059669",
      conf: 60.5,
      lift: 1.44,
      supportPct: 28.4,
      supportJobs: 89,
      desc: "Lebih dari 60% lowongan Data yang mensyaratkan Python + SQL juga mewajibkan penguasaan alur ekstraksi & transformasi data (ETL/ELT)."
    },
    {
      triggers: ["Python", "SQL"],
      domain: "DS",
      target: "Statistics & Experimentation",
      tag: "Data Science & AI",
      tagTone: "badge-amber",
      rankColor: "#8B5CF6",
      accentColor: "#7C3AED",
      conf: 38.1,
      lift: 1.23,
      supportPct: 17.9,
      supportJobs: 56,
      desc: "Fondasi wajib untuk peran Data Scientist & Analytics dalam uji hipotesis, regresi, dan evaluasi model prediktif."
    },
    {
      triggers: ["Python", "SQL"],
      domain: "DS",
      target: "Power BI (Visualisasi Bisnis)",
      tag: "Data Science & AI",
      tagTone: "badge-blue",
      rankColor: "#2563EB",
      accentColor: "#2563EB",
      conf: 32.7,
      lift: 1.38,
      supportPct: 15.3,
      supportJobs: 48,
      desc: "Keahlian pelengkap populer untuk menyajikan hasil olahan SQL & Python ke pemangku kepentingan bisnis (berpasangan kuat dengan Tableau)."
    },
    {
      triggers: ["Python", "SQL"],
      domain: "DS",
      target: "Apache Spark (Big Data)",
      tag: "High-Lift 1,70x",
      tagTone: "badge-teal",
      rankColor: "#059669",
      accentColor: "#0D9488",
      conf: 29.9,
      lift: 1.70,
      supportPct: 14.1,
      supportJobs: 44,
      desc: "Lonjakan Lift tertinggi bagi kandidat yang ingin naik kelas menuju peran Data Engineer skala enterprise bersama GCP & Data Warehouse."
    },
    {
      triggers: ["Python", "Machine Learning"],
      domain: "DS",
      target: "PyTorch / TensorFlow",
      tag: "Deep Learning Stack",
      tagTone: "badge-purple",
      rankColor: "#8B5CF6",
      accentColor: "#7C3AED",
      conf: 54.2,
      lift: 3.88,
      supportPct: 12.8,
      supportJobs: 40,
      desc: "Kombinasi framework deep learning paling dicari untuk posisi ML Engineer dan AI Agent Developer."
    },

    // Web Frontend ({React, JavaScript})
    {
      triggers: ["React", "JavaScript"],
      domain: "SE",
      target: "TypeScript",
      tag: "Core Frontend",
      tagTone: "badge-blue",
      rankColor: "#2563EB",
      accentColor: "#2563EB",
      conf: 74.6,
      lift: 7.15,
      supportPct: 16.8,
      supportJobs: 242,
      desc: "Standar industri aplikasi React modern di Indonesia untuk menjamin type-safety dan skalabilitas kode tim frontend."
    },
    {
      triggers: ["React", "JavaScript"],
      domain: "SE",
      target: "Next.js",
      tag: "High-Lift 8,03x",
      tagTone: "badge-purple",
      rankColor: "#8B5CF6",
      accentColor: "#7C3AED",
      conf: 52.4,
      lift: 8.03,
      supportPct: 11.4,
      supportJobs: 164,
      desc: "Framework fullstack React paling dominan untuk kebutuhan SSR, SEO, dan arsitektur web produksi."
    },
    {
      triggers: ["React", "JavaScript", "TypeScript"],
      domain: "SE",
      target: "REST API & GraphQL",
      tag: "Integrasi Backend",
      tagTone: "badge-teal",
      rankColor: "#0D9488",
      accentColor: "#0D9488",
      conf: 63.8,
      lift: 2.25,
      supportPct: 19.2,
      supportJobs: 277,
      desc: "Keterampilan integrasi endpoint API dan state management asinkron yang selalu menyertai lowongan Frontend/Fullstack."
    },
    {
      triggers: ["React", "JavaScript", "Git"],
      domain: "SE",
      target: "Git & CI/CD Workflow",
      tag: "Engineering Core",
      tagTone: "badge-green",
      rankColor: "#10B981",
      accentColor: "#059669",
      conf: 81.2,
      lift: 1.94,
      supportPct: 24.1,
      supportJobs: 347,
      desc: "Alur version control dan deployment otomatis yang wajib dikuasai oleh developer frontend kolaboratif."
    },

    // Cloud & DevOps ({Docker, CI/CD})
    {
      triggers: ["Docker", "CI/CD"],
      domain: "Infra/Sup",
      target: "Kubernetes (K8s)",
      tag: "High-Lift 9,80x",
      tagTone: "badge-teal",
      rankColor: "#0D9488",
      accentColor: "#0D9488",
      conf: 76.4,
      lift: 9.80,
      supportPct: 15.8,
      supportJobs: 120,
      desc: "Orkestrasi kontainer menjadi pasangan alami Docker + CI/CD pada lowongan DevOps Engineer dan SRE."
    },
    {
      triggers: ["Docker", "CI/CD"],
      domain: "Infra/Sup",
      target: "Terraform + Ansible (IaC)",
      tag: "High-Lift 12,3x",
      tagTone: "badge-purple",
      rankColor: "#8B5CF6",
      accentColor: "#7C3AED",
      conf: 48.2,
      lift: 12.30,
      supportPct: 9.6,
      supportJobs: 73,
      desc: "Infrastructure as Code (IaC) memberikan lonjakan Lift sangat tinggi untuk otomasi provisioning cloud."
    },
    {
      triggers: ["Docker", "CI/CD"],
      domain: "Infra/Sup",
      target: "AWS / GCP Cloud",
      tag: "Cloud Platform",
      tagTone: "badge-blue",
      rankColor: "#2563EB",
      accentColor: "#2563EB",
      conf: 71.9,
      lift: 2.68,
      supportPct: 18.4,
      supportJobs: 140,
      desc: "Lebih dari 70% posisi DevOps modern mensyaratkan pengalaman langsung pada penyedia cloud publik utama."
    },
    {
      triggers: ["Docker", "CI/CD", "Linux"],
      domain: "Infra/Sup",
      target: "Linux Server & Monitoring",
      tag: "Infra Foundation",
      tagTone: "badge-amber",
      rankColor: "#F59E0B",
      accentColor: "#D97706",
      conf: 66.0,
      lift: 2.74,
      supportPct: 17.1,
      supportJobs: 130,
      desc: "Administrasi sistem Linux, Prometheus/Grafana, dan shell scripting sebagai dasar observabilitas sistem."
    },

    // Network & Infra ({Cisco / CCNA, Firewall})
    {
      triggers: ["Cisco / CCNA", "Firewall"],
      domain: "Infra/Sup",
      target: "MikroTik (MTCNA)",
      tag: "High-Lift 14,2x",
      tagTone: "badge-teal",
      rankColor: "#0D9488",
      accentColor: "#0D9488",
      conf: 68.4,
      lift: 14.20,
      supportPct: 11.2,
      supportJobs: 85,
      desc: "Sangat populer pada perusahaan ISP, perbankan, dan korporasi Indonesia bersama perangkat Cisco."
    },
    {
      triggers: ["Cisco / CCNA", "Firewall"],
      domain: "Infra/Sup",
      target: "Routing & Switching (VLAN/VPN)",
      tag: "Core Network",
      tagTone: "badge-blue",
      rankColor: "#2563EB",
      accentColor: "#2563EB",
      conf: 74.1,
      lift: 5.40,
      supportPct: 13.8,
      supportJobs: 105,
      desc: "Konfigurasi VLAN, BGP/OSPF, dan site-to-site VPN merupakan kompetensi inti Network Engineer."
    },
    {
      triggers: ["Cisco / CCNA", "Firewall"],
      domain: "Infra/Sup",
      target: "Linux Server & VMware",
      tag: "Infra Hybrid",
      tagTone: "badge-green",
      rankColor: "#10B981",
      accentColor: "#059669",
      conf: 56.2,
      lift: 3.15,
      supportPct: 10.4,
      supportJobs: 79,
      desc: "Virtualisasi server dan manajemen OS Linux melengkapi kebutuhan infrastruktur data center on-premise."
    },
    {
      triggers: ["Cisco / CCNA", "Firewall", "SIEM / SOC"],
      domain: "Cyber",
      target: "SIEM / Network Security",
      tag: "Cross-Domain Cyber",
      tagTone: "badge-purple",
      rankColor: "#8B5CF6",
      accentColor: "#7C3AED",
      conf: 49.5,
      lift: 3.65,
      supportPct: 8.9,
      supportJobs: 68,
      desc: "Membuka jalur karier lintas domain menuju Security Operations Center (SOC) dan Network Security Analyst."
    },

    // Cybersecurity & PM fallback
    {
      triggers: ["SIEM / SOC", "Linux"],
      domain: "Cyber",
      target: "Incident Response & Threat Hunting",
      tag: "Cybersecurity",
      tagTone: "badge-rose",
      rankColor: "#F43F5E",
      accentColor: "#E11D48",
      conf: 64.5,
      lift: 4.12,
      supportPct: 14.5,
      supportJobs: 34,
      desc: "Investigasi insiden keamanan, analisis log SIEM, dan mitigasi ancaman secara real-time."
    },
    {
      triggers: ["Figma", "Git"],
      domain: "PM/BA/UX",
      target: "Agile / Scrum & Design System",
      tag: "Product & UX",
      tagTone: "badge-amber",
      rankColor: "#F59E0B",
      accentColor: "#D97706",
      conf: 62.0,
      lift: 2.15,
      supportPct: 12.8,
      supportJobs: 54,
      desc: "Kolaborasi sprint Agile bersama engineer dan pengelolaan komponen Design System yang konsisten."
    }
  ];

  const PRESETS = [
    {
      id: "frontend",
      title: "Profil Web Frontend",
      domain: "SE",
      skills: ["React", "JavaScript"],
      inputLabel: "Input: {React, JavaScript}",
      outputSummary: "=> TypeScript (Lift 7,15x) • Next.js (Lift 8,03x) • REST API",
      btnTone: "preset-btn-blue"
    },
    {
      id: "devops",
      title: "Profil Cloud & DevOps",
      domain: "Infra/Sup",
      skills: ["Docker", "CI/CD"],
      inputLabel: "Input: {Docker, CI/CD}",
      outputSummary: "=> Kubernetes (Lift 9,80x) • Terraform + Ansible (Lift 12,3x) • AWS",
      btnTone: "preset-btn-teal"
    },
    {
      id: "network",
      title: "Profil Network & Infra",
      domain: "Infra/Sup",
      skills: ["Cisco / CCNA", "Firewall"],
      inputLabel: "Input: {Cisco / CCNA, Firewall}",
      outputSummary: "=> MikroTik (Lift 14,2x) • Routing & Switching • Linux Server",
      btnTone: "preset-btn-green"
    }
  ];

  const TEMPLATE = `
    <h2 id="tab-simulation-heading" class="sr-only">Rekomendasi Skill (Simulasi)</h2>

    <!-- Row 1: Association Rule Recommender Engine -->
    <article class="card">
      <header class="card-header">
        <h3 class="card-title">Simulasi Rekomendasi Keahlian Karier IT (Association Rule Recommender Engine)</h3>
        <p class="card-subtitle">Pilih rumpun profesi tujuan &amp; skill yang sudah Anda miliki — sistem mencocokkan aturan (Skill Dimiliki) =&gt; (Next Skill Terbaik)</p>
      </header>

      <div class="sim-engine-bar">
        <div class="sim-field-domain">
          <label for="simDomainSelect" class="sim-field-label">1. TARGET RUMPUN PROFESI IT</label>
          <select id="simDomainSelect" class="sim-domain-select"></select>
        </div>

        <div class="sim-field-skills">
          <label for="simSkillInput" class="sim-field-label">2. SKILL YANG SUDAH ANDA KUASAI (ANTECEDENTS X)</label>
          <div class="sim-tag-box" id="simTagBox">
            <div class="sim-tags-list" id="simTagsList"></div>
            <input type="text" id="simSkillInput" class="sim-tag-input" list="simSkillDatalist" placeholder="+ Tambah keahlian lain..." autocomplete="off" />
            <datalist id="simSkillDatalist"></datalist>
          </div>
        </div>

        <div class="sim-field-action">
          <button type="button" class="sim-analyze-btn" id="simAnalyzeBtn">
            <span aria-hidden="true">✦</span>
            <span>Analisis Rekomendasi</span>
          </button>
        </div>
      </div>

      <div class="sim-results-bar">
        <div class="sim-results-summary" id="simResultsSummary">
          Hasil Pencocokan Aturan {Python, SQL} =&gt; {Skill Y} &bull; Menampilkan Top 4 Rekomendasi Utama (Lift &gt; 1)
        </div>
        <div class="sim-sort-pills">
          <button type="button" class="sim-sort-pill is-active" data-sim-sort="conf">Urutkan: Confidence</button>
          <button type="button" class="sim-sort-pill" data-sim-sort="lift">Urutkan: Lift</button>
        </div>
      </div>

      <div class="sim-cards-grid" id="simCardsGrid"></div>
    </article>

    <!-- Row 2: Quick Presets -->
    <article class="card">
      <header class="card-header">
        <h3 class="card-title">Preset Simulasi Cepat Lintas Rumpun (1-Klik Contoh Profil Kandidat)</h3>
        <p class="card-subtitle">Memudahkan pengujian instan berbagai kombinasi skill untuk rumpun Software Engineering, Cloud DevOps, dan Infrastruktur</p>
      </header>
      <div class="sim-presets-grid" id="simPresetsGrid"></div>
    </article>

    <!-- Row 3: Strategic Implications (CRISP-DM Deployment) -->
    <article class="card">
      <header class="card-header">
        <h3 class="card-title">Ringkasan Implikasi Strategis (Tahap 6 CRISP-DM — Deployment Insights)</h3>
        <p class="card-subtitle">Rekomendasi berbasis bukti bagi penyusunan kurikulum kampus, pencari kerja IT, dan rekruter industri</p>
      </header>
      <div class="net-insights-grid">
        <article class="insight-card insight-blue">
          <h4 class="insight-title">1. Kurikulum Inti Perguruan Tinggi</h4>
          <p class="insight-text">Wajibkan penguasaan skill fondasi ber-Support tertinggi lintas rumpun: Git (20,8%), SQL (19,6%), Python/JS (19,7%), REST API (17,2%), serta praktik CI/CD sejak proyek mata kuliah menengah.</p>
        </article>

        <article class="insight-card insight-purple">
          <h4 class="insight-title">2. Modul Peminatan Paket Spesialis (Niche)</h4>
          <p class="insight-text">Hindari mengajarkan tool secara terisolasi. Industri merekrut dalam bundel ekosistem: PyTorch + TensorFlow (Lift 59,4x), C# + .NET (Lift 15,3x), serta Terraform + Ansible (Lift 12,3x).</p>
        </article>

        <article class="insight-card insight-teal">
          <h4 class="insight-title">3. Daya Saing Lintas Domain (T-Shaped)</h4>
          <p class="insight-text">Sebanyak 541 dari 1.178 Strong Rules (45,9%) bersifat lintas domain. Talenta yang menggabungkan pemrograman inti dengan Cloud/Database (mis. Python + SQL + AWS/Docker) paling diminati pasar.</p>
        </article>
      </div>
    </article>
  `;

  let refs = {};
  let simTargetDomain = "DS";
  let simSortBy = "conf";

  function addSkillTag(ctx, rawSkill) {
    const clean = rawSkill.trim();
    if (!clean) return;
    const match = SUGGESTED_SKILLS.find((s) => s.toLowerCase() === clean.toLowerCase());
    const finalSkill = match || clean;
    if (!ctx.state.simSelectedSkills.some((s) => s.toLowerCase() === finalSkill.toLowerCase())) {
      ctx.state.simSelectedSkills.push(finalSkill);
    }
    refs.simSkillInput.value = "";
    render(ctx);
  }

  function getMatchedRecommendations(state) {
    const selected = state.simSelectedSkills;
    const selectedLower = new Set(selected.map((s) => s.toLowerCase()));

    // Score each candidate rule by overlap with user's selected skills and target domain
    const scored = RECOMMENDATION_RULES
      .filter((r) => !selectedLower.has(r.target.toLowerCase()))
      .map((r) => {
        const triggerHits = r.triggers.filter((t) => selectedLower.has(t.toLowerCase())).length;
        const domainMatch = simTargetDomain === "ALL" || r.domain === simTargetDomain ? 1 : 0;
        const partialHits = r.triggers.some((t) =>
          selected.some((sel) => t.toLowerCase().includes(sel.toLowerCase()) || sel.toLowerCase().includes(t.toLowerCase()))
        )
          ? 0.5
          : 0;
        return {
          ...r,
          matchScore: triggerHits * 10 + partialHits * 4 + domainMatch * 3
        };
      })
      .filter((r) => r.matchScore >= 3 || (selected.length === 0 && (simTargetDomain === "ALL" || r.domain === simTargetDomain)));

    // Sort by primary match relevance, then chosen metric (conf or lift)
    scored.sort((a, b) => {
      const tierA = a.matchScore >= 10 ? 1 : 0;
      const tierB = b.matchScore >= 10 ? 1 : 0;
      if (tierB !== tierA) return tierB - tierA;
      if (b.matchScore !== a.matchScore && Math.abs(b.matchScore - a.matchScore) >= 6) {
        return b.matchScore - a.matchScore;
      }
      return simSortBy === "lift" ? b.lift - a.lift : b.conf - a.conf;
    });

    // Deduplicate by target
    const unique = [];
    const seen = new Set();
    for (const item of scored) {
      if (!seen.has(item.target)) {
        seen.add(item.target);
        unique.push(item);
      }
      if (unique.length >= 4) break;
    }

    return unique;
  }

  function mount(container, ctx) {
    container.innerHTML = TEMPLATE;
    refs = {
      simDomainSelect: container.querySelector("#simDomainSelect"),
      simTagsList: container.querySelector("#simTagsList"),
      simSkillInput: container.querySelector("#simSkillInput"),
      simSkillDatalist: container.querySelector("#simSkillDatalist"),
      simAnalyzeBtn: container.querySelector("#simAnalyzeBtn"),
      simResultsSummary: container.querySelector("#simResultsSummary"),
      simSortPills: container.querySelectorAll("[data-sim-sort]"),
      simCardsGrid: container.querySelector("#simCardsGrid"),
      simPresetsGrid: container.querySelector("#simPresetsGrid")
    };

    refs.simDomainSelect.innerHTML = TARGET_DOMAINS
      .map((d) => `<option value="${d.id}">${d.label}</option>`)
      .join("");
    refs.simDomainSelect.value = simTargetDomain;

    refs.simSkillDatalist.innerHTML = SUGGESTED_SKILLS
      .map((s) => `<option value="${s}"></option>`)
      .join("");

    refs.simDomainSelect.addEventListener("change", (e) => {
      simTargetDomain = e.target.value;
      render(ctx);
    });

    refs.simTagsList.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-remove-skill]");
      if (!btn) return;
      const skill = btn.dataset.removeSkill;
      ctx.state.simSelectedSkills = ctx.state.simSelectedSkills.filter((s) => s !== skill);
      render(ctx);
    });

    refs.simSkillInput.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === ",") {
        e.preventDefault();
        addSkillTag(ctx, refs.simSkillInput.value.replace(/,$/, ""));
      }
    });

    refs.simSkillInput.addEventListener("change", () => {
      if (SUGGESTED_SKILLS.some((s) => s.toLowerCase() === refs.simSkillInput.value.trim().toLowerCase())) {
        addSkillTag(ctx, refs.simSkillInput.value);
      }
    });

    refs.simAnalyzeBtn.addEventListener("click", () => {
      if (refs.simSkillInput.value.trim()) {
        addSkillTag(ctx, refs.simSkillInput.value);
      } else {
        render(ctx);
      }
      ctx.showToast(`Rekomendasi diperbarui untuk {${ctx.state.simSelectedSkills.join(", ") || "Semua Skill"}}.`);
    });

    refs.simSortPills.forEach((pill) => {
      pill.addEventListener("click", () => {
        simSortBy = pill.dataset.simSort;
        render(ctx);
      });
    });

    refs.simPresetsGrid.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-preset-id]");
      if (!btn) return;
      const preset = PRESETS.find((p) => p.id === btn.dataset.presetId);
      if (!preset) return;
      simTargetDomain = preset.domain;
      refs.simDomainSelect.value = preset.domain;
      ctx.state.simSelectedSkills = [...preset.skills];
      render(ctx);
      ctx.showToast(`Preset "${preset.title}" diterapkan.`);
    });
  }

  function render(ctx) {
    if (!refs.simCardsGrid) return;
    const { state } = ctx;

    refs.simTagsList.innerHTML = state.simSelectedSkills
      .map((skill, idx) => {
        const tone = idx % 2 === 0 ? "tag-blue" : "tag-teal";
        return `
          <span class="sim-skill-tag ${tone}">
            <span>${skill}</span>
            <button type="button" class="sim-tag-remove" data-remove-skill="${skill}" aria-label="Hapus ${skill}">&times;</button>
          </span>
        `;
      })
      .join("");

    refs.simSortPills.forEach((pill) => {
      pill.classList.toggle("is-active", pill.dataset.simSort === simSortBy);
    });

    const selectedLabel = state.simSelectedSkills.length ? state.simSelectedSkills.join(", ") : "Belum ada skill";
    const recs = getMatchedRecommendations(state);

    refs.simResultsSummary.textContent =
      `Hasil Pencocokan Aturan {${selectedLabel}} => {Skill Y} • Menampilkan Top ${recs.length} Rekomendasi Utama (Lift > 1)`;

    if (recs.length === 0) {
      refs.simCardsGrid.innerHTML = `
        <div class="sim-empty">
          Pilih minimal 1 skill (mis. <strong>Python</strong>, <strong>SQL</strong>, <strong>React</strong>, atau <strong>Docker</strong>) atau klik salah satu preset di bawah untuk melihat rekomendasi.
        </div>
      `;
    } else {
      refs.simCardsGrid.innerHTML = recs
        .map((rec, idx) => `
          <article class="sim-rec-box">
            <div class="sim-rec-head">
              <div class="sim-rec-title-wrap">
                <span class="sim-rank-badge" style="background: ${rec.rankColor};">#${idx + 1}</span>
                <h4 class="sim-rec-name">${rec.target}</h4>
              </div>
              <span class="kpi-badge ${rec.tagTone}">${rec.tag}</span>
            </div>

            <div class="sim-rec-metrics">
              <span class="sim-metric-conf" style="color: ${rec.accentColor};">Confidence: ${rec.conf.toFixed(1).replace(".", ",")}%</span>
              <span class="sim-metric-lift">Lift: ${rec.lift.toFixed(2).replace(".", ",")}x</span>
              <span class="sim-metric-sup">Support: ${rec.supportPct.toFixed(1).replace(".", ",")}% (${rec.supportJobs} job)</span>
            </div>

            <div class="bar-track sim-progress-track">
              <div class="bar-fill" style="width: ${Math.min(100, rec.conf)}%; background: ${rec.rankColor};"></div>
            </div>

            <p class="sim-rec-desc">${rec.desc}</p>
          </article>
        `)
        .join("");
    }

    refs.simPresetsGrid.innerHTML = PRESETS
      .map((p) => `
        <div class="preset-card">
          <div class="preset-top">
            <div class="preset-title">${p.title}</div>
            <button type="button" class="preset-btn ${p.btnTone}" data-preset-id="${p.id}">Coba Preset -&gt;</button>
          </div>
          <div class="preset-input">${p.inputLabel}</div>
          <div class="preset-output">${p.outputSummary}</div>
        </div>
      `)
      .join("");
  }

  window.DashboardTabs.simulation = { mount, render };
})();
