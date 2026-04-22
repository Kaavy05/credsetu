import { useState } from "react";
import T from '../tokens.js';

function OnboardingPage({ onNavigate }) {
  const [step, setStep] = useState(0);
  const [form, setForm] = useState({ gstin: "", business: "", city: "", sector: "" });
  const [uploaded, setUploaded] = useState({ bank: false, gst: false, upi: false });
  const [loading, setLoading] = useState(false);

  const steps = ["Business Info", "Upload Data", "Processing"];

  const handleDemoData = (type) => setUploaded(u => ({ ...u, [type]: true }));

  const handleAnalyze = () => {
    setLoading(true);
    setTimeout(() => { setLoading(false); onNavigate("msme-dashboard", "kirana"); }, 2200);
  };

  return (
    <div style={{ minHeight: "calc(100vh - 60px)", paddingTop: 60, background: T.offwhite }}>
      <div className="onboard-wrap">
        <div style={{ textAlign: "center", marginBottom: 32, marginTop: 16 }}>
          <div style={{ fontFamily: "'DM Serif Display',serif", fontSize: 28, color: T.navy }}>
            {step === 0 ? "Tell us about your business" : step === 1 ? "Upload your financial data" : "Analysing your profile…"}
          </div>
          <div style={{ color: T.slate, fontSize: 14, marginTop: 8 }}>
            {step === 0 ? "We'll build your credit profile in minutes." : step === 1 ? "Use Demo Data to explore instantly." : "Our AI is scoring your business across 6 dimensions."}
          </div>
        </div>

        <div className="step-indicator">
          {steps.map((s, i) => (
            <div key={s} className={`step-dot ${i < step ? "done" : i === step ? "active" : ""}`} />
          ))}
        </div>

        {step === 0 && (
          <div className="card">
            <div className="form-group">
              <label className="form-label">GSTIN (GST Identification Number)</label>
              <input className="form-input" placeholder="e.g. 27AABCK1234M1ZX"
                value={form.gstin} onChange={e => setForm(f => ({ ...f, gstin: e.target.value }))} />
            </div>
            <div className="form-group">
              <label className="form-label">Business Name</label>
              <input className="form-input" placeholder="e.g. Kumar General Store"
                value={form.business} onChange={e => setForm(f => ({ ...f, business: e.target.value }))} />
            </div>
            <div className="form-group">
              <label className="form-label">City</label>
              <input className="form-input" placeholder="e.g. Nagpur"
                value={form.city} onChange={e => setForm(f => ({ ...f, city: e.target.value }))} />
            </div>
            <div className="form-group">
              <label className="form-label">Sector</label>
              <select className="form-input" value={form.sector} onChange={e => setForm(f => ({ ...f, sector: e.target.value }))}>
                <option value="">Select sector…</option>
                {["Retail — Kirana", "Manufacturing — Textiles", "Manufacturing — Food", "Trading — Electronics", "Services — IT", "Distribution — Pharma", "Auto — Parts"].map(s => (
                  <option key={s}>{s}</option>
                ))}
              </select>
            </div>
            <button className="btn-primary" style={{ width: "100%", marginTop: 8 }} onClick={() => setStep(1)}>
              Continue →
            </button>
          </div>
        )}

        {step === 1 && (
          <div>
            {[
              { key: "bank", icon: "🏦", title: "Bank Statement (12 months)", sub: "CSV format — date, description, debit, credit, balance" },
              { key: "gst", icon: "📋", title: "GSTR-3B Returns (12 months)", sub: "CSV format — month, taxable_value, cgst, sgst, filing_date" },
              { key: "upi", icon: "📱", title: "UPI Transaction Summary", sub: "CSV format — date, amount, counterparty, type" },
            ].map(({ key, icon, title, sub }) => (
              <div key={key} className="card" style={{ marginBottom: 16 }}>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 12 }}>
                  <div>
                    <div style={{ fontWeight: 600, fontSize: 15 }}>{icon} {title}</div>
                    <div style={{ fontSize: 12, color: T.slate, marginTop: 3 }}>{sub}</div>
                  </div>
                  {uploaded[key] && <span style={{ color: T.green, fontWeight: 700, fontSize: 13 }}>✓ Ready</span>}
                </div>
                {!uploaded[key] ? (
                  <div>
                    <div className="upload-zone" onClick={() => handleDemoData(key)}>
                      <div className="upload-icon">📤</div>
                      <div className="upload-title">Click to upload CSV</div>
                      <div className="upload-sub">or drag and drop here</div>
                    </div>
                    <div style={{ textAlign: "center" }}>
                      <span className="demo-link" onClick={() => handleDemoData(key)}>Use Demo Data instead</span>
                    </div>
                  </div>
                ) : (
                  <div style={{ background: T.greenBg, borderRadius: 8, padding: "10px 14px", color: T.green, fontSize: 13, fontWeight: 600 }}>
                    ✓ Demo data loaded — 12 months of data ready
                  </div>
                )}
              </div>
            ))}
            <button className="btn-primary" style={{ width: "100%", marginTop: 8 }}
              onClick={() => { setStep(2); handleAnalyze(); }}>
              Analyse My Business →
            </button>
          </div>
        )}

        {step === 2 && (
          <div className="card" style={{ textAlign: "center", padding: "48px 24px" }}>
            <div style={{ fontSize: 48, marginBottom: 24 }}>⚙️</div>
            <div style={{ fontFamily: "'DM Serif Display',serif", fontSize: 22, color: T.navy, marginBottom: 12 }}>
              {loading ? "Scoring your business…" : "Score ready!"}
            </div>
            {loading ? (
              <div>
                {["Parsing financial data", "Running fraud detection", "Calculating credit score", "Matching lenders"].map((s, i) => (
                  <div key={s} style={{ display: "flex", alignItems: "center", gap: 10, padding: "8px 0", borderBottom: `1px solid ${T.border}`, textAlign: "left" }}>
                    <span style={{ animation: `pulse 1.5s ease ${i * 0.3}s infinite`, fontSize: 16 }}>⏳</span>
                    <span style={{ fontSize: 14, color: T.slate }}>{s}</span>
                  </div>
                ))}
              </div>
            ) : (
              <button className="btn-primary" style={{ marginTop: 16 }} onClick={() => onNavigate("msme-dashboard", "kirana")}>
                View My Dashboard →
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export default OnboardingPage;
