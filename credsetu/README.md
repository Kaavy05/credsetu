# CredSetu — India's MSME Credit Infrastructure

> MVP Demo — AI-powered credit profiling for Indian MSMEs

CredSetu aggregates GST, UPI, and bank data to build a portable credit profile and connects MSMEs to 15+ verified lenders in minutes.

---

## Features

- **360° Credit Profile** — GST, UPI, bank & invoice data in one place
- **AI Credit Scoring** — 0–850 score across 6 dimensions with explainability
- **Multi-Lender Marketplace** — Banks, NBFCs, and Fintechs side-by-side
- **Invoice Discounting** — Convert outstanding invoices to working capital
- **Fraud Detection** — Revenue inflation and GST gap detection
- **Lender Portal** — Application pipeline + portfolio analytics

---

## Getting Started

### Prerequisites
- Node.js 18+
- npm or yarn

### Install & Run

```bash
npm install
npm run dev
```

Then open [http://localhost:5173](http://localhost:5173).

### Build for Production

```bash
npm run build
npm run preview
```

---

## Project Structure

```
src/
├── App.jsx                     # Root component & router
├── main.jsx                    # React entry point
├── tokens.js                   # Design tokens (colours, etc.)
├── styles.js                   # Global CSS-in-JS stylesheet
├── data/
│   └── mockData.js             # Mock MSMEs, lenders & applications
├── utils/
│   └── helpers.js              # tierColor, statusColor, ScoreColor
├── components/
│   ├── GlobalNav.jsx           # Top navigation bar
│   └── SharedComponents.jsx    # TierBadge, StatusPill, ScoreGauge, FactorBars, CustomTooltip
├── pages/
│   ├── LandingPage.jsx         # Marketing / hero page
│   ├── OnboardingPage.jsx      # GSTIN + data upload flow
│   ├── MSMEDashboard.jsx       # MSME dashboard shell + consent modal
│   └── LenderPortal.jsx        # Lender pipeline + analytics
└── tabs/
    ├── OverviewTab.jsx         # Dashboard overview
    ├── ScoreTab.jsx            # Score breakdown
    ├── MarketplaceTab.jsx      # Loan marketplace
    ├── InvoicesTab.jsx         # Invoice discounting
    └── ApplicationsTab.jsx     # Loan applications tracker
```

---

## Tech Stack

- **React 18** with Vite
- **Recharts** for data visualisation
- **DM Sans & DM Serif Display** (Google Fonts)
- Pure inline styles + CSS-in-JS (no Tailwind, no extra CSS files)

---

## Demo Personas

| Persona | Business | Score | Tier |
|---------|----------|-------|------|
| Rajesh Kumar | Kumar General Store · Nagpur | 682 | 🟡 YELLOW |
| Priya Mehta | Mehta Textiles Pvt Ltd · Surat | 741 | 🟢 GREEN |
| Suresh Patel | Patel Trading Co. · Delhi | 541 | 🟠 ORANGE |

---

## License

MIT
