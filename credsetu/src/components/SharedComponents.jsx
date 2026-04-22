import T from '../tokens.js';
import { tierColor, statusColor } from '../utils/helpers.js';

export function TierBadge({ tier }) {
  const colors = { GREEN: T.green, YELLOW: T.yellow, ORANGE: T.orange, RED: T.red };
  const bgs = { GREEN: T.greenBg, YELLOW: T.yellowBg, ORANGE: T.orangeBg, RED: T.redBg };
  return (
    <span style={{
      display: "inline-flex", alignItems: "center", gap: 5,
      padding: "4px 12px", borderRadius: 20,
      background: bgs[tier], color: colors[tier],
      fontSize: 11, fontWeight: 700, letterSpacing: "0.8px",
    }}>
      <span style={{ width: 6, height: 6, borderRadius: "50%", background: colors[tier] }} />
      {tier}
    </span>
  );
}

export function StatusPill({ status }) {
  const color = statusColor(status);
  return (
    <span style={{
      display: "inline-flex", alignItems: "center", gap: 5,
      padding: "4px 10px", borderRadius: 20,
      background: color + "18", color,
      fontSize: 11, fontWeight: 700,
    }}>
      {status}
    </span>
  );
}

export function ScoreGauge({ score, tier }) {
  const pct = (score / 850) * 100;
  return (
    <div className="score-gauge-wrap">
      <div style={{ display: "flex", alignItems: "flex-end", gap: 4 }}>
        <div className="score-number" style={{ color: tierColor(tier) }}>{score}</div>
        <div className="score-max">/850</div>
      </div>
      <div style={{ fontSize: 13, color: "rgba(255,255,255,0.5)", marginTop: 4 }}>Credit Score</div>
      <TierBadge tier={tier} />
      <div className="score-bar-track">
        <div className="score-bar-fill" style={{ width: `${pct}%` }} />
      </div>
      <div className="score-range-labels">
        <span>0 — Very Poor</span><span>425 — Fair</span><span>650 — Good</span><span>850 — Excellent</span>
      </div>
    </div>
  );
}

export function FactorBars({ factors }) {
  const labels = {
    revenueGrowth: "Revenue Growth",
    gstCompliance: "GST Compliance",
    cashflowStability: "Cashflow Stability",
    debtServiceCoverage: "Debt Service Coverage",
    upiVelocity: "UPI Payment Velocity",
    fraudRisk: "Fraud Risk Score",
  };
  return (
    <div>
      {Object.entries(factors).map(([key, val]) => (
        <div className="factor-row" key={key}>
          <div className="factor-header">
            <span className="factor-name">{labels[key]}</span>
            <span className="factor-val">{val}/100</span>
          </div>
          <div className="factor-track">
            <div className="factor-fill" style={{ width: `${val}%`, background: val >= 75 ? T.green : val >= 55 ? T.teal : val >= 40 ? T.yellow : T.red }} />
          </div>
        </div>
      ))}
    </div>
  );
}

export function CustomTooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null;
  return (
    <div style={{ background: T.navy, border: `1px solid rgba(255,255,255,0.1)`, borderRadius: 10, padding: "10px 16px" }}>
      <div style={{ color: "rgba(255,255,255,0.5)", fontSize: 11, marginBottom: 4 }}>{label}</div>
      {payload.map((p, i) => (
        <div key={i} style={{ color: p.color || T.teal, fontSize: 14, fontWeight: 700 }}>
          ₹{p.value}{p.value < 100 ? "L" : ""}
        </div>
      ))}
    </div>
  );
}
