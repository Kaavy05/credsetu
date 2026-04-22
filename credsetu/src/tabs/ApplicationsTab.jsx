import T from '../tokens.js';
import { StatusPill } from '../components/SharedComponents.jsx';

function ApplicationsTab({ msme }) {
  const allApps = [
    ...msme.applications,
    ...(msme.name === "Priya Mehta"
      ? [{ lender: "Tata Capital Finance", amount: "₹15L", status: "Under Review", date: "16 Apr" }]
      : []),
  ];

  return (
    <div>
      <div className="page-header">
        <div className="page-title">My Applications</div>
        <div className="page-sub">Track the status of your loan applications</div>
      </div>
      {allApps.length === 0 ? (
        <div className="card" style={{ textAlign: "center", padding: "48px 24px" }}>
          <div style={{ fontSize: 40, marginBottom: 16 }}>📭</div>
          <div style={{ fontFamily: "'DM Serif Display',serif", fontSize: 20, marginBottom: 8 }}>No applications yet</div>
          <div style={{ color: T.slate, marginBottom: 20, fontSize: 14 }}>
            Head to the Loan Marketplace to find and apply for loans matching your profile.
          </div>
        </div>
      ) : (
        <div className="card">
          <table className="app-table">
            <thead>
              <tr>
                <th>Lender</th><th>Amount</th><th>Applied</th><th>Status</th>
              </tr>
            </thead>
            <tbody>
              {allApps.map((a, i) => (
                <tr key={i}>
                  <td style={{ fontWeight: 600 }}>{a.lender}</td>
                  <td>{a.amount}</td>
                  <td style={{ color: T.slate }}>{a.date}</td>
                  <td><StatusPill status={a.status} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export default ApplicationsTab;
