/* Portfolio Data & Interactive Logic — Abinesh Kanna R */

const PORTFOLIO_DATA = {
  projects: [
    {
      num: 'PROJECT 01',
      title: 'Business Analytics Project — "EBITDA Method"',
      summary: [
        'Analyzed company Balance Sheet and P&L accounts using a structured EBITDA-based financial model.',
        'Cleaned and structured raw financial statements in Excel and Power Query to build a reusable variance template.',
        'Performed variance and trend analysis to identify key financial drivers and delivered updates in iterative Agile sprints.'
      ],
      tools: ['Excel', 'VBA', 'Power Query', 'EBITDA Modelling', 'Agile Analytics'],
      bars: [42, 65, 58, 86, 74, 92]
    },
    {
      num: 'PROJECT 02',
      title: 'Excel to Power BI Sales & Profit Dashboard (Microsoft Teams)',
      summary: [
        'Converted a multi-sheet financial Excel workbook into an interactive Power BI dashboard.',
        'Embedded the live report inside Microsoft Teams so stakeholders could access KPIs collaboratively.',
        'Transformed raw sales and margin data into decision-ready visuals using BI modeling best practices.'
      ],
      tools: ['Power BI', 'Excel', 'Power Query', 'Microsoft Teams'],
      bars: [50, 68, 76, 70, 88, 96]
    },
    {
      num: 'INTERNSHIP PROJECT 03',
      title: 'Tamil Nadu Institutional & B2B Hub Mapping (Learnlike)',
      summary: [
        'Built and validated an institutional database across Tamil Nadu against official disclosure records.',
        'Segmented and tracked lead pipelines in Google Sheets while maintaining progress logs for supervisors.',
        'Mapped B2B manufacturing leads across 5 industrial hubs (Coimbatore, Erode, Tirupur, Salem, Chennai) with BRDs.'
      ],
      tools: ['Google Sheets', 'Data Validation', 'B2B Research', 'BRD Handover'],
      bars: [38, 54, 72, 81, 89, 94]
    }
  ],

  skills: [
    {
      category: 'tools',
      title: 'Tools & Platforms Known',
      tag: 'TECHNICAL STACK',
      items: [
        { name: 'Microsoft Excel', primary: true },
        { name: 'Power BI', primary: true },
        { name: 'Power Query', primary: true },
        { name: 'Tableau', primary: false },
        { name: 'SQL (Basics)', primary: false },
        { name: 'VBA Macros', primary: false },
        { name: 'Microsoft Copilot', primary: false },
        { name: 'Power Automate', primary: false },
        { name: 'Jira (Scrum & Kanban)', primary: false },
        { name: 'Google Sheets', primary: false },
        { name: 'ORANGE Data Mining (Basic)', primary: false },
        { name: 'PowerPoint & MS Word', primary: false }
      ]
    },
    {
      category: 'analytical',
      title: 'Analytical & Finance Modeling',
      tag: 'CORE CAPABILITIES',
      items: [
        { name: 'Financial Statement Analysis', primary: true },
        { name: 'EBITDA Modelling', primary: true },
        { name: 'Variance & Trend Analysis', primary: true },
        { name: 'KPI Reporting', primary: false },
        { name: 'Data Visualization', primary: false },
        { name: 'Data Cleaning & Validation', primary: false },
        { name: 'Profitability Analysis', primary: false },
        { name: 'Budgeting & Forecasting (Basics)', primary: false },
        { name: 'Agile Analytics', primary: false },
        { name: 'Portfolio Analysis', primary: false }
      ]
    },
    {
      category: 'domain',
      title: 'Domain & Business Strategy',
      tag: 'DOMAIN KNOWLEDGE',
      items: [
        { name: 'Business Intelligence (BI)', primary: true },
        { name: 'AI in Accounting', primary: true },
        { name: 'Financial Planning', primary: false },
        { name: 'Business Requirement Docs (BRDs)', primary: false },
        { name: 'Investment Banking (Basics)', primary: false },
        { name: 'B2B Lead Qualification', primary: false }
      ]
    }
  ],

  industryKPIs: {
    manufacturing: {
      note: 'Manufacturing sample benchmarks (illustrative)',
      metrics: [
        { label: 'Revenue Growth YoY', val: '+11.4%' },
        { label: 'Net Profit Margin', val: '9.8%' },
        { label: 'EBITDA Margin', val: '16.5%' },
        { label: 'Return on Equity', val: '15.2%' }
      ]
    },
    retail: {
      note: 'Retail sample benchmarks (illustrative)',
      metrics: [
        { label: 'Revenue Growth YoY', val: '+8.6%' },
        { label: 'Net Profit Margin', val: '5.4%' },
        { label: 'EBITDA Margin', val: '11.2%' },
        { label: 'Return on Equity', val: '13.9%' }
      ]
    },
    tech: {
      note: 'Technology sample benchmarks (illustrative)',
      metrics: [
        { label: 'Revenue Growth YoY', val: '+19.2%' },
        { label: 'Net Profit Margin', val: '17.6%' },
        { label: 'EBITDA Margin', val: '24.8%' },
        { label: 'Return on Equity', val: '21.4%' }
      ]
    },
    finance: {
      note: 'Financial Services sample benchmarks (illustrative)',
      metrics: [
        { label: 'Revenue Growth YoY', val: '+12.8%' },
        { label: 'Net Profit Margin', val: '18.9%' },
        { label: 'Operating Margin', val: '27.4%' },
        { label: 'Return on Equity', val: '16.8%' }
      ]
    }
  },

  publications: [
    {
      year: '2026',
      journal: 'Vichaara: An International Journal of Management',
      title: 'A Study on Real-Time Financial Intelligence Using Machine Learning',
      focus: 'Examines how machine learning workflows accelerate anomaly detection, forecasting, and real-time financial decision support.'
    },
    {
      year: '2026',
      journal: 'International Journal of Research Publication and Reviews (IJRPR)',
      title: 'A Study on Real-Time Financial Intelligence Using Power BI',
      focus: 'Analyzes live KPI dashboards, automated Power Query pipelines, and executive reporting latency reduction with Power BI.'
    }
  ],

  certificates: [
    {
      title: 'Tata — Data Visualization: Empowering Business with Effective Insights',
      issuer: 'Tata Group · Forage',
      file: 'tata.jpg'
    },
    {
      title: 'Deloitte Australia — Data Analytics Job Simulation',
      issuer: 'Deloitte · Forage',
      file: 'deloitte.jpg'
    },
    {
      title: 'Bank of America — Investment Banking Job Simulation',
      issuer: 'Bank of America · Forage',
      file: 'bofa.jpg'
    },
    {
      title: 'NISM Series V-A: Mutual Fund Distributors Certification',
      issuer: 'National Institute of Securities Markets (NISM)',
      file: 'nism.jpg'
    },
    {
      title: 'AI in Accounting 101: CAIRA Essentials',
      issuer: 'Miles Education · Credly',
      file: 'ai-accounting.jpg'
    },
    {
      title: 'Atlassian — Apply Agile Practices to Manage Your Work (Jira)',
      issuer: 'Atlassian',
      file: 'jira.jpg'
    },
    {
      title: 'Business Analysis Foundations',
      issuer: 'LinkedIn Learning',
      file: 'business-analysis.jpg'
    },
    {
      title: 'Streamlining Your Work with Copilot',
      issuer: 'LinkedIn Learning',
      file: 'copilot.jpg'
    },
    {
      title: 'Career Essentials in System Administration',
      issuer: 'Microsoft & LinkedIn Learning',
      file: 'sysadmin.jpg'
    }
  ],

  achievements: [
    { icon: '🥈', text: 'Secured 2nd Place — Stock War Event (Inter-College Competition)' },
    { icon: '🏆', text: 'Award Winner — Finance Simulation Game' },
    { icon: '🎯', text: 'NCC Cadet — Best Shooter Award' },
    { icon: '🏀', text: 'School-Level Basketball & Introduction to AI Credential' }
  ],

  resumes: [
    {
      id: 'data',
      label: 'Data Analyst',
      file: './resumes/Abinesh_Kanna_Data_Analyst.pdf',
      headline: 'Data Cleaning, SQL (Basics), Power BI & KPI Reporting',
      summary: 'Tailored for Data Analyst & BI Analyst roles — highlights Power Query pipelines, institutional database validation at Learnlike, and KPI reporting.',
      bullets: [
        'Power BI, SQL (basics), Power Query, Excel, Microsoft Copilot',
        'Institutional disclosure database validation across Tamil Nadu',
        'Two 2026 research papers on real-time financial intelligence'
      ]
    },
    {
      id: 'business',
      label: 'Business Analyst',
      file: './resumes/Abinesh_Kanna_Business_Analyst.pdf',
      headline: 'BRDs, B2B Lead Mapping, Tableau, Power BI & Agile Analytics',
      summary: 'Tailored for Business Analyst roles — emphasizes stakeholder presentations, BRD authoring, and Agile sprint delivery.',
      bullets: [
        'Prepared Business Requirement Documents (BRDs) & structured handovers',
        'Mapped B2B leads across 5 industrial hubs in Tamil Nadu',
        'Business Analysis Foundation & Atlassian Jira Agile certifications'
      ]
    },
    {
      id: 'fpa',
      label: 'FP&A & Consulting',
      file: './resumes/Abinesh_Kanna_FPA_Consulting.pdf',
      headline: 'Financial Modelling, Variance Analysis & EBITDA Method',
      summary: 'Tailored for FP&A, Finance Transformation & Consulting — highlights Balance Sheet/P&L modeling and budgeting basics.',
      bullets: [
        'EBITDA-based financial modeling & root-cause variance analysis',
        'Budgeting & forecasting basics with Tableau & Power BI reporting',
        'MBA Finance & Business Analytics (CGPA 8.9 pursuing)'
      ]
    },
    {
      id: 'ops',
      label: 'Finance Operations',
      file: './resumes/Abinesh_Kanna_Finance_Operations.pdf',
      headline: 'NISM V-A Certified · Data Validation & IB Operations Basics',
      summary: 'Tailored for Investment Banking & Finance Operations — spotlights NISM V-A certification, accuracy checks, and BofA simulation.',
      bullets: [
        'NISM V-A Mutual Fund Distributors & Bank of America IB Simulation',
        'High-accuracy verification against official disclosure records',
        'Profitability analysis & structured reporting in Excel & Power BI'
      ]
    }
  ]
};

const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

/* 1. Loader */
window.addEventListener('DOMContentLoaded', () => {
  const loader = $('#pageLoader');
  if (loader) {
    setTimeout(() => loader.classList.add('done'), 320);
  }
});

/* 2. Theme Toggle */
(function initTheme() {
  const btn = $('#themeToggle');
  const icon = $('#themeIcon');
  const label = $('#themeLabel');
  let saved = 'dark';
  try {
    saved = localStorage.getItem('ak-theme') || 'dark';
  } catch {
    saved = 'dark';
  }

  function apply(theme) {
    if (theme === 'light') {
      document.documentElement.setAttribute('data-theme', 'light');
      icon.textContent = '☾';
      label.textContent = 'Midnight Navy';
    } else {
      document.documentElement.removeAttribute('data-theme');
      icon.textContent = '☀';
      label.textContent = 'Ledger Light';
    }
    try {
      localStorage.setItem('ak-theme', theme);
    } catch {
      /* ignore */
    }
  }

  apply(saved);
  btn?.addEventListener('click', () => {
    const isLight = document.documentElement.getAttribute('data-theme') === 'light';
    apply(isLight ? 'dark' : 'light');
  });
})();

/* 3. Mobile Drawer */
(function initDrawer() {
  const drawer = $('#mobileDrawer');
  const openBtn = $('#menuOpenBtn');
  const closeBtn = $('#menuCloseBtn');

  function setDrawer(open) {
    if (!drawer) return;
    drawer.hidden = !open;
    openBtn?.setAttribute('aria-expanded', String(open));
    document.body.style.overflow = open ? 'hidden' : '';
  }

  openBtn?.addEventListener('click', () => setDrawer(true));
  closeBtn?.addEventListener('click', () => setDrawer(false));
  $$('#mobileDrawer a').forEach((link) => {
    link.addEventListener('click', () => setDrawer(false));
  });
})();

/* 4. Render Projects */
(function renderProjects() {
  const grid = $('#projectsGrid');
  if (!grid) return;

  grid.innerHTML = PORTFOLIO_DATA.projects
    .map(
      (p) => `
      <article class="card project-card">
        <div>
          <div class="card-top-row">
            <span class="mono-tag accent">${p.num}</span>
          </div>
          <h3>${p.title}</h3>
          <ul class="editorial-list">
            ${p.summary.map((line) => `<li>${line}</li>`).join('')}
          </ul>
        </div>
        <div>
          <div class="project-visual" aria-hidden="true">
            <div class="mini-chart-bars">
              ${p.bars
                .map((h, i) => `<span class="${i >= 4 ? 'accent' : ''}" style="height:${h}%"></span>`)
                .join('')}
            </div>
          </div>
          <div class="tag-row" style="margin-top:12px">
            ${p.tools.map((t) => `<span>${t}</span>`).join('')}
          </div>
        </div>
      </article>
    `
    )
    .join('');
})();

/* 5. Render Skills with Filter */
(function initSkills() {
  const grid = $('#skillsGrid');
  const buttons = $$('[data-skill-filter]');

  function draw(filter) {
    const list =
      filter === 'all'
        ? PORTFOLIO_DATA.skills
        : PORTFOLIO_DATA.skills.filter((s) => s.category === filter);

    grid.innerHTML = list
      .map(
        (group) => `
        <article class="card">
          <span class="mono-tag blue">${group.tag}</span>
          <h3 style="margin-top:6px">${group.title}</h3>
          <div class="chips-wrap">
            ${group.items
              .map(
                (item) =>
                  `<span class="skill-chip ${item.primary ? 'primary' : ''}">${item.name}</span>`
              )
              .join('')}
          </div>
        </article>
      `
      )
      .join('');
  }

  buttons.forEach((btn) => {
    btn.addEventListener('click', () => {
      buttons.forEach((b) => {
        b.classList.remove('active');
        b.setAttribute('aria-selected', 'false');
      });
      btn.classList.add('active');
      btn.setAttribute('aria-selected', 'true');
      draw(btn.dataset.skillFilter);
    });
  });

  draw('all');
})();

/* 6. Interactive Proof Lab: EBITDA Bridge + KPI Simulator */
(function initDemos() {
  const inRev = $('#inRevenue');
  const inCogs = $('#inCogs');
  const inOpex = $('#inOpex');
  const inDa = $('#inDa');
  const out = $('#ebitdaOutput');

  function calcEbitda() {
    const r = Number(inRev?.value) || 0;
    const c = Number(inCogs?.value) || 0;
    const o = Number(inOpex?.value) || 0;
    const d = Number(inDa?.value) || 0;

    const grossProfit = r - c;
    const ebitda = grossProfit - o;
    const ebit = ebitda - d;
    const grossMargin = r > 0 ? ((grossProfit / r) * 100).toFixed(1) : '0.0';
    const ebitdaMargin = r > 0 ? ((ebitda / r) * 100).toFixed(1) : '0.0';
    const scale = Math.max(r, Math.abs(ebitda), 1);

    const rows = [
      { label: 'Revenue', val: r, cls: '' },
      { label: 'Gross Profit', val: grossProfit, cls: '' },
      { label: 'Opex', val: o, cls: '' },
      { label: 'EBITDA', val: ebitda, cls: 'is-ebitda' },
      { label: 'EBIT', val: ebit, cls: 'is-ebit' }
    ];

    out.innerHTML = `
      ${rows
        .map((row) => {
          const pct = Math.min(100, Math.max(4, (Math.abs(row.val) / scale) * 100));
          return `
            <div class="bridge-row ${row.cls}">
              <span>${row.label}</span>
              <div class="bridge-track"><i style="width:${pct}%"></i></div>
              <strong>₹${row.val.toFixed(0)}L</strong>
            </div>
          `;
        })
        .join('')}
      <div class="ebitda-kpis">
        <div class="mini-kpi"><span>Gross Margin</span><strong>${grossMargin}%</strong></div>
        <div class="mini-kpi"><span>EBITDA Margin</span><strong>${ebitdaMargin}%</strong></div>
        <div class="mini-kpi"><span>Operating EBIT</span><strong>₹${ebit.toFixed(0)}L</strong></div>
      </div>
    `;
  }

  [inRev, inCogs, inOpex, inDa].forEach((el) => el?.addEventListener('input', calcEbitda));
  calcEbitda();

  const industrySelect = $('#industrySelect');
  const kpiGrid = $('#kpiCardsGrid');

  function renderKpis() {
    const key = industrySelect?.value || 'manufacturing';
    const data = PORTFOLIO_DATA.industryKPIs[key];
    if (!data || !kpiGrid) return;

    kpiGrid.innerHTML = data.metrics
      .map(
        (m) => `
        <div class="kpi-box">
          <strong>${m.val}</strong>
          <span>${m.label}</span>
        </div>
      `
      )
      .join('');
  }

  industrySelect?.addEventListener('change', renderKpis);
  renderKpis();
})();

/* 7. Publications */
(function renderPublications() {
  const grid = $('#publicationsGrid');
  if (!grid) return;

  grid.innerHTML = PORTFOLIO_DATA.publications
    .map(
      (pub, idx) => `
      <article class="card pub-card">
        <div>
          <span class="mono-tag accent">RESEARCH PAPER 0${idx + 1} · ${pub.year}</span>
          <h3 style="margin-top:8px">“${pub.title}”</h3>
          <p class="pub-journal" style="margin-top:8px">${pub.journal}</p>
          <p class="card-sub" style="margin-top:10px">${pub.focus}</p>
        </div>
        <div class="pub-actions">
          <span class="mono-tag">Author: Abinesh Kanna R</span>
          <button type="button" class="copy-btn" data-cite-idx="${idx}">Copy Citation</button>
        </div>
      </article>
    `
    )
    .join('');

  $$('[data-cite-idx]', grid).forEach((btn) => {
    btn.addEventListener('click', async () => {
      const pub = PORTFOLIO_DATA.publications[Number(btn.dataset.citeIdx)];
      const text = `Abinesh Kanna R (${pub.year}). "${pub.title}." ${pub.journal}.`;
      try {
        await navigator.clipboard.writeText(text);
        btn.textContent = 'Citation Copied ✓';
        setTimeout(() => (btn.textContent = 'Copy Citation'), 1800);
      } catch {
        btn.textContent = 'Copied';
      }
    });
  });
})();

/* 8. Certificates & Lightbox (Gracefully handles uploaded photos + missing images) */
(function initCertificates() {
  const grid = $('#certsGrid');
  const achRow = $('#achievementsRow');
  const modal = $('#certModal');
  const modalTitle = $('#certModalTitle');
  const modalIssuer = $('#certModalIssuer');
  const modalBody = $('#certModalBody');
  const closeBtn = $('#certModalClose');

  if (achRow) {
    achRow.innerHTML = PORTFOLIO_DATA.achievements
      .map((a) => `<div class="ach-pill"><span>${a.icon}</span><span>${a.text}</span></div>`)
      .join('');
  }

  if (!grid) return;

  grid.innerHTML = PORTFOLIO_DATA.certificates
    .map(
      (c, i) => `
      <button type="button" class="card cert-card" data-cert-idx="${i}">
        <div class="cert-media" data-cert-media="${i}">
          <img
            src="./assets/certificates/${c.file}"
            alt="${c.title} certificate"
            loading="lazy"
          />
        </div>
        <div>
          <span class="mono-tag blue">${c.issuer}</span>
          <h4 style="margin-top:5px;font-size:0.96rem">${c.title}</h4>
        </div>
      </button>
    `
    )
    .join('');

  // Track which certificate images loaded vs pending upload
  const loadedMap = {};
  $$('.cert-media img', grid).forEach((img, idx) => {
    const cert = PORTFOLIO_DATA.certificates[idx];
    const markMissing = () => {
      loadedMap[idx] = false;
      const box = img.parentElement;
      if (box) {
        box.innerHTML = `
          <div class="cert-plaque">
            <strong>Verified Credential</strong>
            <span>Drop image at assets/certificates/${cert.file}</span>
          </div>
        `;
      }
    };
    img.addEventListener('load', () => {
      loadedMap[idx] = true;
    });
    img.addEventListener('error', markMissing);
  });

  function openModal(idx) {
    const cert = PORTFOLIO_DATA.certificates[idx];
    if (!cert || !modal) return;
    modalIssuer.textContent = cert.issuer;
    modalTitle.textContent = cert.title;

    if (loadedMap[idx]) {
      modalBody.innerHTML = `<img src="./assets/certificates/${cert.file}" alt="${cert.title}" />`;
    } else {
      modalBody.innerHTML = `
        <div class="cert-plaque" style="padding:28px;border:1px dashed var(--border-strong);border-radius:12px">
          <strong>${cert.title}</strong>
          <p style="margin-top:8px;color:var(--text-soft);font-size:0.9rem">Issuer: ${cert.issuer}</p>
          <span style="margin-top:10px">To display this certificate photo on GitHub Pages, upload it to <code>assets/certificates/${cert.file}</code>.</span>
        </div>
      `;
    }

    modal.hidden = false;
    document.body.style.overflow = 'hidden';
  }

  function closeModal() {
    if (!modal) return;
    modal.hidden = true;
    document.body.style.overflow = '';
  }

  $$('[data-cert-idx]', grid).forEach((btn) => {
    btn.addEventListener('click', () => openModal(Number(btn.dataset.certIdx)));
  });

  closeBtn?.addEventListener('click', closeModal);
  modal?.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
  });
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal && !modal.hidden) closeModal();
  });
})();

/* 9. Role-Based Resume Hub */
(function initResumes() {
  const tabs = $('#resumeTabs');
  const panel = $('#resumePanel');
  if (!tabs || !panel) return;

  function selectResume(id) {
    const r = PORTFOLIO_DATA.resumes.find((item) => item.id === id) || PORTFOLIO_DATA.resumes[0];

    $$('.resume-tab', tabs).forEach((btn) => {
      const active = btn.dataset.resumeId === r.id;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-selected', String(active));
    });

    panel.innerHTML = `
      <div>
        <span class="mono-tag accent">ROLE TRACK · ${r.label.toUpperCase()}</span>
        <h3 style="margin-top:6px">${r.headline}</h3>
        <p class="card-sub" style="margin-top:8px">${r.summary}</p>
        <ul class="resume-highlights">
          ${r.bullets.map((b) => `<li>${b}</li>`).join('')}
        </ul>
      </div>
      <div class="resume-cta-box">
        <span class="mono-tag">PDF READY FOR RECRUITERS</span>
        <a href="${r.file}" download class="btn btn-gold">Download ${r.label} PDF ↓</a>
        <a href="${r.file}" target="_blank" rel="noreferrer" class="btn btn-outline">Preview in Browser ↗</a>
      </div>
    `;
  }

  tabs.innerHTML = PORTFOLIO_DATA.resumes
    .map(
      (r, idx) =>
        `<button type="button" class="resume-tab ${idx === 0 ? 'active' : ''}" data-resume-id="${r.id}" role="tab" aria-selected="${idx === 0}">${r.label}</button>`
    )
    .join('');

  $$('.resume-tab', tabs).forEach((btn) => {
    btn.addEventListener('click', () => selectResume(btn.dataset.resumeId));
  });

  selectResume(PORTFOLIO_DATA.resumes[0].id);
})();

/* 10. Local Browser Visitor Telemetry + Welcome Back */
(function initVisitorTelemetry() {
  const grid = $('#analyticsGrid');
  const dwellBars = $('#dwellBars');
  const welcomeBadge = $('#welcomeBadge');
  const resetBtn = $('#resetVisitStats');

  let state = { visits: 0, seconds: 0, clicks: 0, views: {} };
  try {
    state = JSON.parse(localStorage.getItem('ak-portfolio-visit')) || state;
  } catch {
    /* ignore */
  }

  const sessionId = Math.random().toString(36).slice(2, 8).toUpperCase();
  if (state.visits > 0 && welcomeBadge) {
    welcomeBadge.hidden = false;
  }
  state.visits += 1;

  let currentSection = 'top';
  const sections = $$('main section[id]');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) currentSection = entry.target.id;
        });
      },
      { rootMargin: '-38% 0px -52%' }
    );
    sections.forEach((sec) => observer.observe(sec));
  }

  function render() {
    const entries = Object.entries(state.views).sort((a, b) => b[1] - a[1]);
    const topSection = entries[0] ? entries[0][0] : 'top';

    if (grid) {
      const cards = [
        { label: 'Visits (This Browser)', val: state.visits },
        { label: 'Session Time', val: `${state.seconds}s` },
        { label: 'Total Clicks', val: state.clicks },
        { label: 'Top Section', val: `#${topSection}` },
        { label: 'Session ID', val: sessionId }
      ];
      grid.innerHTML = cards
        .map(
          (c) => `
          <div class="stat-card">
            <span class="mono-tag">${c.label}</span>
            <strong>${c.val}</strong>
          </div>
        `
        )
        .join('');
    }

    if (dwellBars) {
      const maxVal = Math.max(1, ...entries.map((e) => e[1]));
      const displayRows = entries.slice(0, 5);
      dwellBars.innerHTML = displayRows.length
        ? displayRows
            .map(
              ([sec, secTime]) => `
            <div class="dwell-row">
              <span>#${sec}</span>
              <div class="dwell-track"><i style="width:${(secTime / maxVal) * 100}%"></i></div>
              <strong>${secTime}s</strong>
            </div>
          `
            )
            .join('')
        : '<p style="font-size:0.82rem;color:var(--muted)">Scroll through sections to record reading time.</p>';
    }

    try {
      localStorage.setItem('ak-portfolio-visit', JSON.stringify(state));
    } catch {
      /* ignore */
    }
  }

  setInterval(() => {
    if (!document.hidden) {
      state.seconds += 1;
      state.views[currentSection] = (state.views[currentSection] || 0) + 1;
      render();
    }
  }, 1000);

  document.addEventListener('click', () => {
    state.clicks += 1;
    render();
  });

  resetBtn?.addEventListener('click', () => {
    state = { visits: 1, seconds: 0, clicks: 0, views: {} };
    render();
  });

  render();
})();

/* 11. Contact Actions */
(function initContact() {
  const copyBtn = $('#copyEmailBtn');
  const form = $('#contactForm');
  const errEl = $('#cfError');

  copyBtn?.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText('abineshkanna.email@gmail.com');
      copyBtn.textContent = 'Copied ✓';
      setTimeout(() => (copyBtn.textContent = 'Copy'), 1800);
    } catch {
      copyBtn.textContent = 'Copied';
    }
  });

  form?.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = $('#cfName')?.value.trim() || '';
    const role = $('#cfRole')?.value.trim() || 'Portfolio Inquiry';
    const msg = $('#cfMsg')?.value.trim() || '';

    if (!name || !msg) {
      errEl.textContent = 'Please enter your name and a brief message before opening your email client.';
      errEl.hidden = false;
      return;
    }

    errEl.hidden = true;
    const subject = `${role} — from ${name}`;
    window.location.href = `mailto:abineshkanna.email@gmail.com?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(msg)}`;
  });
})();
