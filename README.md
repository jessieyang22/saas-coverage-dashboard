# SaaS Coverage Monitor

Python script tracking a 6-company SaaS coverage universe I've followed since September 2025. Pulls live prices from Yahoo Finance and outputs a formatted terminal report covering live prices, fundamentals, Rule of 40, thesis tracker, and earnings calendar.

Built to develop a niche in enterprise SaaS investing ahead of hedge fund and investment banking recruiting.

---

## Run it

```bash
pip install requests
python saas_coverage_monitor.py
```

No API key required. Uses Yahoo Finance (free).

---

## Coverage Universe

| Ticker | Company | View | LTM Rev | Growth | NRR | FCF Margin | EV/NTM Rev |
|--------|---------|------|---------|--------|-----|------------|------------|
| HUBS | HubSpot | **BUY** | $3.13B | 19% | 105% | 19% | 9.0x |
| CRM | Salesforce | HOLD | $37.9B | 9% | 110% | 33% | 6.5x |
| NOW | ServiceNow | **BUY** | $10.98B | 22% | 99% | 30% | 13.0x |
| DDOG | Datadog | **BUY** | $2.68B | 26% | 120% | 23% | 13.0x |
| SNOW | Snowflake | WATCH | $3.44B | 29% | 131% | 29% | 12.0x |
| ADBE | Adobe | HOLD | $23.77B | 11% | 110%+ | 43% | 6.5x |

Fundamentals as of Q4 2025 / FY2025 earnings releases. Updated each quarter.

---

## What the script outputs

```
══════════════════════════════════════════════════════════════════════════════
JESSICA YANG — SAAS COVERAGE MONITOR
6-Company Universe: HUBS · CRM · NOW · DDOG · SNOW · ADBE
══════════════════════════════════════════════════════════════════════════════

── LIVE PRICE SNAPSHOT
  TICKER  NAME           PRICE     DAY CHG       52W RANGE     FROM HIGH  VIEW
  HUBS    HubSpot        $242.79   ▲ +1.98%      $207–$683       -64.4%   BUY
  CRM     Salesforce     $186.24   ▲ +2.35%      $175–$296       -37.1%   HOLD
  ...

── FUNDAMENTALS  (Q4 2025 / FY2025 earnings)
── UNIVERSE AVERAGES
── THESIS TRACKER  (bull / bear / watch per company)
── EARNINGS CALENDAR  (Q1 2026 season)
── TALKING POINTS  (for networking calls that week)
```

Also auto-saves a timestamped `.txt` file.

---

## Updating after earnings

Fundamentals are hardcoded at the top of the file in the `COVERAGE` list. After each earnings release, update the relevant company's `ltm_rev`, `rev_growth`, `nrr`, `fcf_margin`, `ev_ntm_rev`, `thesis`, `bull`, `bear`, and `watch` fields.

---

## Related

- [`market_macro_monitor.py`](../market_macro_monitor.py) — Companion script for weekly macro context: S&P/Nasdaq/VIX, Treasury rates, yield curve interpretation, FOMC calendar
- [`saas_sec_monitor.py`](../saas_sec_monitor.py) — SEC EDGAR filing monitor, alerts on new 8-K/10-Q/10-K filings from the coverage universe

---

*Jessica Yang · University of Florida, B.S. Statistics · Class of 2029*
*[linkedin.com/in/jessica-l-yang](https://www.linkedin.com/in/jessica-l-yang/)*
