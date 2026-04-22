import T from '../tokens.js';

function MarketplaceTab({ msme, lenders, onApply, appliedLoans }) {
  return (
    <div>
      <div className="page-header">
        <div className="page-title">Loan Marketplace</div>
        <div className="page-sub">
          {lenders.length} lenders matched to your profile (Score: {msme.score} · {msme.tier})
        </div>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(320px,1fr))", gap: 20 }}>
        {lenders.map(l => (
          <div className="loan-card" key={l.id}>
            <div className="loan-card-header">
              <div>
                <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                  <span style={{ fontSize: 22 }}>{l.icon}</span>
                  <div>
                    <div className="lender-name">{l.name}</div>
                    <div className="lender-type">{l.type}</div>
                  </div>
                </div>
              </div>
              <div className="match-pill">⚡ {l.match}% match</div>
            </div>
            <div className="loan-stats-row">
              <div className="loan-stat">
                <span className="loan-stat-label">Interest Rate</span>
                <span className="loan-stat-val" style={{ fontSize: 13, color: T.teal }}>{l.rate}</span>
              </div>
              <div className="loan-stat">
                <span className="loan-stat-label">Loan Amount</span>
                <span className="loan-stat-val" style={{ fontSize: 13 }}>{l.amount}</span>
              </div>
              <div className="loan-stat">
                <span className="loan-stat-label">Tenure</span>
                <span className="loan-stat-val" style={{ fontSize: 13 }}>{l.tenure}</span>
              </div>
            </div>
            <div className="loan-actions">
              {appliedLoans.includes(l.id) ? (
                <div style={{ flex: 1, background: T.greenBg, color: T.green, borderRadius: 8, padding: "10px", textAlign: "center", fontWeight: 700, fontSize: 13 }}>
                  ✓ Application Submitted
                </div>
              ) : (
                <>
                  <button className="btn-sm-teal" onClick={() => onApply(l)}>Apply Now</button>
                  <button className="btn-sm-ghost">View Details</button>
                </>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default MarketplaceTab;
