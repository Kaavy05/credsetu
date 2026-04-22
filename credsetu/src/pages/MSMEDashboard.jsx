import { useState } from "react";
import T from '../tokens.js';
import { MOCK_MSMES, LENDERS } from '../data/mockData.js';
import OverviewTab from '../tabs/OverviewTab.jsx';
import ScoreTab from '../tabs/ScoreTab.jsx';
import MarketplaceTab from '../tabs/MarketplaceTab.jsx';
import InvoicesTab from '../tabs/InvoicesTab.jsx';
import ApplicationsTab from '../tabs/ApplicationsTab.jsx';

function MSMEDashboard({ msmeKey, onNavigate }) {
  const [activeTab, setActiveTab] = useState("overview");
  const [consentModal, setConsentModal] = useState(null);
  const [appliedLoans, setAppliedLoans] = useState([]);
  const [selectedMsme, setSelectedMsme] = useState(msmeKey || "kirana");
  const msme = MOCK_MSMES[selectedMsme];

  const visibleLenders = LENDERS.filter(l => l.minScore <= msme.score + 20);

  const handleApply = (lender) => setConsentModal(lender);
  const handleConsent = () => {
    setAppliedLoans(a => [...a, consentModal.id]);
    setConsentModal(null);
  };

  const sideItems = [
    { id: "overview", icon: "📊", label: "Overview" },
    { id: "score", icon: "🎯", label: "Score Breakdown" },
    { id: "marketplace", icon: "🏦", label: "Loan Marketplace" },
    { id: "invoices", icon: "📄", label: "Invoice Discounting" },
    { id: "applications", icon: "📝", label: "My Applications" },
  ];

  return (
    <div className="app-shell">
      {/* SIDEBAR */}
      <aside className="sidebar">
        <div style={{ padding: "0 16px 16px", borderBottom: `1px solid rgba(255,255,255,0.07)` }}>
          <div style={{ fontSize: 12, color: "rgba(255,255,255,0.4)", marginBottom: 8 }}>Logged in as</div>
          <div style={{ fontWeight: 700, color: T.white, fontSize: 14 }}>{msme.name}</div>
          <div style={{ fontSize: 12, color: T.teal }}>{msme.business}</div>
          <div style={{ marginTop: 10 }}>
            <select
              className="filter-select"
              style={{ width: "100%", background: "rgba(255,255,255,0.07)", color: T.white, borderColor: "rgba(255,255,255,0.1)", fontSize: 12 }}
              value={selectedMsme}
              onChange={e => { setSelectedMsme(e.target.value); setActiveTab("overview"); }}
            >
              <option value="kirana">Rajesh — Kirana</option>
              <option value="manufacturer">Priya — Textiles</option>
              <option value="trader">Suresh — Trader</option>
            </select>
          </div>
        </div>
        <div className="sidebar-section">
          <div className="sidebar-label">Dashboard</div>
          {sideItems.map(item => (
            <div key={item.id} className={`sidebar-item ${activeTab === item.id ? "active" : ""}`}
              onClick={() => setActiveTab(item.id)}>
              <span className="si-icon">{item.icon}</span> {item.label}
            </div>
          ))}
        </div>
        <div className="sidebar-section">
          <div className="sidebar-label">Account</div>
          <div className="sidebar-item" onClick={() => onNavigate("landing")}>
            <span className="si-icon">🏠</span> Back to Home
          </div>
          <div className="sidebar-item" onClick={() => onNavigate("lender-portal")}>
            <span className="si-icon">🏦</span> Lender Portal
          </div>
        </div>
      </aside>

      {/* MAIN */}
      <main className="main-content">
        {activeTab === "overview" && <OverviewTab msme={msme} setActiveTab={setActiveTab} />}
        {activeTab === "score" && <ScoreTab msme={msme} />}
        {activeTab === "marketplace" && (
          <MarketplaceTab msme={msme} lenders={visibleLenders} onApply={handleApply} appliedLoans={appliedLoans} />
        )}
        {activeTab === "invoices" && <InvoicesTab msme={msme} />}
        {activeTab === "applications" && <ApplicationsTab msme={msme} />}
      </main>

      {/* CONSENT MODAL */}
      {consentModal && (
        <div className="modal-overlay" onClick={() => setConsentModal(null)}>
          <div className="modal" onClick={e => e.stopPropagation()}>
            <div className="modal-title">📋 Data Sharing Consent</div>
            <p className="modal-sub">
              Before applying, we need your explicit consent to share your business data with this lender.
            </p>
            <div className="consent-box">
              We will share your <strong>business revenue history</strong>, <strong>GST filing record (12 months)</strong>, and <strong>UPI transaction summary</strong> with <strong>{consentModal.name}</strong> for the purpose of evaluating your loan application. This data will be accessible for <strong>30 days</strong> from the date of sharing and will not be used for any other purpose.
            </div>
            <div style={{ fontSize: 12, color: T.slate, marginBottom: 20, lineHeight: 1.6 }}>
              By clicking "I Agree & Apply", you confirm that you have read and understood the data sharing terms. You can revoke access at any time from your dashboard.
            </div>
            <div className="modal-actions">
              <button className="btn-sm-ghost" onClick={() => setConsentModal(null)}>Cancel</button>
              <button className="btn-sm-teal" onClick={handleConsent}>I Agree & Apply →</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default MSMEDashboard;
