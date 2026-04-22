import T from '../tokens.js';
import { tierColor } from '../utils/helpers.js';
import { TierBadge } from '../components/SharedComponents.jsx';

function LandingPage({ onNavigate }) {
  return (
    <div>
      {/* HERO */}
      <section className="hero">
        <div className="hero-grid" />
        <div className="hero-badge">🇮🇳 India's MSME Credit Infrastructure</div>
        <h1 className="hero-title">
          Formal Credit for Every<br /><span>Indian MSME</span>
        </h1>
        <p className="hero-sub">
          CredSetu aggregates your GST, UPI, and bank data to build an AI-powered credit profile — connecting you to 15+ verified lenders in minutes, not months.
        </p>
        <div className="hero-ctas">
          <button className="btn-primary" onClick={() => onNavigate("onboard")}>
            Get Your Credit Score Free →
          </button>
          <button className="btn-secondary" onClick={() => onNavigate("lender-portal")}>
            Lender Portal
          </button>
        </div>
        <div className="hero-stats">
          {[
            ["₹25Tr+", "Unmet MSME Credit Demand"],
            ["63M+", "MSMEs in India"],
            ["<24hrs", "Loan Approval Time"],
            ["15+", "Verified Lender Partners"],
          ].map(([v, l]) => (
            <div key={l}>
              <div className="hero-stat-val">{v.includes("25") ? <><span>₹25</span>Tr+</> : v}</div>
              <div className="hero-stat-label">{l}</div>
            </div>
          ))}
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="section">
        <div className="section-label">How It Works</div>
        <h2 className="section-title">From Data to Credit in 4 Steps</h2>
        <div className="steps-row">
          {[
            ["1", "Upload Your Data", "Share GST returns, bank statements, and UPI records securely."],
            ["2", "AI Scores Your Business", "Our engine analyzes 6 dimensions to generate a 0–850 credit score."],
            ["3", "Get Matched", "Instantly matched with lenders whose risk appetite fits your profile."],
            ["4", "Receive Offers", "Compare rates, tenures, and amounts — apply with one click."],
          ].map(([n, t, d]) => (
            <div className="step" key={n}>
              <div className="step-num">{n}</div>
              <div className="step-title">{t}</div>
              <div className="step-desc">{d}</div>
            </div>
          ))}
        </div>
      </section>

      {/* FEATURES */}
      <section className="section features-bg">
        <div className="section-label" style={{ color: T.teal }}>Platform Capabilities</div>
        <h2 className="section-title" style={{ color: T.white }}>Built for India's Real Economy</h2>
        <div className="features-grid">
          {[
            ["📊", "360° Credit Profile", "Aggregates GST, UPI, bank, and invoice data into a single portable business identity."],
            ["🤖", "AI Explainability", "Understand exactly why you scored what you scored — and how to improve it."],
            ["🏦", "Multi-Lender Marketplace", "Compare offers from banks, NBFCs, and fintechs side-by-side."],
            ["📄", "Invoice Discounting", "Convert outstanding invoices to immediate working capital at 85–92% advance rates."],
            ["🔒", "Consent-First Data Sharing", "You control which lenders see your data, for how long, and for what purpose."],
            ["🚩", "Fraud Detection", "Built-in revenue inflation and GST gap detection protects lenders and honest MSMEs."],
          ].map(([icon, title, desc]) => (
            <div className="feature-card" key={title}>
              <div className="feature-icon">{icon}</div>
              <div className="feature-title">{title}</div>
              <div className="feature-desc">{desc}</div>
            </div>
          ))}
        </div>
      </section>

      {/* PERSONAS */}
      <section className="section">
        <div className="section-label">Who It's For</div>
        <h2 className="section-title">From Kirana to Manufacturer</h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(280px,1fr))", gap: 24, maxWidth: 900, margin: "0 auto" }}>
          {[
            { name: "Rajesh Kumar", role: "Kirana Store Owner · Nagpur", score: 682, tier: "YELLOW", quote: "First time I understood what a lender actually needs from me.", action: "msme-dashboard", msme: "kirana" },
            { name: "Priya Mehta", role: "Textile Manufacturer · Surat", score: 741, tier: "GREEN", quote: "Got ₹25L working capital without pledging any property.", action: "msme-dashboard", msme: "manufacturer" },
          ].map(p => (
            <div className="card" key={p.name} style={{ cursor: "pointer" }} onClick={() => onNavigate("msme-dashboard", p.msme)}>
              <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 16 }}>
                <div style={{ width: 48, height: 48, borderRadius: "50%", background: T.navy, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20 }}>
                  {p.name[0]}
                </div>
                <div>
                  <div style={{ fontWeight: 700, fontSize: 15 }}>{p.name}</div>
                  <div style={{ fontSize: 12, color: T.slate }}>{p.role}</div>
                </div>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 16 }}>
                <div style={{ fontFamily: "'DM Serif Display',serif", fontSize: 36, color: tierColor(p.tier) }}>{p.score}</div>
                <TierBadge tier={p.tier} />
              </div>
              <div style={{ fontSize: 13, color: T.slate, fontStyle: "italic", lineHeight: 1.6 }}>"{p.quote}"</div>
              <div style={{ marginTop: 16, color: T.teal, fontSize: 13, fontWeight: 600 }}>View Dashboard →</div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section style={{ background: T.navy, padding: "80px 32px", textAlign: "center" }}>
        <h2 style={{ fontFamily: "'DM Serif Display',serif", fontSize: "clamp(28px,4vw,40px)", color: T.white, marginBottom: 16 }}>
          Ready to Unlock Formal Credit?
        </h2>
        <p style={{ color: "rgba(255,255,255,0.55)", maxWidth: 480, margin: "0 auto 32px", lineHeight: 1.7 }}>
          Join thousands of MSMEs building their digital credit identity on CredSetu.
        </p>
        <button className="btn-primary" style={{ fontSize: 16, padding: "16px 40px" }} onClick={() => onNavigate("onboard")}>
          Start Free — No Credit Card Required
        </button>
      </section>
    </div>
  );
}

export default LandingPage;
