// ============================================================
// SaaS Coverage Dashboard — app.js
// Chart.js charts, company cards, table, filters, theme toggle
// ============================================================

/* ── THEME TOGGLE ── */
(function () {
  const toggle = document.querySelector('[data-theme-toggle]');
  const root = document.documentElement;

  // Default to dark (explicitly set in html tag, but also handle system)
  let theme = root.getAttribute('data-theme') ||
    (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
  root.setAttribute('data-theme', theme);
  updateToggleIcon(theme);

  if (toggle) {
    toggle.addEventListener('click', () => {
      theme = theme === 'dark' ? 'light' : 'dark';
      root.setAttribute('data-theme', theme);
      updateToggleIcon(theme);
      // Re-render charts with new theme colors
      setTimeout(rebuildCharts, 50);
    });
  }

  function updateToggleIcon(t) {
    if (!toggle) return;
    toggle.innerHTML = t === 'dark'
      ? '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="5"/><path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42"/></svg>'
      : '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>';
    toggle.setAttribute('aria-label', `Switch to ${t === 'dark' ? 'light' : 'dark'} mode`);
  }
})();

/* ── MOBILE SIDEBAR TOGGLE ── */
(function () {
  const menuToggle = document.getElementById('menuToggle');
  const sidebar = document.querySelector('.sidebar');

  // Create overlay
  const overlay = document.createElement('div');
  overlay.className = 'sidebar-overlay';
  document.body.appendChild(overlay);

  function openSidebar() {
    sidebar.classList.add('open');
    overlay.classList.add('visible');
  }

  function closeSidebar() {
    sidebar.classList.remove('open');
    overlay.classList.remove('visible');
  }

  if (menuToggle) menuToggle.addEventListener('click', openSidebar);
  overlay.addEventListener('click', closeSidebar);

  // Close on nav link click (mobile)
  document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
      if (window.innerWidth <= 768) closeSidebar();
    });
  });
})();

/* ── ACTIVE NAV LINK (scroll spy) ── */
(function () {
  const sections = document.querySelectorAll('.section');
  const navLinks = document.querySelectorAll('.nav-link[data-section]');
  const main = document.getElementById('main');

  function updateActive() {
    let current = '';
    sections.forEach(sec => {
      const top = sec.offsetTop - 80;
      if (main.scrollTop >= top) current = sec.id;
    });
    navLinks.forEach(link => {
      link.classList.toggle('active', link.dataset.section === current);
    });
  }

  if (main) main.addEventListener('scroll', updateActive, { passive: true });
})();

/* ── COUNT-UP ANIMATION ── */
function countUp(el, target, suffix, duration) {
  const start = performance.now();
  const startVal = 0;
  function step(now) {
    const progress = Math.min((now - start) / duration, 1);
    const ease = 1 - Math.pow(1 - progress, 3);
    const current = startVal + (target - startVal) * ease;
    el.textContent = current.toFixed(1) + suffix;
    if (progress < 1) requestAnimationFrame(step);
    else el.textContent = target.toFixed(1) + suffix;
  }
  requestAnimationFrame(step);
}

function initKPICountUps() {
  document.querySelectorAll('[data-count]').forEach(el => {
    const target = parseFloat(el.dataset.count);
    countUp(el, target, '%', 1200);
  });
  // Plain values (no animation, just reveal)
  document.querySelectorAll('[data-count-plain]').forEach(el => {
    const val = el.dataset.countPlain;
    setTimeout(() => { el.textContent = val; }, 300);
  });
}

/* ── RENDER COMPANY CARDS ── */
function renderCompanyCards(filter) {
  const grid = document.getElementById('companyGrid');
  if (!grid) return;
  grid.innerHTML = '';
  const toShow = filter === 'all' ? COMPANIES : COMPANIES.filter(c => c.view === filter);
  toShow.forEach((c, i) => {
    const card = document.createElement('div');
    card.className = 'company-card';
    card.style.animationDelay = `${i * 60}ms`;
    card.dataset.ticker = c.ticker;
    card.dataset.view = c.view;

    const dots = Array.from({ length: 5 }, (_, j) =>
      `<span class="conviction-dot${j < c.conviction ? ' filled' : ''}"></span>`
    ).join('');

    card.innerHTML = `
      <div class="company-card-top">
        <div class="company-info">
          <span class="ticker-badge">${c.ticker}</span>
          <div>
            <div class="company-name">${c.name}</div>
            <div class="company-sector">${c.sector}</div>
          </div>
        </div>
        <span class="view-badge ${c.view}">${c.view}</span>
      </div>
      <div class="company-metrics">
        <div class="metric-item">
          <span class="metric-item-label">LTM Revenue</span>
          <span class="metric-item-value">$${c.ltm.toFixed(2)}B</span>
        </div>
        <div class="metric-item">
          <span class="metric-item-label">Rev Growth</span>
          <span class="metric-item-value">${c.growth}%</span>
        </div>
        <div class="metric-item">
          <span class="metric-item-label">NRR</span>
          <span class="metric-item-value">${c.nrr}%</span>
        </div>
        <div class="metric-item">
          <span class="metric-item-label">Gross Margin</span>
          <span class="metric-item-value">${c.grossMargin}%</span>
        </div>
        <div class="metric-item">
          <span class="metric-item-label">FCF Margin</span>
          <span class="metric-item-value">${c.fcfMargin}%</span>
        </div>
        <div class="metric-item">
          <span class="metric-item-label">EV / NTM Rev</span>
          <span class="metric-item-value">${c.ev}x</span>
        </div>
      </div>
      <div class="conviction-row">
        <span class="conviction-label">Conviction</span>
        <div class="conviction-dots">${dots}</div>
      </div>
    `;
    grid.appendChild(card);
  });
}

/* ── FILTER BUTTONS ── */
(function () {
  const btns = document.querySelectorAll('.filter-btn');
  btns.forEach(btn => {
    btn.addEventListener('click', () => {
      btns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      renderCompanyCards(btn.dataset.filter);
    });
  });
})();

/* ── RENDER METRICS TABLE ── */
let sortState = { col: null, dir: 'asc' };

function renderTable(data) {
  const tbody = document.getElementById('metricsBody');
  if (!tbody) return;
  tbody.innerHTML = '';
  data.forEach(c => {
    const dots = Array.from({ length: 5 }, (_, j) =>
      `<span class="table-dot${j < c.conviction ? ' filled' : ''}"></span>`
    ).join('');

    const rule40 = c.fcfMargin + c.growth;

    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td>
        <div class="table-company">
          <span class="table-ticker">${c.ticker}</span>
          <span class="table-name">${c.name}</span>
        </div>
      </td>
      <td><span class="view-badge ${c.view}">${c.view}</span></td>
      <td class="num-cell">$${c.ltm.toFixed(2)}B</td>
      <td class="num-cell">${c.growth}%</td>
      <td class="num-cell">${c.nrr}%</td>
      <td class="num-cell">${c.grossMargin}%</td>
      <td class="num-cell">${c.fcfMargin}%</td>
      <td class="num-cell">${c.ev}x</td>
      <td>
        <div class="table-conviction">${dots}</div>
      </td>
    `;
    tbody.appendChild(tr);
  });
}

function sortTable(col) {
  const colMap = {
    name: c => c.name,
    view: c => c.view,
    ltm: c => c.ltm,
    growth: c => c.growth,
    nrr: c => c.nrr,
    gm: c => c.grossMargin,
    fcf: c => c.fcfMargin,
    ev: c => c.ev,
    conviction: c => c.conviction,
  };

  if (sortState.col === col) {
    sortState.dir = sortState.dir === 'asc' ? 'desc' : 'asc';
  } else {
    sortState.col = col;
    sortState.dir = 'desc';
  }

  const sorted = [...COMPANIES].sort((a, b) => {
    const va = colMap[col](a), vb = colMap[col](b);
    if (typeof va === 'string') return sortState.dir === 'asc' ? va.localeCompare(vb) : vb.localeCompare(va);
    return sortState.dir === 'asc' ? va - vb : vb - va;
  });

  // Update header classes
  document.querySelectorAll('.metrics-table th').forEach(th => {
    th.classList.remove('sort-asc', 'sort-desc');
    if (th.dataset.sort === col) th.classList.add(sortState.dir === 'asc' ? 'sort-asc' : 'sort-desc');
  });

  renderTable(sorted);
}

(function () {
  document.querySelectorAll('.metrics-table th[data-sort]').forEach(th => {
    th.addEventListener('click', () => sortTable(th.dataset.sort));
  });
})();

/* ── CHART.JS HELPERS ── */
function getComputedVar(name) {
  return getComputedStyle(document.documentElement).getPropertyValue(name).trim();
}

function chartDefaults() {
  const textMuted = getComputedVar('--color-text-muted') || '#6b7898';
  const textFaint = getComputedVar('--color-text-faint') || '#404d68';
  const gridColor = getComputedVar('--color-divider') || '#212a3e';
  const textColor = getComputedVar('--color-text') || '#c8d0e0';

  return { textMuted, textFaint, gridColor, textColor };
}

const chartInstances = {};

function destroyChart(id) {
  if (chartInstances[id]) {
    chartInstances[id].destroy();
    delete chartInstances[id];
  }
}

function buildCharts() {
  const { textMuted, gridColor, textColor } = chartDefaults();
  const tickers = COMPANIES.map(c => c.ticker);

  const baseScaleX = {
    grid: { color: gridColor, drawBorder: false },
    ticks: { color: textMuted, font: { family: "'DM Mono', monospace", size: 11 } },
  };
  const baseScaleY = {
    grid: { color: gridColor, drawBorder: false },
    ticks: { color: textMuted, font: { family: "'DM Mono', monospace", size: 11 } },
    border: { dash: [3, 3] },
  };
  const noLegend = { display: false };
  const tooltip = {
    backgroundColor: getComputedVar('--color-surface-2') || '#1c2333',
    titleColor: textColor,
    bodyColor: textMuted,
    borderColor: getComputedVar('--color-border') || '#2a3347',
    borderWidth: 1,
    cornerRadius: 6,
    padding: 10,
    titleFont: { family: "'DM Sans', sans-serif", weight: '700', size: 12 },
    bodyFont: { family: "'DM Mono', monospace", size: 11 },
  };

  /* ── Chart 1: Revenue Growth Bar ── */
  destroyChart('growth');
  const growthCtx = document.getElementById('growthChart');
  if (growthCtx) {
    chartInstances.growth = new Chart(growthCtx, {
      type: 'bar',
      data: {
        labels: tickers,
        datasets: [{
          label: 'Rev Growth YoY (%)',
          data: COMPANIES.map(c => c.growth),
          backgroundColor: COMPANIES.map(c => CHART_COLORS[c.ticker].bg),
          borderColor: COMPANIES.map(c => CHART_COLORS[c.ticker].border),
          borderWidth: 2,
          borderRadius: 4,
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: { legend: noLegend, tooltip: { ...tooltip, callbacks: {
          label: ctx => ` ${ctx.parsed.y}% growth`
        }}},
        scales: {
          x: baseScaleX,
          y: {
            ...baseScaleY,
            min: 0,
            ticks: { ...baseScaleY.ticks, callback: v => v + '%' }
          }
        }
      }
    });
  }

  /* ── Chart 2: NRR Bar ── */
  destroyChart('nrr');
  const nrrCtx = document.getElementById('nrrChart');
  if (nrrCtx) {
    chartInstances.nrr = new Chart(nrrCtx, {
      type: 'bar',
      data: {
        labels: tickers,
        datasets: [{
          label: 'NRR (%)',
          data: COMPANIES.map(c => c.nrr),
          backgroundColor: COMPANIES.map(c => CHART_COLORS[c.ticker].bg),
          borderColor: COMPANIES.map(c => CHART_COLORS[c.ticker].border),
          borderWidth: 2,
          borderRadius: 4,
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: noLegend,
          tooltip: { ...tooltip, callbacks: {
            label: ctx => ` NRR: ${ctx.parsed.y}%`
          }},
          annotation: undefined,
        },
        scales: {
          x: baseScaleX,
          y: {
            ...baseScaleY,
            min: 90,
            ticks: { ...baseScaleY.ticks, callback: v => v + '%' }
          }
        }
      }
    });
  }

  /* ── Chart 3: Rule of 40 Grouped Bar ── */
  destroyChart('rule40');
  const rule40Ctx = document.getElementById('rule40Chart');
  if (rule40Ctx) {
    chartInstances.rule40 = new Chart(rule40Ctx, {
      type: 'bar',
      data: {
        labels: tickers,
        datasets: [
          {
            label: 'FCF Margin (%)',
            data: COMPANIES.map(c => c.fcfMargin),
            backgroundColor: 'rgba(32,168,181,0.25)',
            borderColor: '#20a8b5',
            borderWidth: 2,
            borderRadius: 4,
          },
          {
            label: 'Rev Growth (%)',
            data: COMPANIES.map(c => c.growth),
            backgroundColor: 'rgba(168,85,247,0.18)',
            borderColor: '#a855f7',
            borderWidth: 2,
            borderRadius: 4,
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            display: true,
            labels: {
              color: textMuted,
              font: { family: "'DM Sans', sans-serif", size: 11 },
              boxWidth: 12,
              boxHeight: 12,
              padding: 16,
            }
          },
          tooltip: { ...tooltip, callbacks: {
            afterTitle: (items) => {
              const c = COMPANIES.find(x => x.ticker === items[0].label);
              if (c) return `Rule of 40: ${c.fcfMargin + c.growth}`;
            }
          }}
        },
        scales: {
          x: baseScaleX,
          y: {
            ...baseScaleY,
            min: 0,
            ticks: { ...baseScaleY.ticks, callback: v => v + '%' }
          }
        }
      }
    });
  }

  /* ── Chart 4: EV / NTM Rev ── */
  destroyChart('valuation');
  const valuationCtx = document.getElementById('valuationChart');
  if (valuationCtx) {
    chartInstances.valuation = new Chart(valuationCtx, {
      type: 'bar',
      data: {
        labels: tickers,
        datasets: [{
          label: 'EV / NTM Rev (x)',
          data: COMPANIES.map(c => c.ev),
          backgroundColor: COMPANIES.map(c => CHART_COLORS[c.ticker].bg),
          borderColor: COMPANIES.map(c => CHART_COLORS[c.ticker].border),
          borderWidth: 2,
          borderRadius: 4,
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: noLegend,
          tooltip: { ...tooltip, callbacks: {
            label: ctx => ` ${ctx.parsed.y}x NTM Revenue`
          }}
        },
        scales: {
          x: baseScaleX,
          y: {
            ...baseScaleY,
            min: 0,
            ticks: { ...baseScaleY.ticks, callback: v => v + 'x' }
          }
        }
      }
    });
  }
}

function rebuildCharts() { buildCharts(); }

/* ── RENDER THESIS TRACKER ── */
function renderThesis() {
  const grid = document.getElementById('thesisGrid');
  if (!grid) return;
  grid.innerHTML = '';
  COMPANIES.forEach((c, i) => {
    const card = document.createElement('div');
    card.className = 'thesis-card';
    card.style.animationDelay = `${i * 80}ms`;

    const signalsHTML = c.thesis.signals.map(s => {
      const iconMap = { confirm: '✓', risk: '✕', watch: '→' };
      return `
        <div class="signal-item">
          <em class="signal-icon ${s.type}">${iconMap[s.type]}</em>
          <span>${s.text}</span>
        </div>`;
    }).join('');

    card.innerHTML = `
      <div class="thesis-card-top">
        <span class="thesis-ticker">${c.ticker}</span>
        <span class="view-badge ${c.view}">${c.view}</span>
      </div>
      <div class="thesis-title">${c.thesis.title}</div>
      <div class="thesis-summary">${c.thesis.summary}</div>
      <div class="thesis-signals">
        <div class="thesis-signals-label">Signals</div>
        ${signalsHTML}
      </div>
      <div class="thesis-updated">Updated ${c.thesis.updated}</div>
    `;
    grid.appendChild(card);
  });
}

/* ── INIT ── */
document.addEventListener('DOMContentLoaded', () => {
  renderCompanyCards('all');
  renderTable(COMPANIES);
  renderThesis();
  buildCharts();
  initKPICountUps();
});
