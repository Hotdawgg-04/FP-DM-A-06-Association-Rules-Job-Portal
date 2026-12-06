(() => {
  "use strict";

  window.DashboardTabs = window.DashboardTabs || {};

  const TEMPLATE = `
    <h2 id="tab-overview-heading" class="sr-only">Overview dan Funnel Data</h2>

    <!-- Active Search/Filter Banner (only visible when user searches a skill or selects a specific segment) -->
    <div class="filter-banner" id="overviewFilterBanner" hidden>
      <div class="filter-banner-text" id="overviewFilterText"></div>
      <button type="button" class="filter-banner-reset" id="resetFilterBtn">Reset Filter</button>
    </div>

    <!-- Row 1: 4 KPI Cards -->
    <div class="kpi-grid">
      <article class="kpi-card">
        <div class="kpi-head">
          <span class="kpi-label kpi-accent-blue">TOTAL DATA MENTAH</span>
          <span class="kpi-badge badge-blue" id="kpi1Badge">11 Portal + API</span>
        </div>
        <div class="kpi-value" id="kpi1Value">13.621</div>
        <p class="kpi-caption" id="kpi1Caption">Gabungan scraping utama, ekspansi IT &amp; API</p>
      </article>

      <article class="kpi-card">
        <div class="kpi-head">
          <span class="kpi-label kpi-accent-teal">TRANSAKSI VALID BERSIH</span>
          <span class="kpi-badge badge-teal" id="kpi2Badge">23,3% Retensi</span>
        </div>
        <div class="kpi-value" id="kpi2Value">3.172</div>
        <p class="kpi-caption" id="kpi2Caption">Lowongan All-IT Indonesia (&gt;= 1 skill valid)</p>
      </article>

      <article class="kpi-card">
        <div class="kpi-head">
          <span class="kpi-label kpi-accent-sky">TAKSONOMI SKILL KANONIK</span>
          <span class="kpi-badge badge-green" id="kpi3Badge">Avg 7,49 / job</span>
        </div>
        <div class="kpi-value" id="kpi3Value">152</div>
        <p class="kpi-caption" id="kpi3Caption">Median 6,0 skill per lowongan kerja IT</p>
      </article>

      <article class="kpi-card">
        <div class="kpi-head">
          <span class="kpi-label kpi-accent-purple">STRONG ASSOCIATION RULES</span>
          <span class="kpi-badge badge-purple" id="kpi4Badge">541 Cross-Domain</span>
        </div>
        <div class="kpi-value" id="kpi4Value">1.178</div>
        <p class="kpi-caption" id="kpi4Caption">Apriori min_sup=0.02, Conf&gt;=50%, Lift&gt;1</p>
      </article>
    </div>

    <!-- Row 2: Two-Column Split -->
    <div class="split-grid">
      <article class="card">
        <header class="card-header">
          <h3 class="card-title" id="funnelTitle">Data Reduction Funnel (Tahap 01 -&gt; 04b)</h3>
          <p class="card-subtitle" id="funnelSubtitle">Penyaringan berlapis deduplikasi lintas portal, filter wilayah Indonesia &amp; ekstraksi kamus skill kanonik</p>
        </header>
        <div class="funnel-list" id="funnelList"></div>
        <div class="callout-note" id="funnelCallout">
          Eliminasi terbesar terjadi pada penyaringan non-IT umum (9.131 -&gt; 3.363) dan penghapusan 4.395 duplikat lintas aggregator.
        </div>
      </article>

      <article class="card">
        <header class="card-header">
          <h3 class="card-title" id="clusterTitle">Proporsi 7 Rumpun Profesi IT &amp; Sumber Portal</h3>
          <p class="card-subtitle" id="clusterSubtitle">Distribusi 3.172 transaksi bersih berdasarkan rumpun jabatan &amp; 11 portal kerja</p>
        </header>
        <div class="cluster-list" id="clusterList"></div>
        <div class="portal-section">
          <h4 class="portal-heading" id="portalHeading">KONTRIBUSI 11 PORTAL LOWONGAN BERSIH (N = 3.172)</h4>
          <div class="portal-chips" id="portalChips"></div>
        </div>
      </article>
    </div>

    <!-- Row 3: Full-Width Comparison Matrix -->
    <article class="card matrix-card">
      <header class="card-header">
        <h3 class="card-title">Matriks Komparasi Ekosistem: Jalur A (Fokus SE &amp; Data Science) vs Jalur B (All-IT / ICT 7 Rumpun)</h3>
        <p class="card-subtitle">Pengguna dapat berpindah jalur kapan saja melalui panel kontrol sebelah kiri (Sidebar Global)</p>
      </header>
      <div class="table-responsive">
        <table class="comparison-table" id="comparisonTable">
          <thead>
            <tr>
              <th>DIMENSI EVALUASI</th>
              <th data-col-track="A">JALUR A — FOKUS SE &amp; DATA SCIENCE (03–05)</th>
              <th data-col-track="B" class="is-highlighted">JALUR B — EKOSISTEM ALL-IT / ICT 7 RUMPUN (03b–05b)</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td class="dim-cell">Cakupan Rumpun Profesi</td>
              <td data-col-track="A">2 Rumpun Spesialis (SE: 1.375, DS: 303, Irisan: 8)</td>
              <td data-col-track="B" class="is-highlighted">7 Rumpun Lengkap (SE, Support, PM/BA, DS, Cyber, Infra, UI/UX)</td>
            </tr>
            <tr>
              <td class="dim-cell">Volume Data Mentah -&gt; Valid</td>
              <td data-col-track="A">11.287 baris raw -&gt; 1.686 transaksi bersih (14,9%)</td>
              <td data-col-track="B" class="is-highlighted">13.621 baris raw -&gt; 3.172 transaksi bersih (+88,1% populasi)</td>
            </tr>
            <tr>
              <td class="dim-cell">Dimensi Matriks Transaksi</td>
              <td data-col-track="A">1.686 &times; 109 skill kanonik (Rata-rata 8,73 skill/lowongan)</td>
              <td data-col-track="B" class="is-highlighted">3.172 &times; 152 skill kanonik (Rata-rata 7,49 &bull; Median 6,0 skill)</td>
            </tr>
            <tr>
              <td class="dim-cell">Skenario Parameter Apriori</td>
              <td data-col-track="A">min_sup=0.03 (ALL/SE), 0.05 (DS), max_len=3</td>
              <td data-col-track="B" class="is-highlighted">min_sup=0.02 (ALL), 0.03 (SE/Infra/PM), 0.05 (DS/Cyber)</td>
            </tr>
            <tr>
              <td class="dim-cell">Output Frequent Itemsets &amp; Rules</td>
              <td data-col-track="A">1.238 itemsets &bull; 1.602 Strong Rules &bull; 1.117 Niche Rules</td>
              <td data-col-track="B" class="is-highlighted">997 itemsets &bull; 1.178 Strong Rules (541 lintas domain) &bull; 1.066 Niche</td>
            </tr>
          </tbody>
        </table>
      </div>
    </article>
  `;

  let refs = {};

  function mount(container, ctx) {
    container.innerHTML = TEMPLATE;
    refs = {
      overviewFilterBanner: container.querySelector("#overviewFilterBanner"),
      overviewFilterText: container.querySelector("#overviewFilterText"),
      resetFilterBtn: container.querySelector("#resetFilterBtn"),
      kpi1Badge: container.querySelector("#kpi1Badge"),
      kpi1Value: container.querySelector("#kpi1Value"),
      kpi1Caption: container.querySelector("#kpi1Caption"),
      kpi2Badge: container.querySelector("#kpi2Badge"),
      kpi2Value: container.querySelector("#kpi2Value"),
      kpi2Caption: container.querySelector("#kpi2Caption"),
      kpi3Badge: container.querySelector("#kpi3Badge"),
      kpi3Value: container.querySelector("#kpi3Value"),
      kpi3Caption: container.querySelector("#kpi3Caption"),
      kpi4Badge: container.querySelector("#kpi4Badge"),
      kpi4Value: container.querySelector("#kpi4Value"),
      kpi4Caption: container.querySelector("#kpi4Caption"),
      funnelTitle: container.querySelector("#funnelTitle"),
      funnelSubtitle: container.querySelector("#funnelSubtitle"),
      funnelList: container.querySelector("#funnelList"),
      funnelCallout: container.querySelector("#funnelCallout"),
      clusterTitle: container.querySelector("#clusterTitle"),
      clusterSubtitle: container.querySelector("#clusterSubtitle"),
      clusterList: container.querySelector("#clusterList"),
      portalHeading: container.querySelector("#portalHeading"),
      portalChips: container.querySelector("#portalChips"),
      comparisonTable: container.querySelector("#comparisonTable")
    };

    refs.resetFilterBtn.addEventListener("click", () => ctx.resetSidebarFilters());

    refs.clusterList.addEventListener("click", (e) => {
      const row = e.target.closest("[data-cluster-seg]");
      if (!row) return;
      ctx.toggleSegment(row.dataset.clusterSeg);
    });
  }

  function render(ctx) {
    if (!refs.kpi1Value) return;
    const { state, TRACKS, formatIntID, formatPctID, computeDynamicRuleMetrics } = ctx;
    const track = TRACKS[state.track];
    const ruleMetrics = computeDynamicRuleMetrics();

    const hasFilter = state.segment !== "ALL" || state.searchQuery.trim() !== "" || state.crossDomainOnly;
    refs.overviewFilterBanner.hidden = !hasFilter;
    if (hasFilter) {
      const parts = [];
      if (state.segment !== "ALL") parts.push(`Segmen: <strong>${state.segment}</strong>`);
      if (state.crossDomainOnly) parts.push("<strong>Hanya Cross-Domain</strong>");
      if (state.searchQuery.trim()) parts.push(`Pencarian Skill: <strong>"${state.searchQuery.trim()}"</strong>`);
      refs.overviewFilterText.innerHTML = `Filter aktif — ${parts.join(" • ")}`;
    }

    refs.kpi1Badge.textContent = track.kpis.rawBadge;
    refs.kpi1Value.textContent = formatIntID(track.totalRaw);
    refs.kpi1Caption.textContent = track.kpis.rawCaption;

    refs.kpi2Badge.textContent = track.kpis.validBadge;
    refs.kpi2Value.textContent = formatIntID(track.validTx);
    refs.kpi2Caption.textContent = track.kpis.validCaption;

    refs.kpi3Badge.textContent = track.kpis.skillBadge;
    refs.kpi3Value.textContent = formatIntID(track.skillsCount);
    refs.kpi3Caption.textContent = track.kpis.skillCaption;

    refs.kpi4Badge.textContent = `${formatIntID(ruleMetrics.crossDomain)} Cross-Domain`;
    refs.kpi4Value.textContent = formatIntID(ruleMetrics.total);
    refs.kpi4Caption.textContent =
      `Apriori min_sup=${state.minSupport.toFixed(2)}, Conf>=${Math.round(state.minConfidence * 100)}%, Lift>${state.minLift.toFixed(2).replace(/\.00$/, "")}`;

    refs.funnelTitle.textContent = track.funnelTitle;
    refs.funnelSubtitle.textContent = track.funnelSubtitle;
    refs.funnelList.innerHTML = track.funnel
      .map((step) => `
        <div class="funnel-row">
          <div class="funnel-label" title="${step.label}">${step.label}</div>
          <div class="bar-track">
            <div class="bar-fill" style="width: ${step.pct}%; background: ${step.color};"></div>
          </div>
          <div class="funnel-metric">${formatIntID(step.count)} <span>(${step.pct === 100 ? "100%" : formatPctID(step.pct)})</span></div>
        </div>
      `)
      .join("");
    refs.funnelCallout.textContent = track.funnelCallout;

    refs.clusterTitle.textContent = track.clusterTitle;
    refs.clusterSubtitle.textContent = track.clusterSubtitle;
    refs.clusterList.innerHTML = track.clusters
      .map((c) => {
        const selected = state.segment !== "ALL" && state.segment === c.segId ? "is-selected" : "";
        return `
          <div class="cluster-row ${selected}" data-cluster-seg="${c.segId}" title="Klik untuk filter segmen ${c.segId}">
            <div class="cluster-label">${c.label}</div>
            <div class="bar-track">
              <div class="bar-fill" style="width: ${Math.max(c.pct * 1.9, 4)}%; background: ${c.color};"></div>
            </div>
            <div class="funnel-metric">${formatIntID(c.count)} <span>(${formatPctID(c.pct)})</span></div>
          </div>
        `;
      })
      .join("");

    refs.portalHeading.textContent = track.portalHeading;
    refs.portalChips.innerHTML = track.portals
      .map((p) => `
        <span class="portal-chip tone-${p.tone}">
          <span class="dot" aria-hidden="true"></span>
          <span>${p.name} • ${formatIntID(p.count)}</span>
        </span>
      `)
      .join("");

    refs.comparisonTable.querySelectorAll("[data-col-track]").forEach((cell) => {
      cell.classList.toggle("is-highlighted", cell.dataset.colTrack === state.track);
    });
  }

  window.DashboardTabs.overview = { mount, render };
})();
