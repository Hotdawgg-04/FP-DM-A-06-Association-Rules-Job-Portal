(() => {
  "use strict";

  window.DashboardTabs = window.DashboardTabs || {};

  const SENSITIVITY_DATA = {
    B: {
      subtitle: "Perbandingan jumlah Frequent Itemsets & Strong Rules pada Segmen ALL (N=3.172)",
      optimalNote: "min_support = 0.02 (≥64 job) menjaga keseimbangan 997 itemsets tanpa ledakan kombinatorial.",
      points: [
        { sup: 0.10, label: "0.10", itemsets: 21, rules: 4 },
        { sup: 0.08, label: "0.08", itemsets: 40, rules: 14 },
        { sup: 0.05, label: "0.05", itemsets: 122, rules: 89 },
        { sup: 0.03, label: "0.03", itemsets: 421, rules: 420 },
        { sup: 0.02, label: "0.02 ★", itemsets: 997, rules: 1178, optimal: true },
        { sup: 0.015, label: "0.015", itemsets: 1707, rules: 1892 },
        { sup: 0.01, label: "0.01", itemsets: 3411, rules: 3737 }
      ]
    },
    A: {
      subtitle: "Perbandingan jumlah Frequent Itemsets & Strong Rules pada Jalur A (N=1.686)",
      optimalNote: "min_support = 0.03 (≥51 job) menghasilkan 1.238 itemsets & 1.602 Strong Rules pada fokus SE & DS.",
      points: [
        { sup: 0.10, label: "0.10", itemsets: 38, rules: 16 },
        { sup: 0.08, label: "0.08", itemsets: 84, rules: 52 },
        { sup: 0.05, label: "0.05", itemsets: 342, rules: 398 },
        { sup: 0.03, label: "0.03 ★", itemsets: 1238, rules: 1602, optimal: true },
        { sup: 0.02, label: "0.02", itemsets: 2140, rules: 2810 },
        { sup: 0.015, label: "0.015", itemsets: 3190, rules: 4120 },
        { sup: 0.01, label: "0.01", itemsets: 5620, rules: 7140 }
      ]
    }
  };

  const SCATTER_HIGHLIGHTS = [
    { sup: 0.014, conf: 91.8, lift: 59.4, label: "PyTorch <-> TensorFlow (Conf 91,8%, Lift 59,4x)", tier: "high", dx: 10, dy: -4, anchor: "start" },
    { sup: 0.101, conf: 82.3, lift: 4.17, label: "React -> JS (Sup 10,1%, Conf 82,3%)", tier: "core", dx: -6, dy: -10, anchor: "end" },
    { sup: 0.029, conf: 69.5, lift: 15.3, label: "C# -> .NET (Conf 69,5%, Lift 15,3x)", tier: "high", dx: 8, dy: -6, anchor: "start" },
    { sup: 0.028, conf: 60.0, lift: 8.83, label: "Next.js -> TypeScript (Lift 8,0x)", tier: "high", dx: -6, dy: -8, anchor: "end" },
    { sup: 0.097, conf: 68.2, lift: 4.54, label: "MySQL -> PostgreSQL (Conf 68,2%, Lift 4,5x)", tier: "core", dx: -8, dy: -6, anchor: "end" },
    { sup: 0.022, conf: 52.0, lift: 5.1, label: "AWS -> GCP (Lift 5,1x)", tier: "high", dx: 8, dy: 4, anchor: "start" },
    { sup: 0.088, conf: 58.4, lift: 1.94, label: "REST API -> Git (Conf 58,4%)", tier: "core", dx: -8, dy: 12, anchor: "end" },
    { sup: 0.096, conf: 30.8, lift: 0.92, label: "Python <-> JS (Conf 29%, Weak/Trap)", tier: "weak", dx: -6, dy: -9, anchor: "end" }
  ];

  const SCATTER_BACKGROUND = [
    { sup: 0.016, conf: 86, tier: "high" }, { sup: 0.018, conf: 78, tier: "high" }, { sup: 0.021, conf: 74, tier: "high" },
    { sup: 0.024, conf: 66, tier: "high" }, { sup: 0.025, conf: 62, tier: "high" }, { sup: 0.031, conf: 71, tier: "high" },
    { sup: 0.033, conf: 57, tier: "high" }, { sup: 0.038, conf: 63, tier: "high" }, { sup: 0.041, conf: 54, tier: "high" },
    { sup: 0.045, conf: 72, tier: "high" }, { sup: 0.052, conf: 61, tier: "high" }, { sup: 0.058, conf: 55, tier: "high" },
    { sup: 0.064, conf: 67, tier: "core" }, { sup: 0.071, conf: 59, tier: "core" }, { sup: 0.079, conf: 64, tier: "core" },
    { sup: 0.084, conf: 75, tier: "core" }, { sup: 0.092, conf: 61, tier: "core" }, { sup: 0.019, conf: 42, tier: "weak" },
    { sup: 0.027, conf: 38, tier: "weak" }, { sup: 0.035, conf: 45, tier: "weak" }, { sup: 0.044, conf: 34, tier: "weak" },
    { sup: 0.056, conf: 41, tier: "weak" }, { sup: 0.068, conf: 36, tier: "weak" }, { sup: 0.084, conf: 28, tier: "weak" }
  ];

  const HEATMAP_SKILLS = ["React", "JS", "Git", "REST API", "Postgres", "MySQL"];
  const HEATMAP_MATRIX = [
    [null, 82, 56, 49, 34, 28],
    [51, null, 51, 44, 36, 33],
    [33, 48, null, 48, 40, 31],
    [35, 50, 58, null, 43, 36],
    [28, 47, 55, 50, null, 64],
    [24, 46, 46, 44, 68, null]
  ];

  const MODELING_RULES = [
    {
      antecedents: "React",
      consequents: "JavaScript",
      domainPair: "Frontend -> Programming",
      segment: "SE",
      support: 0.1009,
      n: 320,
      confidence: 0.8226,
      lift: 4.17,
      conviction: 4.53,
      category: "Core Cross-Domain",
      badgeClass: "badge-blue",
      crossDomain: true,
      tracks: ["A", "B"],
      isTrap: false
    },
    {
      antecedents: "MySQL",
      consequents: "PostgreSQL",
      domainPair: "Databases -> Databases",
      segment: "SE",
      support: 0.0968,
      n: 307,
      confidence: 0.6822,
      lift: 4.54,
      conviction: 2.67,
      category: "Core Intra-Domain",
      badgeClass: "badge-teal",
      crossDomain: false,
      tracks: ["A", "B"],
      isTrap: false
    },
    {
      antecedents: "C#",
      consequents: ".NET",
      domainPair: "Programming -> Backend & API",
      segment: "SE",
      support: 0.0287,
      n: 91,
      confidence: 0.6947,
      lift: 15.38,
      conviction: 3.13,
      category: "High-Lift Stack",
      badgeClass: "badge-green",
      crossDomain: true,
      tracks: ["A", "B"],
      isTrap: false
    },
    {
      antecedents: "Next.js",
      consequents: "TypeScript",
      domainPair: "Frontend -> Programming",
      segment: "SE",
      support: 0.0284,
      n: 90,
      confidence: 0.6000,
      lift: 8.83,
      conviction: 2.31,
      category: "Cross-Domain",
      badgeClass: "badge-blue",
      crossDomain: true,
      tracks: ["A", "B"],
      isTrap: false
    },
    {
      antecedents: "TensorFlow",
      consequents: "PyTorch",
      domainPair: "Data & AI -> Data & AI",
      segment: "DS",
      support: 0.0142,
      n: 45,
      confidence: 0.9184,
      lift: 59.45,
      conviction: 12.06,
      category: "Niche Specialized",
      badgeClass: "badge-amber",
      crossDomain: false,
      tracks: ["A", "B"],
      isTrap: false
    },
    {
      antecedents: "Python (SE_DS)",
      consequents: "JavaScript (SE_DS)",
      domainPair: "Programming -> Programming",
      segment: "ALL",
      support: 0.0961,
      n: 162,
      confidence: 0.3080,
      lift: 0.92,
      conviction: 0.96,
      category: "Lift < 1 (Filtered)",
      badgeClass: "badge-rose",
      crossDomain: false,
      tracks: ["A", "B"],
      isTrap: true
    },
    {
      antecedents: "Kubernetes",
      consequents: "Docker",
      domainPair: "Cloud/DevOps -> Cloud/DevOps",
      segment: "Infra/Sup",
      support: 0.0940,
      n: 298,
      confidence: 0.8600,
      lift: 3.42,
      conviction: 5.71,
      category: "Core Cross-Domain",
      badgeClass: "badge-blue",
      crossDomain: true,
      tracks: ["A", "B"],
      isTrap: false
    },
    {
      antecedents: "SIEM / SOC",
      consequents: "Network Security",
      domainPair: "Cybersecurity -> Cybersecurity",
      segment: "Cyber",
      support: 0.0360,
      n: 114,
      confidence: 0.8300,
      lift: 3.65,
      conviction: 4.82,
      category: "Core Intra-Domain",
      badgeClass: "badge-teal",
      crossDomain: false,
      tracks: ["B"],
      isTrap: false
    },
    {
      antecedents: "Machine Learning",
      consequents: "Python + SQL",
      domainPair: "Data & AI -> Data & AI",
      segment: "DS",
      support: 0.0680,
      n: 216,
      confidence: 0.8100,
      lift: 2.54,
      conviction: 3.68,
      category: "Core Intra-Domain",
      badgeClass: "badge-teal",
      crossDomain: false,
      tracks: ["A", "B"],
      isTrap: false
    },
    {
      antecedents: "Spring Boot",
      consequents: "Java + REST API",
      domainPair: "Backend & API -> Programming",
      segment: "SE",
      support: 0.0540,
      n: 171,
      confidence: 0.8700,
      lift: 2.94,
      conviction: 5.45,
      category: "High-Lift Stack",
      badgeClass: "badge-green",
      crossDomain: false,
      tracks: ["A", "B"],
      isTrap: false
    },
    {
      antecedents: "Figma",
      consequents: "Agile / Scrum",
      domainPair: "UI/UX -> Product & Mgmt",
      segment: "PM/BA/UX",
      support: 0.0340,
      n: 108,
      confidence: 0.6200,
      lift: 2.15,
      conviction: 2.19,
      category: "Cross-Domain",
      badgeClass: "badge-blue",
      crossDomain: true,
      tracks: ["B"],
      isTrap: false
    },
    {
      antecedents: "Golang",
      consequents: "PostgreSQL + Docker",
      domainPair: "Backend & API -> Infra/DB",
      segment: "SE",
      support: 0.0480,
      n: 152,
      confidence: 0.6400,
      lift: 2.38,
      conviction: 2.28,
      category: "Cross-Domain",
      badgeClass: "badge-blue",
      crossDomain: true,
      tracks: ["A", "B"],
      isTrap: false
    }
  ];

  const TEMPLATE = `
    <h2 id="tab-modeling-heading" class="sr-only">Modeling dan Evaluasi Apriori</h2>

    <!-- Row 1: 4 KPI Cards -->
    <div class="kpi-grid">
      <article class="kpi-card">
        <div class="kpi-head">
          <span class="kpi-label kpi-accent-blue">FREQUENT ITEMSETS</span>
          <span class="kpi-badge badge-blue" id="mKpi1Badge">L1:103 L2:418 L3:476</span>
        </div>
        <div class="kpi-value" id="mKpi1Value">997</div>
        <p class="kpi-caption" id="mKpi1Caption">Apriori ALL (min_sup=0.02, max_len=3)</p>
      </article>

      <article class="kpi-card">
        <div class="kpi-head">
          <span class="kpi-label kpi-accent-teal">ATURAN DIEKSPOR</span>
          <span class="kpi-badge badge-teal" id="mKpi2Badge">Conf &gt;= 20%</span>
        </div>
        <div class="kpi-value" id="mKpi2Value">2.886</div>
        <p class="kpi-caption" id="mKpi2Caption">Dari 3.692 kandidat aturan asosiasi</p>
      </article>

      <article class="kpi-card">
        <div class="kpi-head">
          <span class="kpi-label kpi-accent-sky">STRONG RULES (LIFT &gt; 1)</span>
          <span class="kpi-badge badge-green" id="mKpi3Badge">541 Cross-Domain</span>
        </div>
        <div class="kpi-value" id="mKpi3Value">1.178</div>
        <p class="kpi-caption" id="mKpi3Caption">Memenuhi Conf &gt;= 50% &amp; asosiasi positif</p>
      </article>

      <article class="kpi-card">
        <div class="kpi-head">
          <span class="kpi-label kpi-accent-purple">NICHE SPECIALIZED RULES</span>
          <span class="kpi-badge badge-purple" id="mKpi4Badge">Lift &gt;= 5,0x</span>
        </div>
        <div class="kpi-value" id="mKpi4Value">1.066</div>
        <p class="kpi-caption" id="mKpi4Caption">Paket skill spesialis (sup&gt;=1%, conf&gt;=60%)</p>
      </article>
    </div>

    <!-- Row 2: Sensitivity Chart + Scatter Plot -->
    <div class="split-grid">
      <article class="card">
        <header class="card-header">
          <h3 class="card-title">Sensitivitas Parameter min_support (0.10 -&gt; 0.01)</h3>
          <p class="card-subtitle" id="mSensitivitySubtitle">Perbandingan jumlah Frequent Itemsets &amp; Strong Rules pada Segmen ALL (N=3.172)</p>
        </header>

        <div class="optimal-callout">
          <span class="kpi-badge badge-blue">Titik Optimal</span>
          <span id="mOptimalNote">min_support = 0.02 (≥64 job) menjaga keseimbangan 997 itemsets tanpa ledakan kombinatorial.</span>
        </div>

        <div class="sensitivity-chart" id="mSensitivityChart"></div>

        <div class="chart-legend-row">
          <span class="legend-pill legend-slate">Bar Kiri: Frequent Itemsets</span>
          <span class="legend-pill legend-teal">Bar Kanan: Strong Rules (Conf&gt;=50%, Lift&gt;1)</span>
        </div>
      </article>

      <article class="card">
        <header class="card-header">
          <h3 class="card-title">Scatter Plot Evaluasi: Support vs Confidence (Warna = Lift)</h3>
          <p class="card-subtitle">Sebaran 2.886 aturan asosiasi; garis merah menandai ambang Strong Rule (Conf = 50%)</p>
        </header>

        <div class="scatter-wrap">
          <svg id="mScatterSvg" viewBox="0 0 540 245" class="scatter-svg" role="img" aria-label="Scatter plot Support vs Confidence"></svg>
        </div>

        <div class="chart-legend-row">
          <span class="legend-pill legend-teal">Ungu/Hijau: High Lift (4x–59x)</span>
          <span class="legend-pill legend-blue">Biru: Core Rules (Sup &gt;= 8%)</span>
          <span class="legend-pill legend-rose">Merah: Di Bawah Conf 50% / Lift &lt; 1</span>
        </div>
      </article>
    </div>

    <!-- Row 3: Heatmap 1->1 + Critical Evaluation Findings -->
    <div class="split-grid">
      <article class="card">
        <header class="card-header">
          <h3 class="card-title">Heatmap Asosiasi 1 -&gt; 1 (Confidence % pada Core Skills)</h3>
          <p class="card-subtitle">Membaca matriks: Baris (Antecedent X) =&gt; Kolom (Consequent Y)</p>
        </header>
        <div class="heatmap-wrap" id="mHeatmapWrap"></div>
      </article>

      <article class="card">
        <header class="card-header">
          <h3 class="card-title">Temuan Evaluasi Kritis: Asimetri Arah &amp; Jebakan Lift &lt; 1</h3>
          <p class="card-subtitle">Mengapa evaluasi aturan wajib menggabungkan Support, Confidence, dan Lift secara simultan</p>
        </header>

        <div class="finding-box finding-blue">
          <div class="finding-title">1. Asimetri Confidence (A =&gt; B != B =&gt; A)</div>
          <ul class="finding-list">
            <li><strong>React =&gt; JavaScript</strong> : Conf = 82,3% vs <strong>JavaScript =&gt; React</strong> : Conf = 51,2% (Lift 4,17x)</li>
            <li><strong>Swift =&gt; iOS (SE)</strong> : Conf = 89,3% vs <strong>iOS =&gt; Swift</strong> : Conf = 65,8% (Lift 11,87x)</li>
          </ul>
          <p class="finding-note">Artinya: Spesialis React hampir pasti wajib menguasai JS, namun lowongan JS juga tersebar ke Vue, Angular &amp; Node.js.</p>
        </div>

        <div class="finding-box finding-rose">
          <div class="finding-title">2. Jebakan Support Tinggi namun Lift &lt; 1 (Substitusi)</div>
          <ul class="finding-list">
            <li><strong>Python &lt;-&gt; JavaScript (Jalur A SE_DS)</strong>: Support 9,6% (162 job), Conf 30,8%, namun Lift = 0,92 (&lt; 1)!</li>
            <li><strong>SQL &lt;-&gt; JavaScript (Jalur A SE_DS)</strong>: Support 8,4% (142 job), namun Lift = 0,86 (&lt; 1)!</li>
          </ul>
          <p class="finding-note">Tanpa filter Lift &gt; 1, popularitas individu menipu seolah keduanya berpasangan erat, padahal terpisah antara kubu Web vs Data/AI.</p>
        </div>
      </article>
    </div>

    <!-- Row 4: Full Rules Table -->
    <article class="card">
      <header class="card-header card-header-split">
        <div>
          <h3 class="card-title">Tabel Eksplorasi Association Rules Lengkap (18 Metrik Evaluasi — Dapat Diurutkan &amp; Diunduh)</h3>
          <p class="card-subtitle" id="mRulesTableSubtitle">Menampilkan Support, Confidence, Lift, Leverage, Conviction, Zhang's Metric &amp; klasifikasi Cross-Domain</p>
        </div>
        <div class="rules-controls">
          <label class="sort-label" for="mRulesSortSelect">Urutkan:</label>
          <select id="mRulesSortSelect" class="inline-select">
            <option value="default">Prioritas Evaluasi</option>
            <option value="lift">Lift Tertinggi</option>
            <option value="confidence">Confidence Tertinggi</option>
            <option value="support">Support Tertinggi</option>
            <option value="conviction">Conviction Tertinggi</option>
          </select>
        </div>
      </header>

      <div class="table-responsive">
        <table class="rules-table">
          <thead>
            <tr>
              <th>ANTECEDENTS (X)</th>
              <th>CONSEQUENTS (Y)</th>
              <th>PASANGAN DOMAIN</th>
              <th>SUPPORT (N)</th>
              <th>CONF</th>
              <th>LIFT</th>
              <th>CONVICTION</th>
              <th>KATEGORI RULE</th>
            </tr>
          </thead>
          <tbody id="mRulesTableBody"></tbody>
        </table>
      </div>
    </article>
  `;

  let refs = {};
  let sortMode = "default";

  function mount(container, ctx) {
    container.innerHTML = TEMPLATE;
    refs = {
      mKpi1Badge: container.querySelector("#mKpi1Badge"),
      mKpi1Value: container.querySelector("#mKpi1Value"),
      mKpi1Caption: container.querySelector("#mKpi1Caption"),
      mKpi2Badge: container.querySelector("#mKpi2Badge"),
      mKpi2Value: container.querySelector("#mKpi2Value"),
      mKpi2Caption: container.querySelector("#mKpi2Caption"),
      mKpi3Badge: container.querySelector("#mKpi3Badge"),
      mKpi3Value: container.querySelector("#mKpi3Value"),
      mKpi3Caption: container.querySelector("#mKpi3Caption"),
      mKpi4Badge: container.querySelector("#mKpi4Badge"),
      mKpi4Value: container.querySelector("#mKpi4Value"),
      mKpi4Caption: container.querySelector("#mKpi4Caption"),
      mSensitivitySubtitle: container.querySelector("#mSensitivitySubtitle"),
      mOptimalNote: container.querySelector("#mOptimalNote"),
      mSensitivityChart: container.querySelector("#mSensitivityChart"),
      mScatterSvg: container.querySelector("#mScatterSvg"),
      mHeatmapWrap: container.querySelector("#mHeatmapWrap"),
      mRulesTableSubtitle: container.querySelector("#mRulesTableSubtitle"),
      mRulesSortSelect: container.querySelector("#mRulesSortSelect"),
      mRulesTableBody: container.querySelector("#mRulesTableBody")
    };

    refs.mRulesSortSelect.addEventListener("change", (e) => {
      sortMode = e.target.value;
      renderTable(ctx);
    });

    refs.mSensitivityChart.addEventListener("click", (e) => {
      const col = e.target.closest("[data-sup]");
      if (!col) return;
      const sup = parseFloat(col.dataset.sup);
      ctx.setMinSupport(sup);
    });

    refs.mHeatmapWrap.addEventListener("click", (e) => {
      const cell = e.target.closest("[data-pair]");
      if (!cell) return;
      ctx.showToast(`Aturan ${cell.dataset.pair} — Confidence ${cell.dataset.conf}%`);
    });
  }

  function renderKpis(ctx) {
    const { state, formatIntID, computeDynamicRuleMetrics } = ctx;
    const ruleMetrics = computeDynamicRuleMetrics();

    if (state.track === "B") {
      refs.mKpi1Badge.textContent = "L1:103 L2:418 L3:476";
      refs.mKpi1Value.textContent = "997";
      refs.mKpi1Caption.textContent = `Apriori ALL (min_sup=${state.minSupport.toFixed(2)}, max_len=3)`;
      refs.mKpi2Badge.textContent = "Conf >= 20%";
      refs.mKpi2Value.textContent = "2.886";
      refs.mKpi2Caption.textContent = "Dari 3.692 kandidat aturan asosiasi";
      refs.mKpi4Badge.textContent = "Lift >= 5,0x";
      refs.mKpi4Value.textContent = "1.066";
      refs.mKpi4Caption.textContent = "Paket skill spesialis (sup>=1%, conf>=60%)";
    } else {
      refs.mKpi1Badge.textContent = "L1:88 L2:514 L3:636";
      refs.mKpi1Value.textContent = "1.238";
      refs.mKpi1Caption.textContent = `Apriori SE & DS (min_sup=${state.minSupport.toFixed(2)}, max_len=3)`;
      refs.mKpi2Badge.textContent = "Conf >= 20%";
      refs.mKpi2Value.textContent = "3.412";
      refs.mKpi2Caption.textContent = "Dari 4.210 kandidat aturan asosiasi";
      refs.mKpi4Badge.textContent = "Lift >= 5,0x";
      refs.mKpi4Value.textContent = "1.117";
      refs.mKpi4Caption.textContent = "Paket skill spesialis (sup>=1%, conf>=60%)";
    }

    refs.mKpi3Badge.textContent = `${formatIntID(ruleMetrics.crossDomain)} Cross-Domain`;
    refs.mKpi3Value.textContent = formatIntID(ruleMetrics.total);
    refs.mKpi3Caption.textContent = `Memenuhi Conf >= ${Math.round(state.minConfidence * 100)}% & asosiasi positif`;
  }

  function renderSensitivity(ctx) {
    const { state, formatIntID } = ctx;
    const data = SENSITIVITY_DATA[state.track];
    refs.mSensitivitySubtitle.textContent = data.subtitle;
    refs.mOptimalNote.textContent = data.optimalNote;

    const maxVal = Math.max(...data.points.map((p) => Math.max(p.itemsets, p.rules)));

    refs.mSensitivityChart.innerHTML = data.points
      .map((p) => {
        const h1 = Math.max(6, Math.round((p.itemsets / maxVal) * 112));
        const h2 = Math.max(4, Math.round((p.rules / maxVal) * 112));
        const isCurrent = Math.abs(state.minSupport - p.sup) < 0.002;
        const isOpt = p.optimal || isCurrent;
        return `
          <div class="sens-group ${isOpt ? "is-optimal" : ""}" data-sup="${p.sup}" title="Klik untuk set Min Support = ${p.sup}">
            <div class="sens-values">${formatIntID(p.itemsets)} / ${formatIntID(p.rules)}</div>
            <div class="sens-bars">
              <div class="sens-bar sens-bar-left" style="height: ${h1}px;"></div>
              <div class="sens-bar sens-bar-right" style="height: ${h2}px;"></div>
            </div>
            <div class="sens-label">${p.label}</div>
          </div>
        `;
      })
      .join("");
  }

  function renderScatter(ctx) {
    const { state } = ctx;
    const W = 540;
    const H = 245;
    const pad = { top: 20, right: 20, bottom: 32, left: 42 };
    const plotW = W - pad.left - pad.right;
    const plotH = H - pad.top - pad.bottom;

    const mapX = (sup) => pad.left + ((Math.min(0.115, Math.max(0.008, sup)) - 0.008) / (0.115 - 0.008)) * plotW;
    const mapY = (conf) => pad.top + ((100 - Math.min(100, Math.max(15, conf))) / 85) * plotH;

    const tierColor = {
      high: "#8B5CF6",
      core: "#2563EB",
      weak: "#F43F5E"
    };

    const yThresh = mapY(Math.round(state.minConfidence * 100));
    const y50 = mapY(50);

    const gridLines = [100, 75, 50, 25].map((v) => {
      const y = mapY(v);
      return `<line x1="${pad.left}" y1="${y}" x2="${W - pad.right}" y2="${y}" stroke="#E2E8F0" stroke-width="1" />`;
    }).join("");

    const bgDots = SCATTER_BACKGROUND.map((d) => {
      const cx = mapX(d.sup);
      const cy = mapY(d.conf);
      return `<circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="3.4" fill="${tierColor[d.tier]}" fill-opacity="0.55" />`;
    }).join("");

    const hiDots = SCATTER_HIGHLIGHTS.map((d) => {
      const cx = mapX(d.sup);
      const cy = mapY(d.conf);
      const col = tierColor[d.tier];
      return `
        <g>
          <circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="4.6" fill="${col}" stroke="#FFFFFF" stroke-width="1.5">
            <title>${d.label}</title>
          </circle>
          <text x="${(cx + d.dx).toFixed(1)}" y="${(cy + d.dy).toFixed(1)}" text-anchor="${d.anchor}" font-size="9.2" font-weight="600" fill="#1E293B">${d.label}</text>
        </g>
      `;
    }).join("");

    refs.mScatterSvg.innerHTML = `
      ${gridLines}
      <line x1="${pad.left}" y1="${pad.top}" x2="${pad.left}" y2="${H - pad.bottom}" stroke="#CBD5E1" stroke-width="1" />
      <line x1="${pad.left}" y1="${H - pad.bottom}" x2="${W - pad.right}" y2="${H - pad.bottom}" stroke="#CBD5E1" stroke-width="1" />
      <line x1="${pad.left}" y1="${y50.toFixed(1)}" x2="${W - pad.right}" y2="${y50.toFixed(1)}" stroke="#EF4444" stroke-width="1.4" stroke-dasharray="5 4" />
      ${Math.abs(yThresh - y50) > 2 ? `<line x1="${pad.left}" y1="${yThresh.toFixed(1)}" x2="${W - pad.right}" y2="${yThresh.toFixed(1)}" stroke="#2563EB" stroke-width="1.2" stroke-dasharray="3 3" />` : ""}
      <text x="${pad.left - 7}" y="${mapY(100) + 4}" text-anchor="end" font-size="9.5" fill="#64748B">100%</text>
      <text x="${pad.left - 7}" y="${y50 + 3}" text-anchor="end" font-size="9.5" font-weight="700" fill="#EF4444">50%</text>
      <text x="${pad.left - 7}" y="${mapY(20) + 3}" text-anchor="end" font-size="9.5" fill="#64748B">20%</text>
      <text x="${W / 2}" y="${H - 10}" text-anchor="middle" font-size="10" fill="#475569" font-family="var(--font-mono)">Support (0.01  ----&gt;  0.11)</text>
      ${bgDots}
      ${hiDots}
    `;
  }

  function renderHeatmap() {
    const cellStyle = (val) => {
      if (val === null) return "background:#F8FAFC; color:#94A3B8;";
      if (val >= 65) return "background:#2563EB; color:#FFFFFF;";
      if (val >= 52) return "background:#3B82F6; color:#FFFFFF;";
      if (val >= 45) return "background:#BFDBFE; color:#1E40AF;";
      if (val >= 35) return "background:#DBEAFE; color:#1E3A8A;";
      return "background:#EFF6FF; color:#334155;";
    };

    const headerCells = HEATMAP_SKILLS.map((s) => `<th>${s}</th>`).join("");
    const bodyRows = HEATMAP_SKILLS.map((rowSkill, rIdx) => {
      const cells = HEATMAP_MATRIX[rIdx].map((val, cIdx) => {
        if (val === null) {
          return `<td class="hm-cell hm-diag">—</td>`;
        }
        const colSkill = HEATMAP_SKILLS[cIdx];
        return `<td class="hm-cell" style="${cellStyle(val)}" data-pair="${rowSkill} => ${colSkill}" data-conf="${val}" title="${rowSkill} => ${colSkill}: ${val}%">${val}%</td>`;
      }).join("");
      return `<tr><th>${rowSkill}</th>${cells}</tr>`;
    }).join("");

    refs.mHeatmapWrap.innerHTML = `
      <table class="heatmap-table">
        <thead>
          <tr>
            <th class="hm-corner">X \\ Y</th>
            ${headerCells}
          </tr>
        </thead>
        <tbody>${bodyRows}</tbody>
      </table>
    `;
  }

  function getFilteredModelingRules(state) {
    const q = state.searchQuery.trim().toLowerCase();
    const isDefaultView =
      Math.abs(state.minSupport - 0.02) < 0.0001 &&
      Math.abs(state.minConfidence - 0.5) < 0.0001 &&
      Math.abs(state.minLift - 1.0) < 0.0001 &&
      !state.crossDomainOnly &&
      state.segment === "ALL" &&
      q === "";

    let list = MODELING_RULES.filter((r) => {
      if (!r.tracks.includes(state.track)) return false;
      if (isDefaultView) return true;
      if (state.segment !== "ALL" && state.segment !== "NICHE" && r.segment !== state.segment && r.segment !== "ALL") return false;
      if (state.segment === "NICHE" && r.support > 0.06) return false;
      if (r.support < state.minSupport) return false;
      if (r.confidence < state.minConfidence) return false;
      if (r.lift < state.minLift) return false;
      if (state.crossDomainOnly && !r.crossDomain) return false;
      if (q) {
        const text = `${r.antecedents} ${r.consequents} ${r.domainPair} ${r.category}`.toLowerCase();
        if (!text.includes(q)) return false;
      }
      return true;
    });

    if (sortMode !== "default") {
      list = [...list].sort((a, b) => b[sortMode] - a[sortMode]);
    }
    return list;
  }

  function renderTable(ctx) {
    const { state } = ctx;
    const rows = getFilteredModelingRules(state);

    if (rows.length === 0) {
      refs.mRulesTableBody.innerHTML = `
        <tr>
          <td colspan="8" style="text-align:center; padding: 22px; color: #64748B;">
            Tidak ada aturan evaluasi yang memenuhi threshold saat ini. Turunkan slider Support/Confidence/Lift atau hapus kata kunci pencarian.
          </td>
        </tr>
      `;
      return;
    }

    refs.mRulesTableBody.innerHTML = rows
      .map((r) => `
        <tr>
          <td class="eda-job-title">${r.antecedents}</td>
          <td class="eda-job-title">${r.consequents}</td>
          <td>${r.domainPair}</td>
          <td class="num-mono">${(r.support * 100).toFixed(2).replace(".", ",")}% (${r.n})</td>
          <td class="num-mono">${(r.confidence * 100).toFixed(2).replace(".", ",")}%</td>
          <td class="num-mono">${r.lift.toFixed(2).replace(".", ",")}x</td>
          <td class="num-mono">${r.conviction.toFixed(2).replace(".", ",")}</td>
          <td><span class="kpi-badge ${r.badgeClass}">${r.category}</span></td>
        </tr>
      `)
      .join("");
  }

  function render(ctx) {
    if (!refs.mKpi1Value) return;
    renderKpis(ctx);
    renderSensitivity(ctx);
    renderScatter(ctx);
    renderHeatmap();
    renderTable(ctx);
  }

  window.DashboardTabs.modeling = { mount, render };
})();
