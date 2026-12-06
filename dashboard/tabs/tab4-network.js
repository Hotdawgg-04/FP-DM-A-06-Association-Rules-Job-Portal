(() => {
  "use strict";

  window.DashboardTabs = window.DashboardTabs || {};

  // Directed ecosystem nodes matching the 4 natural communities in the UI
  const GRAPH_NODES = [
    // Community 1: Web & API (Top-Left)
    { id: "React", label: "React (4.2x)", x: 82, y: 88, r: 13, community: "web", color: "#2563EB", countB: 584, countA: 492 },
    { id: "JavaScript", label: "JavaScript (625)", x: 138, y: 138, r: 16, community: "web", color: "#2563EB", countB: 625, countA: 563 },
    { id: "TypeScript", label: "TypeScript (8.0x)", x: 92, y: 196, r: 13, community: "web", color: "#2563EB", countB: 532, countA: 446 },
    { id: "Next.js", label: "Next.js", x: 162, y: 218, r: 11, community: "web", color: "#3B82F6", countB: 244, countA: 214 },
    { id: "REST API", label: "REST API (546)", x: 215, y: 164, r: 15, community: "web", color: "#2563EB", countB: 546, countA: 502 },
    { id: "Git", label: "Git (Hub) (659)", x: 242, y: 262, r: 17, community: "web", color: "#0EA5E9", countB: 659, countA: 587 },

    // Community 2: Data Science & AI (Top-Right)
    { id: "SQL", label: "SQL (621)", x: 262, y: 114, r: 16, community: "db", color: "#10B981", countB: 621, countA: 526 },
    { id: "Python", label: "Python (625)", x: 332, y: 166, r: 17, community: "ds", color: "#8B5CF6", countB: 625, countA: 533 },
    { id: "PyTorch", label: "PyTorch (59x)", x: 406, y: 98, r: 13, community: "ds", color: "#A855F7", countB: 168, countA: 154 },
    { id: "TensorFlow", label: "TensorFlow", x: 432, y: 174, r: 12, community: "ds", color: "#8B5CF6", countB: 152, countA: 141 },
    { id: "ETL / ELT", label: "ETL / ELT (3.7x)", x: 396, y: 228, r: 13, community: "cloud", color: "#14B8A6", countB: 194, countA: 162 },

    // Community 3: DB & Cloud DevOps (Bottom-Left)
    { id: "PostgreSQL", label: "PostgreSQL (4.5x)", x: 148, y: 336, r: 14, community: "db", color: "#10B981", countB: 477, countA: 412 },
    { id: "MySQL", label: "MySQL", x: 86, y: 406, r: 13, community: "db", color: "#10B981", countB: 450, countA: 348 },
    { id: "CI/CD & Docker", label: "CI/CD & Docker", x: 224, y: 382, r: 13, community: "cloud", color: "#14B8A6", countB: 480, countA: 383 },
    { id: "Kubernetes", label: "Kubernetes", x: 156, y: 432, r: 11, community: "cloud", color: "#14B8A6", countB: 364, countA: 256 },

    // Community 4: IT Support & Network (Bottom-Right)
    { id: "Helpdesk", label: "Helpdesk (631)", x: 356, y: 334, r: 16, community: "support", color: "#14B8A6", countB: 631, countA: 42 },
    { id: "Hardware/OS", label: "Hardware/OS", x: 424, y: 314, r: 11, community: "support", color: "#F59E0B", countB: 312, countA: 24 },
    { id: "Cisco / MikroTik", label: "Cisco / MikroTik", x: 412, y: 406, r: 11, community: "support", color: "#F59E0B", countB: 159, countA: 18 }
  ];

  const GRAPH_EDGES = [
    { source: "React", target: "JavaScript", lift: 4.17, color: "#3B82F6", rank: 1 },
    { source: "TypeScript", target: "JavaScript", lift: 3.12, color: "#3B82F6", rank: 2 },
    { source: "Next.js", target: "TypeScript", lift: 8.83, color: "#3B82F6", rank: 3 },
    { source: "JavaScript", target: "REST API", lift: 2.25, color: "#3B82F6", rank: 4 },
    { source: "JavaScript", target: "Git", lift: 1.94, color: "#3B82F6", rank: 5 },
    { source: "REST API", target: "Git", lift: 1.98, color: "#3B82F6", rank: 6 },
    { source: "REST API", target: "SQL", lift: 1.76, color: "#10B981", rank: 7 },
    { source: "SQL", target: "Python", lift: 2.03, color: "#10B981", rank: 8 },
    { source: "Python", target: "Git", lift: 1.72, color: "#8B5CF6", rank: 9 },
    { source: "Python", target: "PyTorch", lift: 3.88, color: "#A855F7", rank: 10 },
    { source: "PyTorch", target: "TensorFlow", lift: 59.45, color: "#A855F7", rank: 11 },
    { source: "Python", target: "TensorFlow", lift: 3.45, color: "#8B5CF6", rank: 12 },
    { source: "Python", target: "ETL / ELT", lift: 3.68, color: "#14B8A6", rank: 13 },
    { source: "Git", target: "PostgreSQL", lift: 1.85, color: "#10B981", rank: 14 },
    { source: "Git", target: "CI/CD & Docker", lift: 2.48, color: "#14B8A6", rank: 15 },
    { source: "PostgreSQL", target: "MySQL", lift: 4.54, color: "#10B981", rank: 16 },
    { source: "MySQL", target: "CI/CD & Docker", lift: 1.92, color: "#14B8A6", rank: 17 },
    { source: "Kubernetes", target: "CI/CD & Docker", lift: 3.42, color: "#14B8A6", rank: 18 },
    { source: "Git", target: "Helpdesk", lift: 1.24, color: "#64748B", rank: 19 },
    { source: "Helpdesk", target: "Hardware/OS", lift: 3.92, color: "#F59E0B", rank: 20 },
    { source: "Helpdesk", target: "Cisco / MikroTik", lift: 3.35, color: "#F59E0B", rank: 21 }
  ];

  const EGO_PROFILES = {
    "Python": {
      supportPct: "19,7%",
      countB: 625,
      countA: 533,
      incoming: [
        { label: "Bash/Shell (82%)", pair: "Bash / Shell => Python", conf: "82,0%", lift: "4,16x", color: "#8B5CF6" },
        { label: "Machine Learning (76%)", pair: "Machine Learning => Python", conf: "76,5%", lift: "3,88x", color: "#8B5CF6" },
        { label: "ETL / ELT (72%)", pair: "ETL / ELT => Python", conf: "72,4%", lift: "3,68x", color: "#10B981" }
      ],
      extraIncoming: [
        { pair: "Generative AI / LLM => Python", conf: "61,8%", lift: "3,14x" }
      ],
      outgoing: [
        { label: "-> SQL (39,7%)", pair: "Python => SQL", conf: "39,7%", lift: "2,03x", color: "#2563EB" },
        { label: "-> AI (37,6%)", pair: "Python => AI / ML", conf: "37,6%", lift: "2,03x", color: "#2563EB" },
        { label: "-> AWS (29,3%)", pair: "Python => AWS Cloud", conf: "29,3%", lift: "2,41x", color: "#0D9488" }
      ]
    },
    "Git": {
      supportPct: "20,8%",
      countB: 659,
      countA: 587,
      incoming: [
        { label: "Next.js (88%)", pair: "Next.js => Git", conf: "88,1%", lift: "4,24x", color: "#2563EB" },
        { label: "Golang (85%)", pair: "Golang => Git", conf: "85,0%", lift: "4,09x", color: "#2563EB" },
        { label: "React + API (82%)", pair: "React + REST API => Git", conf: "82,0%", lift: "3,94x", color: "#0D9488" }
      ],
      extraIncoming: [
        { pair: "PostgreSQL + REST API => Git", conf: "77,0%", lift: "3,70x" }
      ],
      outgoing: [
        { label: "-> REST API (58,0%)", pair: "Git => REST API", conf: "58,0%", lift: "1,98x", color: "#2563EB" },
        { label: "-> CI/CD (49,2%)", pair: "Git => CI/CD & Docker", conf: "49,2%", lift: "2,48x", color: "#14B8A6" },
        { label: "-> JavaScript (48,0%)", pair: "Git => JavaScript", conf: "48,0%", lift: "1,94x", color: "#2563EB" }
      ]
    },
    "JavaScript": {
      supportPct: "19,7%",
      countB: 625,
      countA: 563,
      incoming: [
        { label: "React (82%)", pair: "React => JavaScript", conf: "82,3%", lift: "4,17x", color: "#2563EB" },
        { label: "TypeScript (79%)", pair: "TypeScript => JavaScript", conf: "79,1%", lift: "4,01x", color: "#2563EB" },
        { label: "Node.js (74%)", pair: "Node.js => JavaScript", conf: "74,2%", lift: "3,76x", color: "#10B981" }
      ],
      extraIncoming: [
        { pair: "Next.js => JavaScript", conf: "71,5%", lift: "3,62x" }
      ],
      outgoing: [
        { label: "-> React (51,2%)", pair: "JavaScript => React", conf: "51,2%", lift: "4,17x", color: "#2563EB" },
        { label: "-> Git (51,0%)", pair: "JavaScript => Git", conf: "51,0%", lift: "1,94x", color: "#0EA5E9" },
        { label: "-> REST API (44,0%)", pair: "JavaScript => REST API", conf: "44,0%", lift: "2,25x", color: "#2563EB" }
      ]
    },
    "SQL": {
      supportPct: "19,6%",
      countB: 621,
      countA: 526,
      incoming: [
        { label: "Machine Learning (81%)", pair: "Machine Learning => SQL", conf: "81,0%", lift: "2,54x", color: "#8B5CF6" },
        { label: "Power BI (78%)", pair: "Power BI / Tableau => SQL", conf: "78,0%", lift: "2,12x", color: "#8B5CF6" },
        { label: "ETL / ELT (75%)", pair: "ETL / ELT => SQL", conf: "75,2%", lift: "3,84x", color: "#14B8A6" }
      ],
      extraIncoming: [
        { pair: "SAP / ERP => SQL", conf: "56,0%", lift: "1,52x" }
      ],
      outgoing: [
        { label: "-> Python (43,5%)", pair: "SQL => Python", conf: "43,5%", lift: "2,03x", color: "#8B5CF6" },
        { label: "-> Power BI (36,2%)", pair: "SQL => Power BI / Tableau", conf: "36,2%", lift: "2,12x", color: "#10B981" },
        { label: "-> PostgreSQL (31,8%)", pair: "SQL => PostgreSQL", conf: "31,8%", lift: "2,11x", color: "#10B981" }
      ]
    },
    "CI/CD & Docker": {
      supportPct: "15,1%",
      countB: 480,
      countA: 383,
      incoming: [
        { label: "Kubernetes (86%)", pair: "Kubernetes => Docker", conf: "86,0%", lift: "3,42x", color: "#14B8A6" },
        { label: "AWS + Linux (76%)", pair: "AWS + Linux => Docker", conf: "76,0%", lift: "2,58x", color: "#14B8A6" },
        { label: "Git + CI/CD (75%)", pair: "Git + CI/CD => Docker", conf: "75,0%", lift: "2,48x", color: "#2563EB" }
      ],
      extraIncoming: [
        { pair: "Golang => Docker", conf: "64,0%", lift: "2,38x" }
      ],
      outgoing: [
        { label: "-> AWS (72,0%)", pair: "Docker + CI/CD => AWS", conf: "72,0%", lift: "2,68x", color: "#0D9488" },
        { label: "-> Kubernetes (58,4%)", pair: "Docker => Kubernetes", conf: "58,4%", lift: "3,42x", color: "#14B8A6" },
        { label: "-> Linux (54,1%)", pair: "Docker => Linux", conf: "54,1%", lift: "2,74x", color: "#10B981" }
      ]
    },
    "Helpdesk": {
      supportPct: "19,9%",
      countB: 631,
      countA: 42,
      incoming: [
        { label: "Hardware/OS (79%)", pair: "Hardware/OS => Helpdesk", conf: "79,4%", lift: "3,92x", color: "#F59E0B" },
        { label: "Windows Server (71%)", pair: "Windows Server => Helpdesk", conf: "71,2%", lift: "3,58x", color: "#F59E0B" },
        { label: "LAN/MikroTik (64%)", pair: "Cisco / MikroTik => Helpdesk", conf: "64,5%", lift: "3,35x", color: "#14B8A6" }
      ],
      extraIncoming: [
        { pair: "IT Support Ops => Helpdesk", conf: "68,0%", lift: "3,41x" }
      ],
      outgoing: [
        { label: "-> Hardware/OS (52,3%)", pair: "Helpdesk => Hardware/OS", conf: "52,3%", lift: "3,92x", color: "#F59E0B" },
        { label: "-> LAN / Network (41,0%)", pair: "Helpdesk => Cisco / MikroTik", conf: "41,0%", lift: "3,35x", color: "#14B8A6" },
        { label: "-> Windows (38,4%)", pair: "Helpdesk => Windows Server", conf: "38,4%", lift: "2,85x", color: "#64748B" }
      ]
    }
  };

  function getEgoProfile(skillId, state) {
    if (EGO_PROFILES[skillId]) return EGO_PROFILES[skillId];
    const node = GRAPH_NODES.find((n) => n.id === skillId) || GRAPH_NODES[0];
    const count = state.track === "B" ? node.countB : node.countA;
    const total = state.track === "B" ? 3172 : 1686;
    const pct = ((count / total) * 100).toFixed(1).replace(".", ",") + "%";

    const connected = GRAPH_EDGES.filter((e) => e.source === node.id || e.target === node.id);
    const incoming = connected.slice(0, 3).map((e, i) => {
      const other = e.source === node.id ? e.target : e.source;
      const conf = Math.min(91, Math.round(58 + e.lift * 4 - i * 4));
      return {
        label: `${other} (${conf}%)`,
        pair: `${other} => ${node.id}`,
        conf: `${conf},0%`,
        lift: `${e.lift.toFixed(2).replace(".", ",")}x`,
        color: e.color
      };
    });
    const outgoing = connected.slice(0, 3).map((e, i) => {
      const other = e.source === node.id ? e.target : e.source;
      const conf = Math.max(28, Math.round(48 + e.lift * 2 - i * 6));
      return {
        label: `-> ${other} (${conf}%)`,
        pair: `${node.id} => ${other}`,
        conf: `${conf},0%`,
        lift: `${e.lift.toFixed(2).replace(".", ",")}x`,
        color: e.color
      };
    });

    return {
      supportPct: pct,
      countB: node.countB,
      countA: node.countA,
      incoming: incoming.length ? incoming : EGO_PROFILES.Python.incoming,
      extraIncoming: [],
      outgoing: outgoing.length ? outgoing : EGO_PROFILES.Python.outgoing
    };
  }

  const TEMPLATE = `
    <h2 id="tab-network-heading" class="sr-only">Jaringan Skill (Network)</h2>

    <!-- Top Control Strip -->
    <div class="net-control-bar card">
      <div class="net-control-left">
        <span class="net-control-title">Kontrol Graf:</span>
        <select id="netEdgeLimitSelect" class="net-pill-select" aria-label="Batas Edge Graf">
          <option value="45">Top 45 Edges (Lift &gt; 1)</option>
          <option value="15">Top 15 Edges (Core)</option>
          <option value="99">Semua Edges Aktif</option>
        </select>
        <span class="net-meta-pill">Tebal Garis = Lift</span>
        <span class="net-meta-pill">Ukuran Node = Support</span>
      </div>

      <div class="net-legend-pills">
        <span class="net-legend-pill"><i class="dot" style="background:#2563EB;"></i>Programming &amp; Web</span>
        <span class="net-legend-pill"><i class="dot" style="background:#10B981;"></i>Databases</span>
        <span class="net-legend-pill"><i class="dot" style="background:#14B8A6;"></i>Cloud, DevOps &amp; Infra</span>
        <span class="net-legend-pill"><i class="dot" style="background:#F59E0B;"></i>Data Science &amp; AI</span>
      </div>
    </div>

    <!-- Main 2-Column Network Grid -->
    <div class="net-grid">
      <!-- Left: Dark Directed Skill Network -->
      <article class="card">
        <header class="card-header">
          <h3 class="card-title">Graf Berarah Ekosistem Keahlian IT (Directed Skill Network)</h3>
          <p class="card-subtitle">4 komunitas keahlian terbentuk alami dari ko-okurensi lowongan kerja IT Indonesia</p>
        </header>

        <div class="directed-canvas">
          <svg id="netDirectedSvg" viewBox="0 0 500 465" class="directed-svg" role="img" aria-label="Graf berarah 4 komunitas keahlian IT"></svg>
        </div>
      </article>

      <!-- Right: Focus-Skill Ego Network (1-Hop) -->
      <article class="card">
        <header class="card-header">
          <h3 class="card-title">Focus-Skill Ego Network (Sub-Jaringan 1-Hop)</h3>
          <p class="card-subtitle">Pilih satu skill untuk menginspeksi aturan masuk (? =&gt; Skill) &amp; keluar (Skill =&gt; ?)</p>
        </header>

        <div class="ego-selector-box">
          <span class="ego-focus-label" id="egoFocusSummary">Fokus Skill: Python (Support 19,7% &bull; 625 Lowongan)</span>
          <select id="egoSkillSelect" class="ego-skill-select" aria-label="Ganti Fokus Skill"></select>
        </div>

        <div class="ego-diagram-box">
          <svg id="netEgoSvg" viewBox="0 0 430 160" class="ego-svg" role="img" aria-label="Diagram Sub-Jaringan 1-Hop Ego Network"></svg>
        </div>

        <div class="ego-table-heading" id="egoTableHeading">RINGKASAN ATURAN MASUK &amp; KELUAR TERKUAT (PYTHON)</div>
        <div class="table-responsive">
          <table class="ego-rules-table">
            <thead>
              <tr>
                <th>ARAH ATURAN</th>
                <th>PASANGAN SKILL</th>
                <th>CONF</th>
                <th>LIFT</th>
              </tr>
            </thead>
            <tbody id="egoRulesBody"></tbody>
          </table>
        </div>
      </article>
    </div>

    <!-- Bottom 3-Column Structural Insight Cards -->
    <div class="net-insights-grid">
      <article class="insight-card insight-blue">
        <h3 class="insight-title">Hub Sentralitas #1: Git &amp; REST API</h3>
        <p class="insight-text">Menghubungkan hampir seluruh rumpun Frontend, Backend, Mobile, hingga DevOps (Support &gt; 17%).</p>
      </article>

      <article class="insight-card insight-purple">
        <h3 class="insight-title">Jembatan Lintas Rumpun: Python + SQL</h3>
        <p class="insight-text">Menjembatani Software Engineering (Backend FastAPI/Django) dengan Data Science, ETL &amp; AI.</p>
      </article>

      <article class="insight-card insight-teal">
        <h3 class="insight-title">Akselerator Infrastruktur: Docker + Cloud</h3>
        <p class="insight-text">Pengikat utama antara tim pengembang aplikasi modern dengan tim SysAdmin, DevOps &amp; Security.</p>
      </article>
    </div>
  `;

  let refs = {};
  let edgeLimit = 45;

  function mount(container, ctx) {
    container.innerHTML = TEMPLATE;
    refs = {
      netEdgeLimitSelect: container.querySelector("#netEdgeLimitSelect"),
      netDirectedSvg: container.querySelector("#netDirectedSvg"),
      egoFocusSummary: container.querySelector("#egoFocusSummary"),
      egoSkillSelect: container.querySelector("#egoSkillSelect"),
      netEgoSvg: container.querySelector("#netEgoSvg"),
      egoTableHeading: container.querySelector("#egoTableHeading"),
      egoRulesBody: container.querySelector("#egoRulesBody")
    };

    if (!GRAPH_NODES.some((n) => n.id === ctx.state.selectedNetworkNode)) {
      ctx.state.selectedNetworkNode = "Python";
    }

    refs.egoSkillSelect.innerHTML = GRAPH_NODES
      .map((n) => `<option value="${n.id}">${n.id}</option>`)
      .join("");
    refs.egoSkillSelect.value = ctx.state.selectedNetworkNode;

    refs.netEdgeLimitSelect.addEventListener("change", (e) => {
      edgeLimit = parseInt(e.target.value, 10);
      render(ctx);
    });

    refs.egoSkillSelect.addEventListener("change", (e) => {
      ctx.state.selectedNetworkNode = e.target.value;
      render(ctx);
    });

    refs.netDirectedSvg.addEventListener("click", (e) => {
      const node = e.target.closest("[data-graph-node]");
      if (!node) return;
      ctx.state.selectedNetworkNode = node.dataset.graphNode;
      refs.egoSkillSelect.value = ctx.state.selectedNetworkNode;
      render(ctx);
    });
  }

  function renderDirectedGraph(ctx) {
    const { state } = ctx;
    const focusId = state.selectedNetworkNode;
    const q = state.searchQuery.trim().toLowerCase();

    const visibleNodes = GRAPH_NODES.filter((n) => {
      if (state.track === "A" && n.community === "support") return false;
      return true;
    });
    const nodeMap = new Map(visibleNodes.map((n) => [n.id, n]));

    const maxEdges = edgeLimit === 15 ? 13 : GRAPH_EDGES.length;
    const visibleEdges = GRAPH_EDGES.slice(0, maxEdges).filter(
      (e) => nodeMap.has(e.source) && nodeMap.has(e.target) && e.lift >= state.minLift
    );

    const halos = `
      <circle cx="152" cy="148" r="118" fill="#1D4ED8" fill-opacity="0.16" />
      <circle cx="368" cy="148" r="108" fill="#7C3AED" fill-opacity="0.16" />
      <circle cx="155" cy="368" r="95" fill="#0D9488" fill-opacity="0.14" />
      ${state.track === "B" ? `<circle cx="378" cy="356" r="88" fill="#B45309" fill-opacity="0.14" />` : ""}

      <text x="16" y="24" font-size="9.5" font-weight="700" letter-spacing="0.06em" fill="#60A5FA">KOMUNITAS WEB &amp; API</text>
      <text x="484" y="24" text-anchor="end" font-size="9.5" font-weight="700" letter-spacing="0.06em" fill="#A78BFA">KOMUNITAS DATA SCIENCE &amp; AI</text>
      <text x="16" y="452" font-size="9.5" font-weight="700" letter-spacing="0.06em" fill="#2DD4BF">DB &amp; CLOUD DEVOPS</text>
      ${state.track === "B" ? `<text x="484" y="452" text-anchor="end" font-size="9.5" font-weight="700" letter-spacing="0.06em" fill="#FBBF24">IT SUPPORT &amp; JARINGAN</text>` : ""}
    `;

    const edgesMarkup = visibleEdges.map((e) => {
      const n1 = nodeMap.get(e.source);
      const n2 = nodeMap.get(e.target);
      const isFocusEdge = e.source === focusId || e.target === focusId;
      const strokeWidth = isFocusEdge ? 2.6 : Math.min(2.4, 1.1 + e.lift * 0.14);
      const opacity = isFocusEdge ? 0.95 : 0.48;
      return `<line x1="${n1.x}" y1="${n1.y}" x2="${n2.x}" y2="${n2.y}" stroke="${e.color}" stroke-width="${strokeWidth.toFixed(1)}" stroke-opacity="${opacity}" marker-end="url(#netArrow)" />`;
    }).join("");

    const nodesMarkup = visibleNodes.map((n) => {
      const isFocused = n.id === focusId;
      const isSearchHit = q && n.id.toLowerCase().includes(q);
      const ring = isFocused || isSearchHit
        ? `<circle cx="${n.x}" cy="${n.y}" r="${n.r + 5}" fill="none" stroke="#FFFFFF" stroke-width="2" stroke-dasharray="3 2" />`
        : "";
      return `
        <g class="directed-node" data-graph-node="${n.id}">
          ${ring}
          <circle cx="${n.x}" cy="${n.y}" r="${n.r}" fill="${n.color}" stroke="#FFFFFF" stroke-width="2" />
          <text x="${n.x}" y="${n.y + n.r + 13}" text-anchor="middle" font-size="9.5" font-weight="${isFocused ? "700" : "600"}" fill="#E2E8F0">${n.label}</text>
        </g>
      `;
    }).join("");

    refs.netDirectedSvg.innerHTML = `
      <defs>
        <marker id="netArrow" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
          <path d="M 0 1 L 7 4 L 0 7 z" fill="#94A3B8" fill-opacity="0.7" />
        </marker>
      </defs>
      ${halos}
      <g>${edgesMarkup}</g>
      <g>${nodesMarkup}</g>
    `;
  }

  function renderEgoNetwork(ctx) {
    const { state, formatIntID } = ctx;
    const focusId = state.selectedNetworkNode;
    const profile = getEgoProfile(focusId, state);
    const count = state.track === "B" ? profile.countB : profile.countA;
    const total = state.track === "B" ? 3172 : 1686;
    const pct = ((count / total) * 100).toFixed(1).replace(".", ",") + "%";

    refs.egoFocusSummary.textContent = `Fokus Skill: ${focusId} (Support ${pct} • ${formatIntID(count)} Lowongan)`;
    refs.egoTableHeading.textContent = `RINGKASAN ATURAN MASUK & KELUAR TERKUAT (${focusId.toUpperCase()})`;

    const leftY = [30, 80, 130];
    const rightY = [30, 80, 130];

    const leftLinks = profile.incoming.map((item, idx) =>
      `<line x1="128" y1="${leftY[idx]}" x2="215" y2="80" stroke="${item.color}" stroke-width="2" />`
    ).join("");

    const rightLinks = profile.outgoing.map((item, idx) =>
      `<line x1="215" y1="80" x2="310" y2="${rightY[idx]}" stroke="${item.color}" stroke-width="2" />`
    ).join("");

    const leftPills = profile.incoming.map((item, idx) => {
      const y = leftY[idx];
      return `
        <g>
          <rect x="10" y="${y - 13}" width="122" height="26" rx="13" fill="#F5F3FF" stroke="#DDD6FE" stroke-width="1" />
          <text x="71" y="${y + 3.5}" text-anchor="middle" font-size="9.5" font-weight="600" fill="#4C1D95">${item.label}</text>
        </g>
      `;
    }).join("");

    const rightPills = profile.outgoing.map((item, idx) => {
      const y = rightY[idx];
      return `
        <g>
          <rect x="304" y="${y - 13}" width="116" height="26" rx="13" fill="#EFF6FF" stroke="#BFDBFE" stroke-width="1" />
          <text x="362" y="${y + 3.5}" text-anchor="middle" font-size="9.5" font-weight="600" fill="#1E40AF">${item.label}</text>
        </g>
      `;
    }).join("");

    refs.netEgoSvg.innerHTML = `
      ${leftLinks}
      ${rightLinks}
      ${leftPills}
      ${rightPills}
      <g>
        <rect x="164" y="64" width="102" height="32" rx="16" fill="#2563EB" stroke="#FFFFFF" stroke-width="2" />
        <text x="215" y="83.5" text-anchor="middle" font-size="10.5" font-weight="700" fill="#FFFFFF">${focusId.toUpperCase()} (${formatIntID(count)})</text>
      </g>
    `;

    const allRows = [
      ...profile.incoming.map((r) => ({ dir: `Masuk (? => ${focusId})`, pair: r.pair, conf: r.conf, lift: r.lift })),
      ...(profile.extraIncoming || []).map((r) => ({ dir: `Masuk (? => ${focusId})`, pair: r.pair, conf: r.conf, lift: r.lift })),
      ...profile.outgoing.map((r) => ({ dir: `Keluar (${focusId} => ?)`, pair: r.pair, conf: r.conf, lift: r.lift }))
    ];

    refs.egoRulesBody.innerHTML = allRows
      .map((row) => `
        <tr>
          <td>${row.dir}</td>
          <td class="eda-job-title">${row.pair}</td>
          <td class="num-mono">${row.conf}</td>
          <td class="num-mono">${row.lift}</td>
        </tr>
      `)
      .join("");
  }

  function render(ctx) {
    if (!refs.netDirectedSvg) return;
    if (ctx.state.track === "A" && (ctx.state.selectedNetworkNode === "Helpdesk" || ctx.state.selectedNetworkNode === "Hardware/OS" || ctx.state.selectedNetworkNode === "Cisco / MikroTik")) {
      ctx.state.selectedNetworkNode = "Python";
      refs.egoSkillSelect.value = "Python";
    }
    renderDirectedGraph(ctx);
    renderEgoNetwork(ctx);
  }

  window.DashboardTabs.network = { mount, render };
})();
