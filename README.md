# SaaS Coverage Dashboard

**Live site → [saas-coverage-dashboard-jessica-yang.pplx.app](https://www.perplexity.ai/computer/a/saas-coverage-dashboard-jessic-CalNlwptQwWKApDLLT1E3vA)**

An interactive, dark-mode financial dashboard tracking a 6-company SaaS coverage universe I've followed since September 2025. Built as part of an independent research project to develop a niche in enterprise SaaS investing ahead of recruiting.

---

## Coverage Universe

| Ticker | Company | View | LTM Rev | Rev Growth | NRR |
|--------|---------|------|---------|------------|-----|
| HUBS | HubSpot | BUY | $3.13B | 19% | 105% |
| CRM | Salesforce | HOLD | $37.9B | 9% | 110% |
| NOW | ServiceNow | BUY | $10.98B | 22% | 99% renewal |
| DDOG | Datadog | BUY | $2.68B | 26% | 120% |
| SNOW | Snowflake | WATCH | $3.44B | 29% | 131% |
| ADBE | Adobe | HOLD | $23.77B | 11% | 110%+ |

All metrics as of Q4 2025 / FY2025 earnings releases.

---

## What's Inside

### Dashboard Sections
- **Overview** — KPI cards (universe averages, next earnings), company cards with BUY/HOLD/WATCH filter
- **Key Metrics** — Sortable comparison table across 8 metrics (LTM revenue, growth, NRR, gross margin, FCF margin, EV/NTM Rev, conviction)
- **Visual Analysis** — 4 Chart.js charts: Revenue Growth, NRR comparison, Rule of 40 (FCF + Growth), EV/NTM Rev valuation
- **Thesis Tracker** — Per-company thesis with confirm ✓ / risk ✕ / watch → signal annotations, updated quarterly

### Design
- Dark-first, slate-navy palette with teal accent — finance terminal aesthetic
- DM Sans + DM Mono (numbers always monospace + tabular-nums)
- Responsive — full sidebar nav on desktop, hamburger menu on mobile
- Light/dark mode toggle

---

## Files

```
saas-dashboard/
├── index.html       # Dashboard structure + Chart.js CDN
├── style.css        # Design tokens, layout, components, dark/light mode
├── data.js          # 6-company data objects, thesis text, chart colors
└── app.js           # Chart.js rendering, table sort, filter buttons, animations
```

Static site — no backend, no build step. Open `index.html` directly or deploy to any static host.

---

## Related Projects

- [`market_macro_monitor.py`](../market_macro_monitor.py) — Weekly Python script that pulls live equity prices, Treasury rates (FRED), and SaaS valuation context. Run every Sunday before the week starts.
- [`saas_sec_monitor.py`](../saas_sec_monitor.py) — SEC EDGAR filing monitor for the coverage universe. Alerts on new 8-K, 10-Q, and 10-K filings.
- [`Jessica_Yang_State_of_SaaS_Note.docx`](../Jessica_Yang_State_of_SaaS_Note.docx) — Full sector note with AI monetization analysis, NRR divergence, and platform consolidation thesis.

---

## Thesis Context

The Q1 2026 earnings season (Apr–May 2026) is the first real test of whether AI monetization claims from these companies hold up in reported numbers. Key questions I'm tracking:

1. **ServiceNow (Apr 23)** — Does Now Assist ACV growth sustain 150%+ QoQ?
2. **HubSpot (May 6–8)** — Does RPO guidance inflect as usage-based pricing ramps?
3. **Datadog (May 7–9)** — Does AI Observability product show up in NRR?
4. **Snowflake** — Does Cortex AI retention offset Iceberg interoperability risk?

---

*Jessica Yang · University of Florida, B.S. Statistics · Class of 2029*  
*[linkedin.com/in/jessica-l-yang](https://www.linkedin.com/in/jessica-l-yang/)*
