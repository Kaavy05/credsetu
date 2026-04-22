import T from '../tokens.js';
import { ScoreGauge, FactorBars, TierBadge } from '../components/SharedComponents.jsx';

function ScoreTab({ msme }) {
  return (
    <div>
      <div className="page-header">
        <div className="page-title">Score Breakdown</div>
        <div className="page-sub">Understand how your {msme.score} credit score is calculated</div>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1.4fr", gap: 24 }}>
        <div>
          <ScoreGauge score={msme.score} tier={msme.tier} />
          <div className="card" style={{ marginTop: 24 }}>
            <div className="card-title">Risk Assessment</div>
            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              {[
                { label: "Overall Tier", val: <TierBadge tier={msme.tier} /> },
                { label: "Fraud Flags", val: msme.fraudFlags.length === 0 ? <span style={{ color: T.green, fontWeight: 700 }}>✓ None</span> : <span style={{ color: T.orange, fontWeight: 700 }}>{msme.fraudFlags.length} Flag(s)</span> },
                { label: "GST Compliance", val: <span style={{ fontWeight: 700, color: msme.factors.gstCompliance >= 80 ? T.green : T.orange }}>{msme.factors.gstCompliance}%</span> },
                { label: "Data Completeness", val: <span style={{ fontWeight: 700, color: T.teal }}>3/3 Sources</span> },
              ].map(({ label, val }) => (
                <div key={label} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "10px 0", borderBottom: `1px solid ${T.border}` }}>
                  <span style={{ fontSize: 13, color: T.slate }}>{label}</span>
                  {val}
                </div>
              ))}
            </div>
          </div>
        </div>
        <div className="card">
          <div className="card-title">Factor Breakdown — 6 Dimensions</div>
          <FactorBars factors={msme.factors} />
          <div style={{ marginTop: 20, padding: "14px 16px", background: T.tealFaint, borderRadius: 10 }}>
            <div style={{ fontSize: 12, fontWeight: 700, color: T.teal, marginBottom: 8 }}>📌 Score Methodology</div>
            <div style={{ fontSize: 12, color: T.slate, lineHeight: 1.7 }}>
              Each dimension is scored 0–100 and weighted to produce a final 0–850 score. Revenue Growth and GST Compliance carry the highest weights. Fraud risk is a knock-down factor — any flag reduces the final score by 30–80 points.
            </div>
          </div>
        </div>
      </div>
      {msme.fraudFlags.length > 0 && (
        <div className="card" style={{ marginTop: 24, borderColor: T.orange }}>
          <div className="card-title" style={{ color: T.orange }}>⚠️ Fraud Risk Flags</div>
          {msme.fraudFlags.map((f, i) => (
            <div className="flag-item" key={i}>
              <span style={{ fontSize: 16 }}>🚩</span>
              <span style={{ fontSize: 13, color: T.orange }}>{f}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default ScoreTab;
