// ─── MOCK DATA ────────────────────────────────────────────────────────────────

export const MOCK_MSMES = {
  kirana: {
    name: "Rajesh Kumar",
    business: "Kumar General Store",
    gstin: "27AABCK1234M1ZX",
    city: "Nagpur",
    sector: "Retail — Kirana",
    score: 682,
    tier: "YELLOW",
    factors: {
      revenueGrowth: 71,
      gstCompliance: 88,
      cashflowStability: 65,
      debtServiceCoverage: 72,
      upiVelocity: 58,
      fraudRisk: 90,
    },
    revenue: [
      { month: "May", value: 8.2 }, { month: "Jun", value: 9.1 },
      { month: "Jul", value: 8.8 }, { month: "Aug", value: 10.2 },
      { month: "Sep", value: 9.6 }, { month: "Oct", value: 11.4 },
      { month: "Nov", value: 12.1 }, { month: "Dec", value: 13.8 },
      { month: "Jan", value: 10.3 }, { month: "Feb", value: 9.9 },
      { month: "Mar", value: 11.2 }, { month: "Apr", value: 10.8 },
    ],
    cashflow: [
      { month: "Feb", inflow: 9.9, outflow: 7.2 },
      { month: "Mar", inflow: 11.2, outflow: 8.1 },
      { month: "Apr", inflow: 10.8, outflow: 7.9 },
    ],
    fraudFlags: [],
    tips: [
      "File GST returns before the 20th to improve compliance score.",
      "Maintain consistent UPI transaction volume — gaps lower velocity score.",
      "Avoid large unexplained cash withdrawals near month-end.",
    ],
    applications: [
      { lender: "Axis Finance", amount: "₹5L", status: "Under Review", date: "14 Apr" },
    ],
  },
  manufacturer: {
    name: "Priya Mehta",
    business: "Mehta Textiles Pvt Ltd",
    gstin: "24AABPM5678N1ZY",
    city: "Surat",
    sector: "Manufacturing — Textiles",
    score: 741,
    tier: "GREEN",
    factors: {
      revenueGrowth: 84,
      gstCompliance: 96,
      cashflowStability: 78,
      debtServiceCoverage: 81,
      upiVelocity: 74,
      fraudRisk: 95,
    },
    revenue: [
      { month: "May", value: 62 }, { month: "Jun", value: 67 },
      { month: "Jul", value: 71 }, { month: "Aug", value: 69 },
      { month: "Sep", value: 74 }, { month: "Oct", value: 82 },
      { month: "Nov", value: 88 }, { month: "Dec", value: 91 },
      { month: "Jan", value: 76 }, { month: "Feb", value: 79 },
      { month: "Mar", value: 84 }, { month: "Apr", value: 87 },
    ],
    cashflow: [
      { month: "Feb", inflow: 79, outflow: 58 },
      { month: "Mar", inflow: 84, outflow: 62 },
      { month: "Apr", inflow: 87, outflow: 64 },
    ],
    fraudFlags: [],
    tips: [
      "Consider TReDS platform for faster invoice discounting.",
      "Adding ERP integration (Tally) will raise your score by ~18 points.",
    ],
    applications: [
      { lender: "HDFC SME Loans", amount: "₹25L", status: "Approved", date: "10 Apr" },
      { lender: "Tata Capital Finance", amount: "₹15L", status: "Under Review", date: "16 Apr" },
    ],
  },
  trader: {
    name: "Suresh Patel",
    business: "Patel Trading Co.",
    gstin: "07AABSP9012O1ZZ",
    city: "Delhi",
    sector: "Trading — Electronics",
    score: 541,
    tier: "ORANGE",
    factors: {
      revenueGrowth: 48,
      gstCompliance: 62,
      cashflowStability: 44,
      debtServiceCoverage: 51,
      upiVelocity: 39,
      fraudRisk: 71,
    },
    revenue: [
      { month: "May", value: 18 }, { month: "Jun", value: 12 },
      { month: "Jul", value: 21 }, { month: "Aug", value: 9 },
      { month: "Sep", value: 15 }, { month: "Oct", value: 22 },
      { month: "Nov", value: 11 }, { month: "Dec", value: 19 },
      { month: "Jan", value: 8 }, { month: "Feb", value: 14 },
      { month: "Mar", value: 17 }, { month: "Apr", value: 13 },
    ],
    cashflow: [
      { month: "Feb", inflow: 14, outflow: 13.1 },
      { month: "Mar", inflow: 17, outflow: 15.8 },
      { month: "Apr", inflow: 13, outflow: 12.4 },
    ],
    fraudFlags: [
      "Revenue spike in Oct (+120%) — possible inflation flag",
      "2 months GST filing gap (Aug–Sep)",
    ],
    tips: [
      "File all pending GST returns immediately — 2-month gap is a major risk flag.",
      "Stabilize monthly revenue patterns to improve cash flow stability score.",
      "Reconcile UPI transactions with bank statement regularly.",
    ],
    applications: [],
  },
};

export const LENDERS = [
  { id: 1, name: "Axis Finance", type: "NBFC", rate: "14–18% p.a.", amount: "₹1L–₹25L", tenure: "12–36 months", minScore: 620, appetite: "YELLOW", match: 92, icon: "🏦" },
  { id: 2, name: "HDFC SME Loans", type: "Bank", rate: "11–15% p.a.", amount: "₹5L–₹2Cr", tenure: "24–60 months", minScore: 700, appetite: "GREEN", match: 88, icon: "🏛️" },
  { id: 3, name: "Tata Capital Finance", type: "NBFC", rate: "15–21% p.a.", amount: "₹50K–₹10L", tenure: "6–24 months", minScore: 580, appetite: "YELLOW", match: 79, icon: "💼" },
  { id: 4, name: "Lendingkart", type: "Fintech", rate: "18–24% p.a.", amount: "₹50K–₹2L", tenure: "3–18 months", minScore: 520, appetite: "ORANGE", match: 74, icon: "⚡" },
  { id: 5, name: "Indifi Technologies", type: "Fintech", rate: "20–30% p.a.", amount: "₹1L–₹5L", tenure: "3–12 months", minScore: 500, appetite: "ORANGE", match: 68, icon: "🚀" },
  { id: 6, name: "SBI MSME Loan", type: "PSU Bank", rate: "9–12% p.a.", amount: "₹10L–₹5Cr", tenure: "36–84 months", minScore: 720, appetite: "GREEN", match: 61, icon: "🏗️" },
];

export const LENDER_APPLICATIONS = [
  { id: 1, business: "Kumar General Store", city: "Nagpur", sector: "Retail", score: 682, tier: "YELLOW", amount: "₹5L", applied: "14 Apr", status: "Under Review", name: "Rajesh Kumar" },
  { id: 2, business: "Mehta Textiles Pvt Ltd", city: "Surat", sector: "Manufacturing", score: 741, tier: "GREEN", amount: "₹25L", applied: "10 Apr", status: "Approved", name: "Priya Mehta" },
  { id: 3, business: "Verma Pharma Dist.", city: "Pune", sector: "Distribution", score: 695, tier: "YELLOW", amount: "₹8L", applied: "12 Apr", status: "More Info Required", name: "Anita Verma" },
  { id: 4, business: "Singh Auto Parts", city: "Ludhiana", sector: "Auto", score: 721, tier: "GREEN", amount: "₹12L", applied: "11 Apr", status: "Under Review", name: "Harjeet Singh" },
  { id: 5, business: "Patel Trading Co.", city: "Delhi", sector: "Trading", score: 541, tier: "ORANGE", amount: "₹3L", applied: "15 Apr", status: "Submitted", name: "Suresh Patel" },
];
