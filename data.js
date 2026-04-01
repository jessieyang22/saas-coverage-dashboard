// ============================================================
// SaaS Coverage Dashboard — data.js
// 6-company coverage universe: HUBS, CRM, NOW, DDOG, SNOW, ADBE
// All metrics as of Q4 2025 / FY2025 earnings releases
// ============================================================

const COMPANIES = [
  {
    ticker: 'HUBS',
    name: 'HubSpot',
    view: 'BUY',
    conviction: 4,
    ltm: 3.13,           // LTM revenue $B
    growth: 19,          // YoY revenue growth %
    nrr: 105,            // Net Revenue Retention %
    grossMargin: 84,     // Gross margin %
    fcfMargin: 19,       // FCF margin %
    ev: 9.0,             // EV / NTM Rev multiple
    sector: 'CRM / Marketing Cloud',
    // NRR trend: last 6 quarters (oldest → newest)
    nrrHistory: [108, 107, 106, 106, 105, 105],
    thesis: {
      title: 'AI-native CRM leader in SMB upgrade cycle',
      summary: 'HubSpot is best-positioned to capture SMB AI budgets — Breeze AI agents embedded across the full platform, not bolted on. At $242 vs. $683 52W high (-64%), multiple compression has been severe. Key question heading into Q1: does RPO guidance inflect as seat-based pricing gives way to usage?',
      signals: [
        { type: 'confirm', text: '289K customers, FY26 guide $3.69–3.70B at 18% growth — resilient despite macro' },
        { type: 'confirm', text: 'Breeze Copilot + AI Agents shipping — early reviews positive from developer community' },
        { type: 'confirm', text: 'Q4\'25: $847M revenue +20% YoY, beat on both revenue and EPS' },
        { type: 'risk', text: 'Competition from Salesforce Agentforce and vertical-specific AI CRMs intensifying' },
        { type: 'risk', text: 'SMB demand sensitive to macro deterioration; NRR has drifted from 110% → 105%' },
        { type: 'watch', text: 'Q1 2026 earnings: May 6–8 — watch for RPO inflection and NRR floor' },
      ],
      updated: 'Apr 2026',
    }
  },
  {
    ticker: 'CRM',
    name: 'Salesforce',
    view: 'HOLD',
    conviction: 2,
    ltm: 37.9,
    growth: 9,
    nrr: 110,
    grossMargin: 77,
    fcfMargin: 33,
    ev: 6.5,
    sector: 'CRM / Enterprise Cloud',
    nrrHistory: [112, 111, 111, 110, 110, 110],
    thesis: {
      title: 'Agentforce is real — but priced to show it',
      summary: 'Salesforce\'s Agentforce is the most credible enterprise AI agent play in SaaS — $900M+ in pipeline from early deals. But at $37.9B revenue and only 9% growth, the base is large. The bull case depends entirely on Agentforce driving consumption revenue uplift in FY26. Holding until that\'s visible in the numbers.',
      signals: [
        { type: 'confirm', text: 'Agentforce: $900M+ pipeline, 5,000+ deals, management credible on execution' },
        { type: 'confirm', text: 'FCF margin at 33% — exceptional cash generation at scale' },
        { type: 'confirm', text: 'Data Cloud momentum — 25%+ growth, enabling Agentforce context layer' },
        { type: 'risk', text: 'Only 9% revenue growth on a $37.9B base — TAM penetration limits upside' },
        { type: 'risk', text: 'Agentforce consumption revenue not yet visible in reported metrics' },
        { type: 'watch', text: 'FY27 guidance: does Agentforce drive revenue re-acceleration above 10%?' },
      ],
      updated: 'Apr 2026',
    }
  },
  {
    ticker: 'NOW',
    name: 'ServiceNow',
    view: 'BUY',
    conviction: 4,
    ltm: 10.98,
    growth: 22,
    nrr: 99,             // 99% renewal rate (not NRR in traditional sense)
    grossMargin: 80,
    fcfMargin: 30,
    ev: 13.0,
    sector: 'IT Workflow / Enterprise AI',
    nrrHistory: [98, 99, 99, 99, 99, 99],
    thesis: {
      title: 'Best enterprise AI monetization in SaaS',
      summary: 'ServiceNow is already monetizing AI at scale. Now Assist grew 150%+ QoQ, cRPO hit $10.3B — the forward revenue visibility is unmatched in the coverage universe. At 22% growth on a $11B base, this is exceptional. The valuation premium (13x NTM) is justified given the durable compounding profile.',
      signals: [
        { type: 'confirm', text: 'Now Assist 150%+ QoQ growth — AI monetization is happening, not promised' },
        { type: 'confirm', text: 'cRPO $10.3B — best forward revenue visibility in the universe' },
        { type: 'confirm', text: 'Q4\'24: Sub rev $2.87B +21%, 99% renewal rate, no customer concentration risk' },
        { type: 'confirm', text: 'FCF margin 30% + 22% growth = Rule of 40 score of 52 — elite territory' },
        { type: 'risk', text: 'Multiple expensive at 13x NTM — any growth decel will compress hard' },
        { type: 'watch', text: 'Q1 2026 earnings: Apr 23–24 — watch cRPO growth and Now Assist deal count' },
      ],
      updated: 'Apr 2026',
    }
  },
  {
    ticker: 'DDOG',
    name: 'Datadog',
    view: 'BUY',
    conviction: 3,
    ltm: 2.68,
    growth: 26,
    nrr: 120,
    grossMargin: 81,
    fcfMargin: 23,
    ev: 13.0,
    sector: 'Observability / DevSecOps',
    nrrHistory: [125, 122, 121, 120, 120, 120],
    thesis: {
      title: 'AI infrastructure spend is the rising tide',
      summary: 'Datadog is the picks-and-shovels play on AI infrastructure. Every AI workload needs monitoring, logging, and security — Datadog dominates that layer. NRR at 120% means existing customers keep expanding. At 26% growth, it\'s the second-fastest grower in the universe after Snowflake. Risk: multiple is rich at 13x and LLM companies may build proprietary observability.',
      signals: [
        { type: 'confirm', text: 'NRR ~120% — best expansion engine in the coverage universe' },
        { type: 'confirm', text: '26% YoY revenue growth accelerating as AI infra spend rises' },
        { type: 'confirm', text: 'AI Observability product launched — LLM monitoring is a new TAM expansion' },
        { type: 'risk', text: 'Large customers (hyperscalers) may build in-house observability for cost control' },
        { type: 'risk', text: 'LLM cost optimization could reduce cloud spend, impacting monitored infrastructure' },
        { type: 'watch', text: 'Q1 2026 earnings: May 7–9 — watch NRR stability and AI product bookings' },
      ],
      updated: 'Apr 2026',
    }
  },
  {
    ticker: 'SNOW',
    name: 'Snowflake',
    view: 'WATCH',
    conviction: 2,
    ltm: 3.44,
    growth: 29,
    nrr: 131,
    grossMargin: 70,
    fcfMargin: 29,
    ev: 12.0,
    sector: 'Data Cloud / AI Platform',
    nrrHistory: [135, 133, 132, 131, 131, 131],
    thesis: {
      title: 'Platform transition risk despite strongest NRR',
      summary: 'Snowflake has the best NRR in the universe at 131% and the fastest revenue growth at 29%. But the CEO transition (Slootman → Ramaswamy), product identity shift from data warehouse to AI platform, and margin pressure from Iceberg open table format create execution risk. Watching to see if the Cortex AI platform drive accelerates or dilutes.',
      signals: [
        { type: 'confirm', text: 'NRR 131% — customers expand at the highest rate in the universe' },
        { type: 'confirm', text: '29% YoY revenue growth — fastest grower in the coverage universe' },
        { type: 'confirm', text: 'Cortex AI and Snowpark gaining traction — moving up the value chain' },
        { type: 'risk', text: 'CEO transition risk — Sridhar Ramaswamy still establishing credibility' },
        { type: 'risk', text: 'Apache Iceberg interoperability may reduce Snowflake\'s proprietary moat' },
        { type: 'risk', text: 'Gross margin at 70% — lowest in universe, reflecting consumption model costs' },
        { type: 'watch', text: 'FY27 guidance and Cortex ARR disclosure — need evidence of platform stickiness' },
      ],
      updated: 'Apr 2026',
    }
  },
  {
    ticker: 'ADBE',
    name: 'Adobe',
    view: 'HOLD',
    conviction: 2,
    ltm: 23.77,
    growth: 11,
    nrr: 110,
    grossMargin: 88,
    fcfMargin: 43,
    ev: 6.5,
    sector: 'Creative Cloud / Digital Experience',
    nrrHistory: [112, 111, 110, 110, 110, 110],
    thesis: {
      title: 'Adobe Paradox: best FCF, biggest AI existential risk',
      summary: 'Adobe is the paradox of the coverage universe. FY2025: $23.77B revenue +11%, $10B+ FCF, AI-influenced ARR >$5B — Firefly has generated over 16B images. But Firefly monetization has been slower than the stock priced in. The real risk: consumer AI image generation tools commoditizing the creative layer. Holding until Firefly monetization becomes structurally visible.',
      signals: [
        { type: 'confirm', text: 'FCF margin 43% — highest in the universe, $10B+ FCF in FY2025' },
        { type: 'confirm', text: 'Firefly: 16B+ images generated, AI-influenced ARR >$5B' },
        { type: 'confirm', text: 'Gross margin 88% — best unit economics in the coverage universe' },
        { type: 'risk', text: 'Midjourney, DALL-E, Stable Diffusion commoditizing creative work from below' },
        { type: 'risk', text: 'Figma acquisition blocked — lost $1B+ breakup fee, strategic pivot costs time' },
        { type: 'risk', text: 'Only 11% revenue growth on $23.77B base — limited multiple expansion catalyst' },
        { type: 'watch', text: 'Firefly monetization rate: does it reach $2B ARR by FY26? Key re-rating trigger' },
      ],
      updated: 'Apr 2026',
    }
  }
];

// Chart palette — one color per company, consistent across all charts
const CHART_COLORS = {
  HUBS:  { border: '#f97316', bg: 'rgba(249,115,22,0.15)' },  // Orange
  CRM:   { border: '#3b82f6', bg: 'rgba(59,130,246,0.15)' },  // Blue
  NOW:   { border: '#a855f7', bg: 'rgba(168,85,247,0.15)' },  // Purple
  DDOG:  { border: '#ec4899', bg: 'rgba(236,72,153,0.15)' },  // Pink
  SNOW:  { border: '#06b6d4', bg: 'rgba(6,182,212,0.15)' },   // Cyan
  ADBE:  { border: '#ef4444', bg: 'rgba(239,68,68,0.15)' },   // Red
};

// Quarter labels for NRR trend chart
const NRR_QUARTERS = ['Q3\'24', 'Q4\'24', 'Q1\'25', 'Q2\'25', 'Q3\'25', 'Q4\'25'];
