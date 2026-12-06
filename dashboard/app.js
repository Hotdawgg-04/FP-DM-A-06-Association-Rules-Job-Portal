(() => {
  "use strict";

  // =========================================================================
  // 1. Dataset & Track Configuration
  // =========================================================================

  const TRACKS = {
    B: {
      id: "B",
      shortName: "Jalur B",
      totalRaw: 13621,
      validTx: 3172,
      retentionPct: "23,3%",
      skillsCount: 152,
      avgSkill: "7,49",
      medianSkill: "6,0",
      baseRules: 1178,
      baseCrossDomain: 541,
      defaultMinSup: 0.02,
      kpis: {
        rawBadge: "11 Portal + API",
        rawCaption: "Gabungan scraping utama, ekspansi IT & API",
        validBadge: "23,3% Retensi",
        validCaption: "Lowongan All-IT Indonesia (>= 1 skill valid)",
        skillBadge: "Avg 7,49 / job",
        skillCaption: "Median 6,0 skill per lowongan kerja IT"
      },
      segments: [
        { id: "ALL", label: "ALL — 7 Rumpun IT (3.172)", chip: null, count: 3172 },
        { id: "SE", label: "SE — Software Engineering (1.441)", chip: "SE (1.441)", count: 1441 },
        { id: "Infra/Sup", label: "Infra/Sup — Support & Infra (761)", chip: "Infra/Sup (761)", count: 761 },
        { id: "PM/BA/UX", label: "PM/BA/UX — Product, BA & UX (422)", chip: "PM/BA/UX (422)", count: 422 },
        { id: "DS", label: "DS — Data Science & Analytics (313)", chip: "DS (313)", count: 313 },
        { id: "Cyber", label: "Cyber — Cybersecurity (235)", chip: "Cyber (235)", count: 235 },
        { id: "NICHE", label: "NICHE — Rules Niche / Spesifik", chip: "NICHE", count: 1066 }
      ],
      funnelTitle: "Data Reduction Funnel (Tahap 01 -> 04b)",
      funnelSubtitle: "Penyaringan berlapis deduplikasi lintas portal, filter wilayah Indonesia & ekstraksi kamus skill kanonik",
      funnel: [
        { label: "1. Raw Gabungan (01+01c+01b)", count: 13621, pct: 100.0, color: "#334155" },
        { label: "2a. Dedup Intra-Sumber", count: 11129, pct: 81.7, color: "#2563EB" },
        { label: "2b. Dedup Overlap LinkedIn", count: 11056, pct: 81.2, color: "#2563EB" },
        { label: "2c. Dedup Hash Title+Company", count: 9226, pct: 67.7, color: "#2563EB" },
        { label: "2d. Dedup Deskripsi Identik", count: 9150, pct: 67.2, color: "#2563EB" },
        { label: "3a. Filter Wilayah Indonesia", count: 9131, pct: 67.0, color: "#0D9488" },
        { label: "3b. Filter Domain All-IT (7 Rumpun)", count: 3363, pct: 24.7, color: "#10B981" },
        { label: "4. Transaksi Valid (>= 1 Skill)", count: 3172, pct: 23.3, color: "#059669" }
      ],
      funnelCallout: "Eliminasi terbesar terjadi pada penyaringan non-IT umum (9.131 -> 3.363) dan penghapusan 4.395 duplikat lintas aggregator.",
      clusterTitle: "Proporsi 7 Rumpun Profesi IT & Sumber Portal",
      clusterSubtitle: "Distribusi 3.172 transaksi bersih berdasarkan rumpun jabatan & 11 portal kerja",
      clusters: [
        { segId: "SE", label: "Software Engineering", count: 1441, pct: 45.4, color: "#2563EB" },
        { segId: "Infra/Sup", label: "IT Support & Operations", count: 602, pct: 19.0, color: "#0D9488" },
        { segId: "PM/BA/UX", label: "IT PM / BA / ERP", count: 337, pct: 10.6, color: "#D97706" },
        { segId: "DS", label: "Data Science & Analytics", count: 313, pct: 9.9, color: "#8B5CF6" },
        { segId: "Cyber", label: "Cybersecurity & InfoSec", count: 235, pct: 7.4, color: "#E11D48" },
        { segId: "Infra/Sup", label: "Network / Infra / SysAdmin", count: 159, pct: 5.0, color: "#10B981" },
        { segId: "PM/BA/UX", label: "UI/UX & Product Design", count: 85, pct: 2.7, color: "#0284C7" }
      ],
      portalHeading: "KONTRIBUSI 11 PORTAL LOWONGAN BERSIH (N = 3.172)",
      portals: [
        { name: "Glints ID", count: 1254, tone: "blue" },
        { name: "Foundit ID", count: 640, tone: "cyan" },
        { name: "KitaLulus", count: 541, tone: "teal" },
        { name: "JSearch", count: 168, tone: "amber" },
        { name: "Fantastic LI", count: 149, tone: "blue" },
        { name: "Kalibrr", count: 116, tone: "slate" },
        { name: "LinkedIn API", count: 98, tone: "slate" },
        { name: "Tech in Asia", count: 78, tone: "slate" },
        { name: "Dealls", count: 70, tone: "slate" },
        { name: "Careerjet+Jooble", count: 58, tone: "slate" }
      ]
    },
    A: {
      id: "A",
      shortName: "Jalur A",
      totalRaw: 11287,
      validTx: 1686,
      retentionPct: "14,9%",
      skillsCount: 109,
      avgSkill: "8,73",
      medianSkill: "7,0",
      baseRules: 1602,
      baseCrossDomain: 412,
      defaultMinSup: 0.03,
      kpis: {
        rawBadge: "Scraping Utama",
        rawCaption: "Korpus awal fokus Software Eng & Data Science",
        validBadge: "14,9% Retensi",
        validCaption: "Lowongan SE & DS Indonesia (>= 1 skill valid)",
        skillBadge: "Avg 8,73 / job",
        skillCaption: "Median 7,0 skill per lowongan SE & DS"
      },
      segments: [
        { id: "ALL", label: "ALL — SE & Data Science (1.686)", chip: null, count: 1686 },
        { id: "SE", label: "SE — Software Engineering (1.375)", chip: "SE (1.375)", count: 1375 },
        { id: "DS", label: "DS — Data Science & Analytics (303)", chip: "DS (303)", count: 303 },
        { id: "NICHE", label: "NICHE — Rules Spesifik (1.117)", chip: "NICHE", count: 1117 }
      ],
      funnelTitle: "Data Reduction Funnel — Jalur A (Tahap 01 -> 04)",
      funnelSubtitle: "Penyaringan korpus fokus 2 rumpun spesialis (Software Engineering & Data Science)",
      funnel: [
        { label: "1. Raw Gabungan Jalur A", count: 11287, pct: 100.0, color: "#334155" },
        { label: "2a. Dedup Intra-Sumber", count: 9120, pct: 80.8, color: "#2563EB" },
        { label: "2b. Dedup Lintas Aggregator", count: 7540, pct: 66.8, color: "#2563EB" },
        { label: "3a. Filter Wilayah Indonesia", count: 7490, pct: 66.4, color: "#0D9488" },
        { label: "3b. Filter Domain SE & DS", count: 1794, pct: 15.9, color: "#10B981" },
        { label: "4. Transaksi Valid (>= 1 Skill)", count: 1686, pct: 14.9, color: "#059669" }
      ],
      funnelCallout: "Fokus ketat pada 2 rumpun (SE: 1.375, DS: 303, Irisan: 8) menghasilkan kepadatan rata-rata 8,73 skill per lowongan.",
      clusterTitle: "Proporsi Rumpun Fokus Jalur A & Sumber Portal",
      clusterSubtitle: "Distribusi 1.686 transaksi bersih (SE: 1.375, DS: 303, Irisan SE∩DS: 8)",
      clusters: [
        { segId: "SE", label: "Software Engineering", count: 1375, pct: 81.6, color: "#2563EB" },
        { segId: "DS", label: "Data Science & Analytics", count: 303, pct: 18.0, color: "#8B5CF6" },
        { segId: "ALL", label: "Irisan SE ∩ DS (Hybrid AI/ML Eng)", count: 8, pct: 0.5, color: "#14B8A6" }
      ],
      portalHeading: "KONTRIBUSI PORTAL JALUR A (N = 1.686)",
      portals: [
        { name: "Glints ID", count: 718, tone: "blue" },
        { name: "Foundit ID", count: 342, tone: "cyan" },
        { name: "KitaLulus", count: 215, tone: "teal" },
        { name: "JSearch", count: 104, tone: "amber" },
        { name: "Fantastic LI", count: 96, tone: "blue" },
        { name: "Kalibrr", count: 72, tone: "slate" },
        { name: "LinkedIn API", count: 61, tone: "slate" },
        { name: "Tech in Asia", count: 48, tone: "slate" },
        { name: "Dealls", count: 30, tone: "slate" }
      ]
    }
  };

  // Representative Apriori Association Rules across 7 Domains + Tracks
  const RULES_DATA = [
    { antecedents: ["TypeScript", "React"], consequents: ["JavaScript"], segment: "SE", crossDomain: false, support: 0.118, confidence: 0.89, lift: 2.86, tracks: ["A", "B"] },
    { antecedents: ["Next.js"], consequents: ["React", "TypeScript"], segment: "SE", crossDomain: false, support: 0.062, confidence: 0.84, lift: 3.12, tracks: ["A", "B"] },
    { antecedents: ["Spring Boot"], consequents: ["Java", "REST API"], segment: "SE", crossDomain: false, support: 0.054, confidence: 0.87, lift: 2.94, tracks: ["A", "B"] },
    { antecedents: ["Kubernetes"], consequents: ["Docker"], segment: "Infra/Sup", crossDomain: true, support: 0.094, confidence: 0.86, lift: 3.42, tracks: ["A", "B"] },
    { antecedents: ["Docker", "CI/CD"], consequents: ["AWS"], segment: "Infra/Sup", crossDomain: true, support: 0.058, confidence: 0.72, lift: 2.68, tracks: ["A", "B"] },
    { antecedents: ["Machine Learning"], consequents: ["Python", "SQL"], segment: "DS", crossDomain: false, support: 0.068, confidence: 0.81, lift: 2.54, tracks: ["A", "B"] },
    { antecedents: ["Power BI / Tableau"], consequents: ["SQL"], segment: "DS", crossDomain: false, support: 0.061, confidence: 0.78, lift: 2.12, tracks: ["A", "B"] },
    { antecedents: ["Python", "Docker"], consequents: ["AWS"], segment: "DS", crossDomain: true, support: 0.042, confidence: 0.66, lift: 2.41, tracks: ["A", "B"] },
    { antecedents: ["Golang"], consequents: ["PostgreSQL", "Docker"], segment: "SE", crossDomain: true, support: 0.048, confidence: 0.64, lift: 2.38, tracks: ["A", "B"] },
    { antecedents: ["Node.js", "TypeScript"], consequents: ["REST API"], segment: "SE", crossDomain: false, support: 0.056, confidence: 0.79, lift: 2.25, tracks: ["A", "B"] },
    { antecedents: ["Linux", "Docker"], consequents: ["CI/CD"], segment: "Infra/Sup", crossDomain: true, support: 0.052, confidence: 0.68, lift: 2.74, tracks: ["B"] },
    { antecedents: ["SIEM / SOC"], consequents: ["Network Security"], segment: "Cyber", crossDomain: false, support: 0.036, confidence: 0.83, lift: 3.65, tracks: ["B"] },
    { antecedents: ["Network Security", "Linux"], consequents: ["SIEM / SOC"], segment: "Cyber", crossDomain: true, support: 0.026, confidence: 0.61, lift: 3.18, tracks: ["B"] },
    { antecedents: ["Figma"], consequents: ["Agile / Scrum"], segment: "PM/BA/UX", crossDomain: false, support: 0.034, confidence: 0.62, lift: 2.15, tracks: ["B"] },
    { antecedents: ["SAP / ERP"], consequents: ["SQL"], segment: "PM/BA/UX", crossDomain: true, support: 0.028, confidence: 0.56, lift: 1.52, tracks: ["B"] },
    { antecedents: ["React", "REST API"], consequents: ["Git"], segment: "SE", crossDomain: false, support: 0.112, confidence: 0.82, lift: 1.94, tracks: ["A", "B"] },
    { antecedents: ["PostgreSQL", "REST API"], consequents: ["Git"], segment: "SE", crossDomain: false, support: 0.088, confidence: 0.77, lift: 1.85, tracks: ["A", "B"] },
    { antecedents: ["Python", "AWS"], consequents: ["SQL"], segment: "DS", crossDomain: true, support: 0.046, confidence: 0.74, lift: 1.98, tracks: ["A", "B"] },
    { antecedents: ["Agile / Scrum", "SQL"], consequents: ["Power BI / Tableau"], segment: "PM/BA/UX", crossDomain: true, support: 0.024, confidence: 0.53, lift: 2.08, tracks: ["B"] },
    { antecedents: ["Java", "Docker"], consequents: ["Kubernetes"], segment: "SE", crossDomain: true, support: 0.038, confidence: 0.59, lift: 2.62, tracks: ["A", "B"] },
    { antecedents: ["Golang", "REST API"], consequents: ["Git"], segment: "SE", crossDomain: false, support: 0.055, confidence: 0.85, lift: 2.02, tracks: ["A", "B"] },
    { antecedents: ["AWS", "Linux"], consequents: ["Docker"], segment: "Infra/Sup", crossDomain: false, support: 0.049, confidence: 0.76, lift: 2.58, tracks: ["A", "B"] },
    { antecedents: ["Python", "Machine Learning"], consequents: ["Git"], segment: "DS", crossDomain: true, support: 0.044, confidence: 0.69, lift: 1.72, tracks: ["A", "B"] },
    { antecedents: ["CI/CD", "Git"], consequents: ["Docker"], segment: "Infra/Sup", crossDomain: true, support: 0.072, confidence: 0.75, lift: 2.48, tracks: ["A", "B"] },
    { antecedents: ["Network Security"], consequents: ["Linux"], segment: "Cyber", crossDomain: true, support: 0.039, confidence: 0.63, lift: 2.14, tracks: ["B"] }
  ];

  // =========================================================================
  // 2. Application State
  // =========================================================================

  const state = {
    track: "B",
    segment: "ALL",
    minSupport: 0.02,
    minConfidence: 0.5,
    minLift: 1.0,
    crossDomainOnly: false,
    searchQuery: "",
    activeTab: "overview",
    sortBy: "lift",
    selectedNetworkNode: "Python",
    simSelectedSkills: ["Python", "SQL"],
    edaRegion: "ALL",
    edaMode: "ALL",
    edaSkillRange: "ALL",
    edaTableSearch: ""
  };

  // =========================================================================
  // 3. DOM References
  // =========================================================================

  const el = {
    sidebar: document.getElementById("sidebar"),
    sidebarBackdrop: document.getElementById("sidebarBackdrop"),
    mobileMenuBtn: document.getElementById("mobileMenuBtn"),
    sidebarCloseBtn: document.getElementById("sidebarCloseBtn"),
    trackCards: document.querySelectorAll(".track-card"),
    segmentSelect: document.getElementById("segmentSelect"),
    segmentChips: document.getElementById("segmentChips"),
    minSupportInput: document.getElementById("minSupportInput"),
    minSupportReadout: document.getElementById("minSupportReadout"),
    minConfidenceInput: document.getElementById("minConfidenceInput"),
    minConfidenceReadout: document.getElementById("minConfidenceReadout"),
    minLiftInput: document.getElementById("minLiftInput"),
    minLiftReadout: document.getElementById("minLiftReadout"),
    crossDomainToggle: document.getElementById("crossDomainToggle"),
    skillSearchInput: document.getElementById("skillSearchInput"),
    activeTrackPillText: document.getElementById("activeTrackPillText"),
    exportCsvBtn: document.getElementById("exportCsvBtn"),
    subnavTabs: document.querySelectorAll(".subnav-tab"),
    tabPanels: document.querySelectorAll(".tab-panel"),
    tabOverview: document.getElementById("tab-overview"),
    tabEda: document.getElementById("tab-eda"),
    tabModeling: document.getElementById("tab-modeling"),
    tabNetwork: document.getElementById("tab-network"),
    tabSimulation: document.getElementById("tab-simulation"),
    toast: document.getElementById("toast")
  };

  // =========================================================================
  // 4. Formatting & Filter Helpers
  // =========================================================================

  const formatIntID = (num) => Math.round(num).toLocaleString("id-ID");
  const formatPctID = (pct) => pct.toFixed(1).replace(".", ",") + "%";

  function updateSliderFill(input) {
    const min = parseFloat(input.min);
    const max = parseFloat(input.max);
    const val = parseFloat(input.value);
    const pct = ((val - min) / (max - min)) * 100;
    input.style.setProperty("--slider-pct", `${pct.toFixed(2)}%`);
  }

  function showToast(message) {
    el.toast.textContent = message;
    el.toast.hidden = false;
    clearTimeout(showToast._timer);
    showToast._timer = setTimeout(() => {
      el.toast.hidden = true;
    }, 2600);
  }

  function getFilteredRules() {
    const q = state.searchQuery.trim().toLowerCase();
    const list = RULES_DATA.filter((rule) => {
      if (!rule.tracks.includes(state.track)) return false;
      if (state.segment !== "ALL" && state.segment !== "NICHE" && rule.segment !== state.segment) {
        return false;
      }
      if (state.segment === "NICHE" && rule.support > 0.06) return false;
      if (rule.support < state.minSupport) return false;
      if (rule.confidence < state.minConfidence) return false;
      if (rule.lift < state.minLift) return false;
      if (state.crossDomainOnly && !rule.crossDomain) return false;
      if (q) {
        const allSkills = [...rule.antecedents, ...rule.consequents].join(" ").toLowerCase();
        if (!allSkills.includes(q)) return false;
      }
      return true;
    });

    list.sort((a, b) => b[state.sortBy] - a[state.sortBy]);
    return list;
  }

  // Computes dynamic KPI 4 rule count aligned with exact baseline numbers
  function computeDynamicRuleMetrics() {
    const track = TRACKS[state.track];
    const isDefaultThresholds =
      Math.abs(state.minSupport - 0.02) < 0.0001 &&
      Math.abs(state.minConfidence - 0.5) < 0.0001 &&
      Math.abs(state.minLift - 1.0) < 0.0001 &&
      !state.crossDomainOnly &&
      state.segment === "ALL" &&
      state.searchQuery.trim() === "";

    if (isDefaultThresholds) {
      return {
        total: track.baseRules,
        crossDomain: track.baseCrossDomain
      };
    }

    // Scale smoothly from baseline based on threshold stringency & filters
    const supFactor = Math.pow(0.02 / Math.max(state.minSupport, 0.005), 0.72);
    const confFactor = Math.pow((1 - state.minConfidence) / 0.5, 0.78);
    const liftFactor = Math.pow(1.0 / Math.max(state.minLift, 0.8), 0.68);
    let segFactor = 1.0;

    if (state.segment !== "ALL") {
      const segObj = track.segments.find((s) => s.id === state.segment);
      segFactor = segObj ? Math.max(0.14, segObj.count / track.validTx) : 0.35;
      if (state.segment === "NICHE") segFactor = 0.85;
    }

    let searchFactor = 1.0;
    const filteredSample = getFilteredRules();
    if (state.searchQuery.trim() !== "") {
      searchFactor = Math.max(0.02, filteredSample.length / RULES_DATA.length);
    }

    let estimatedTotal = Math.round(
      track.baseRules * Math.min(2.4, supFactor) * Math.min(1.7, confFactor) * Math.min(1.4, liftFactor) * segFactor * searchFactor
    );
    if (state.searchQuery.trim() !== "" && filteredSample.length === 0) {
      estimatedTotal = 0;
    } else if (estimatedTotal < filteredSample.length) {
      estimatedTotal = filteredSample.length;
    }

    const crossRatio = track.baseCrossDomain / track.baseRules;
    const estimatedCross = state.crossDomainOnly
      ? estimatedTotal
      : Math.round(estimatedTotal * crossRatio);

    return {
      total: state.crossDomainOnly ? estimatedCross : estimatedTotal,
      crossDomain: estimatedCross
    };
  }

  // =========================================================================
  // 5. Render Functions
  // =========================================================================

  function renderSidebarControls() {
    const track = TRACKS[state.track];

    // Track buttons
    el.trackCards.forEach((btn) => {
      const active = btn.dataset.track === state.track;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-checked", active ? "true" : "false");
    });

    // Segment select options
    el.segmentSelect.innerHTML = track.segments
      .map((seg) => `<option value="${seg.id}">${seg.label}</option>`)
      .join("");
    if (!track.segments.some((s) => s.id === state.segment)) {
      state.segment = "ALL";
    }
    el.segmentSelect.value = state.segment;

    // Segment quick chips
    el.segmentChips.innerHTML = track.segments
      .filter((seg) => seg.chip)
      .map((seg) => {
        const active = state.segment === seg.id ? "is-active" : "";
        return `<button type="button" class="seg-chip ${active}" data-seg="${seg.id}">${seg.chip}</button>`;
      })
      .join("");

    // Slider readouts
    const minJobs = Math.max(1, Math.round(state.minSupport * track.validTx));
    el.minSupportReadout.textContent = `${state.minSupport.toFixed(3)} (≥${formatIntID(minJobs)} job)`;
    el.minConfidenceReadout.textContent = `${state.minConfidence.toFixed(2)} (${Math.round(state.minConfidence * 100)}%)`;
    el.minLiftReadout.textContent = `${state.minLift.toFixed(2)} (${state.minLift > 1 ? "Lift > 1" : state.minLift === 1 ? "Lift > 1" : "Lift ≥ 0.8"})`;

    updateSliderFill(el.minSupportInput);
    updateSliderFill(el.minConfidenceInput);
    updateSliderFill(el.minLiftInput);
  }

  function renderTopbar() {
    const track = TRACKS[state.track];
    const segLabel = state.segment === "ALL" ? "" : ` • Segmen ${state.segment}`;
    el.activeTrackPillText.textContent =
      `${track.shortName} Aktif • N = ${formatIntID(track.validTx)} • ${track.skillsCount} Skill${segLabel}`;
  }

  const tabContext = {
    state,
    TRACKS,
    formatIntID,
    formatPctID,
    computeDynamicRuleMetrics,
    showToast,
    syncSearchQuery(q) {
      state.searchQuery = q;
      el.skillSearchInput.value = q;
      renderAll();
    },
    toggleSegment(segId) {
      state.segment = state.segment === segId ? "ALL" : segId;
      renderAll();
    },
    setMinSupport(sup) {
      state.minSupport = sup;
      el.minSupportInput.value = String(sup);
      renderAll();
    },
    resetSidebarFilters() {
      state.segment = "ALL";
      state.crossDomainOnly = false;
      state.searchQuery = "";
      state.edaTableSearch = "";
      el.crossDomainToggle.checked = false;
      el.skillSearchInput.value = "";
      renderAll();
    }
  };

  function renderOverviewTab() {
    window.DashboardTabs?.overview?.render(tabContext);
  }

  function renderEdaTab() {
    window.DashboardTabs?.eda?.render(tabContext);
  }

  function renderModelingTab() {
    window.DashboardTabs?.modeling?.render(tabContext);
  }

  function renderNetworkTab() {
    window.DashboardTabs?.network?.render(tabContext);
  }

  function renderSimulationTab() {
    window.DashboardTabs?.simulation?.render(tabContext);
  }

  function renderAll() {
    renderSidebarControls();
    renderTopbar();
    renderOverviewTab();
    renderEdaTab();
    renderModelingTab();
    renderNetworkTab();
    renderSimulationTab();
  }

  // =========================================================================
  // 6. CSV Export
  // =========================================================================

  function downloadRulesCsv() {
    const rules = getFilteredRules();
    const rows = [
      ["track", "segment", "antecedents", "consequents", "support", "confidence", "lift", "cross_domain"].join(",")
    ];

    rules.forEach((r) => {
      rows.push([
        `Jalur ${state.track}`,
        `"${r.segment}"`,
        `"${r.antecedents.join("; ")}"`,
        `"${r.consequents.join("; ")}"`,
        r.support.toFixed(4),
        r.confidence.toFixed(4),
        r.lift.toFixed(4),
        r.crossDomain ? "Yes" : "No"
      ].join(","));
    });

    const blob = new Blob([rows.join("\n")], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `apriori_rules_jalur_${state.track.toLowerCase()}_${state.segment.toLowerCase().replace(/[^a-z0-9]/g, "_")}.csv`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);

    showToast(`Berhasil mengunduh ${rules.length} aturan Apriori (Jalur ${state.track}).`);
  }

  // =========================================================================
  // 7. Animation & Event Wiring
  // =========================================================================

  let kpiFrameId = null;

  function animateKpiNumbers(panel) {
    if (!panel || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    cancelAnimationFrame(kpiFrameId);

    const targets = Array.from(panel.querySelectorAll(".kpi-value")).map((node) => {
      const raw = node.textContent.replace(/\./g, "").trim();
      const targetVal = parseInt(raw, 10);
      return { node, targetVal: Number.isNaN(targetVal) ? null : targetVal };
    }).filter((item) => item.targetVal !== null);

    if (targets.length === 0) return;

    const duration = 680;
    const start = performance.now();

    const step = (now) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      targets.forEach(({ node, targetVal }) => {
        node.textContent = formatIntID(Math.round(targetVal * eased));
      });
      if (t < 1) {
        kpiFrameId = requestAnimationFrame(step);
      } else {
        targets.forEach(({ node, targetVal }) => {
          node.textContent = formatIntID(targetVal);
        });
      }
    };

    kpiFrameId = requestAnimationFrame(step);
  }

  function renderActiveTab(tabId) {
    if (tabId === "overview") renderOverviewTab();
    else if (tabId === "eda") renderEdaTab();
    else if (tabId === "modeling") renderModelingTab();
    else if (tabId === "network") renderNetworkTab();
    else if (tabId === "simulation") renderSimulationTab();
  }

  function triggerPanelAnimation(tabId) {
    renderActiveTab(tabId);
    const panel = document.getElementById(`tab-${tabId}`);
    if (!panel) return;
    panel.classList.remove("is-animating");
    void panel.offsetWidth;
    panel.classList.add("is-animating");
    animateKpiNumbers(panel);
  }

  function setActiveTab(tabId) {
    state.activeTab = tabId;
    el.subnavTabs.forEach((tab) => {
      tab.classList.toggle("is-active", tab.dataset.tab === tabId);
    });
    el.tabPanels.forEach((panel) => {
      panel.classList.toggle("is-active", panel.id === `tab-${tabId}`);
    });
    triggerPanelAnimation(tabId);
  }

  function toggleMobileSidebar(open) {
    el.sidebar.classList.toggle("is-open", open);
    el.sidebarBackdrop.classList.toggle("is-open", open);
  }

  function bindEvents() {
    // Track switcher
    el.trackCards.forEach((btn) => {
      btn.addEventListener("click", () => {
        const nextTrack = btn.dataset.track;
        if (state.track === nextTrack) return;
        state.track = nextTrack;
        state.segment = "ALL";
        renderAll();
        triggerPanelAnimation(state.activeTab);
      });
    });

    // Segment select
    el.segmentSelect.addEventListener("change", (e) => {
      state.segment = e.target.value;
      renderAll();
    });

    // Segment quick chips (delegated)
    el.segmentChips.addEventListener("click", (e) => {
      const chip = e.target.closest("[data-seg]");
      if (!chip) return;
      state.segment = state.segment === chip.dataset.seg ? "ALL" : chip.dataset.seg;
      renderAll();
    });

    // Sliders
    el.minSupportInput.addEventListener("input", (e) => {
      state.minSupport = parseFloat(e.target.value);
      renderAll();
    });
    el.minConfidenceInput.addEventListener("input", (e) => {
      state.minConfidence = parseFloat(e.target.value);
      renderAll();
    });
    el.minLiftInput.addEventListener("input", (e) => {
      state.minLift = parseFloat(e.target.value);
      renderAll();
    });

    // Cross-domain toggle
    el.crossDomainToggle.addEventListener("change", (e) => {
      state.crossDomainOnly = e.target.checked;
      renderAll();
    });

    // Skill search
    el.skillSearchInput.addEventListener("input", (e) => {
      state.searchQuery = e.target.value;
      renderAll();
    });

    // Subnav tabs
    el.subnavTabs.forEach((tab) => {
      tab.addEventListener("click", () => setActiveTab(tab.dataset.tab));
    });

    // Export CSV
    el.exportCsvBtn.addEventListener("click", downloadRulesCsv);

    // Mobile drawer
    el.mobileMenuBtn.addEventListener("click", () => toggleMobileSidebar(true));
    el.sidebarCloseBtn.addEventListener("click", () => toggleMobileSidebar(false));
    el.sidebarBackdrop.addEventListener("click", () => toggleMobileSidebar(false));
  }

  // Initialize modular Tab 1–5 views
  window.DashboardTabs?.overview?.mount(el.tabOverview, tabContext);
  window.DashboardTabs?.eda?.mount(el.tabEda, tabContext);
  window.DashboardTabs?.modeling?.mount(el.tabModeling, tabContext);
  window.DashboardTabs?.network?.mount(el.tabNetwork, tabContext);
  window.DashboardTabs?.simulation?.mount(el.tabSimulation, tabContext);

  bindEvents();
  renderAll();
  triggerPanelAnimation(state.activeTab);
})();
