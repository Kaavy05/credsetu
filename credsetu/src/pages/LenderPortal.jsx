import { useState } from "react";
import T from '../tokens.js';
import { LENDER_APPLICATIONS } from '../data/mockData.js';
import { ScoreColor } from '../utils/helpers.js';
import { TierBadge, StatusPill } from '../components/SharedComponents.jsx';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, PieChart, Pie, Cell
} from "recharts";

function LenderPortal({ onNavigate }) {
  const [activeTab, setActiveTab] = useState("pipeline");
  const [search, setSearch] = useState("");
  const [tierFilter, setTierFilter] = useState("ALL");
  const [statusFilter, setStatusFilter] = useState("ALL");
  const [selectedApp, setSelectedApp] = useState(null);
  const [statuses, setStatuses] = useState(
    Object.fromEntries(LENDER_APPLICATIONS.map(a => [a.id, a.status]))
  );

  const filtered = LENDER_APPLICATIONS.filter(a => {
    const matchSearch = !search || a.business.toLowerCase().includes(search.toLowerCase()) || a.name.toLowerCase().includes(search.toLowerCase());
    const matchTier = tierFilter === "ALL" || a.tier === tierFilter;
    const matchStatus = statusFilter === "ALL" || statuses[a.id] === statusFilter;
    return matchSearch && matchTier && matchStatus;
  });

  const updateStatus = (id, newStatus) => {
    setStatuses(s => ({ ...s, [id]: newStatus }));
    setSelectedApp(ap => ap ? { ...ap, status: newStatus } : null);
  };

  const statusColor = (s) => ({
    "Submitted": T.slate, "Under Review": T.teal, "More Info Required": T.saffron,
    "Approved": T.green, "Rejected": T.red,
  }[s] || T.slate);

  const sideItems = [
    { id: "pipeline", icon: "📥", label: "Application Pipeline" },
    { id: "analytics", icon: "📈", label: "Portfolio Analytics" },
  ];

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div style={{ padding: "16px", borderBottom: `1px solid rgba(255,255,255,0.07)` }}>
          <div style={{ fontSize: 12, color: "rgba(255,255,255,0.4)", marginBottom: 4 }}>Lender Portal</div>
          <div style={{ fontWeight: 700, color: T.white, fontSize: 14 }}>Amit Singh</div>
          <div style={{ fontSize: 12, color: T.teal }}>NBFC Risk Officer · Mumbai</div>
        </div>
        <div className="sidebar-section">
          {sideItems.map(item => (
            <div key={item.id} className={`sidebar-item ${activeTab === item.id ? "active" : ""}`}
              onClick={() => setActiveTab(item.id)}>
              <span className="si-icon">{item.icon}</span> {item.label}
            </div>
          ))}
          <div className="sidebar-item" onClick={() => onNavigate("landing")}>
            <span className="si-icon">🏠</span> Back to Home
          </div>
        </div>
        <div style={{ padding: "16px", marginTop: "auto" }}>
          <div style={{ background: "rgba(14,124,123,0.12)", borderRadius: 10, padding: "12px 14px" }}>
            <div style={{ fontSize: 11, color: T.teal, fontWeight: 700, marginBottom: 6 }}>PORTFOLIO SUMMARY</div>
            {[
              ["Total Pipeline", `${LENDER_APPLICATIONS.length} apps`],
              ["Avg Score", "660"],
              ["Approval Rate", "38%"],
            ].map(([k, v]) => (
              <div key={k} style={{ display: "flex", justifyContent: "space-between", fontSize: 12, color: "rgba(255,255,255,0.6)", padding: "3px 0" }}>
                <span>{k}</span><span style={{ color: T.white, fontWeight: 600 }}>{v}</span>
              </div>
            ))}
          </div>
        </div>
      </aside>

      <main className="main-content">
        {activeTab === "pipeline" && (
          <div>
            <div className="page-header">
              <div className="page-title">Application Pipeline</div>
              <div className="page-sub">{filtered.length} of {LENDER_APPLICATIONS.length} applications</div>
            </div>

            <div className="widget-grid-4" style={{ marginBottom: 24 }}>
              {[
                { label: "Total Apps", val: LENDER_APPLICATIONS.length, color: T.navy },
                { label: "Under Review", val: LENDER_APPLICATIONS.filter(a => a.status === "Under Review").length, color: T.teal },
                { label: "Approved", val: LENDER_APPLICATIONS.filter(a => a.status === "Approved").length, color: T.green },
                { label: "Avg Score", val: Math.round(LENDER_APPLICATIONS.reduce((s, a) => s + a.score, 0) / LENDER_APPLICATIONS.length), color: T.saffron },
              ].map(w => (
                <div className="widget-mini" key={w.label}>
                  <div className="wm-label">{w.label}</div>
                  <div className="wm-val" style={{ color: w.color }}>{w.val}</div>
                </div>
              ))}
            </div>

            <div className="filter-row">
              <input className="search-input" placeholder="Search by business or name…"
                value={search} onChange={e => setSearch(e.target.value)} />
              <select className="filter-select" value={tierFilter} onChange={e => setTierFilter(e.target.value)}>
                <option value="ALL">All Tiers</option>
                <option value="GREEN">GREEN</option>
                <option value="YELLOW">YELLOW</option>
                <option value="ORANGE">ORANGE</option>
                <option value="RED">RED</option>
              </select>
              <select className="filter-select" value={statusFilter} onChange={e => setStatusFilter(e.target.value)}>
                <option value="ALL">All Statuses</option>
                <option value="Submitted">Submitted</option>
                <option value="Under Review">Under Review</option>
                <option value="More Info Required">More Info Required</option>
                <option value="Approved">Approved</option>
                <option value="Rejected">Rejected</option>
              </select>
            </div>

            <div className="card" style={{ padding: 0, overflow: "hidden" }}>
              <table className="app-table">
                <thead>
                  <tr>
                    <th>Business</th><th>Score</th><th>Tier</th><th>Amount</th><th>Applied</th><th>Status</th><th></th>
                  </tr>
                </thead>
                <tbody>
                  {filtered.map(a => (
                    <tr key={a.id} style={{ cursor: "pointer" }} onClick={() => setSelectedApp(a)}>
                      <td>
                        <div style={{ fontWeight: 700 }}>{a.business}</div>
                        <div style={{ fontSize: 12, color: T.slate }}>{a.name} · {a.city}</div>
                      </td>
                      <td>
                        <span style={{ fontFamily: "'DM Serif Display',serif", fontSize: 20, color: ScoreColor(a.score) }}>{a.score}</span>
                      </td>
                      <td><TierBadge tier={a.tier} /></td>
                      <td style={{ fontWeight: 600 }}>{a.amount}</td>
                      <td style={{ color: T.slate }}>{a.applied}</td>
                      <td><StatusPill status={statuses[a.id]} /></td>
                      <td style={{ color: T.teal, fontWeight: 600, fontSize: 13 }}>View →</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* DETAIL PANEL */}
            {selectedApp && (
              <div className="modal-overlay" onClick={() => setSelectedApp(null)}>
                <div className="modal" style={{ maxWidth: 560 }} onClick={e => e.stopPropagation()}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 20 }}>
                    <div>
                      <div className="modal-title">{selectedApp.business}</div>
                      <div style={{ color: T.slate, fontSize: 14 }}>{selectedApp.name} · {selectedApp.city} · {selectedApp.sector}</div>
                    </div>
                    <button onClick={() => setSelectedApp(null)} style={{ background: "none", border: "none", fontSize: 20, cursor: "pointer", color: T.slate }}>✕</button>
                  </div>

                  <div style={{ display: "flex", gap: 16, marginBottom: 20 }}>
                    <div style={{ flex: 1, background: T.offwhite, borderRadius: 12, padding: 16, textAlign: "center" }}>
                      <div style={{ fontFamily: "'DM Serif Display',serif", fontSize: 40, color: ScoreColor(selectedApp.score) }}>{selectedApp.score}</div>
                      <div style={{ fontSize: 12, color: T.slate }}>Credit Score</div>
                      <div style={{ marginTop: 8 }}><TierBadge tier={selectedApp.tier} /></div>
                    </div>
                    <div style={{ flex: 2 }}>
                      {[
                        ["Loan Amount Requested", selectedApp.amount],
                        ["Sector", selectedApp.sector],
                        ["Application Date", selectedApp.applied],
                        ["Current Status", <StatusPill status={statuses[selectedApp.id]} />],
                      ].map(([k, v]) => (
                        <div key={k} style={{ display: "flex", justifyContent: "space-between", padding: "8px 0", borderBottom: `1px solid ${T.border}`, fontSize: 13 }}>
                          <span style={{ color: T.slate }}>{k}</span>
                          <span style={{ fontWeight: 600 }}>{v}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div style={{ fontSize: 12, fontWeight: 700, letterSpacing: "0.8px", color: T.slate, textTransform: "uppercase", marginBottom: 10 }}>UPDATE APPLICATION STATUS</div>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginBottom: 20 }}>
                    {["Under Review", "More Info Required", "Approved", "Rejected"].map(s => (
                      <button key={s} onClick={() => updateStatus(selectedApp.id, s)}
                        style={{
                          padding: "8px 14px", borderRadius: 8, fontSize: 12, fontWeight: 700, cursor: "pointer",
                          background: statuses[selectedApp.id] === s ? statusColor(s) + "22" : T.offwhite,
                          border: `1.5px solid ${statuses[selectedApp.id] === s ? statusColor(s) : T.border}`,
                          color: statuses[selectedApp.id] === s ? statusColor(s) : T.slate,
                          transition: "all 0.16s",
                        }}>
                        {s}
                      </button>
                    ))}
                  </div>
                  <button className="btn-sm-teal" style={{ width: "100%" }} onClick={() => setSelectedApp(null)}>Close</button>
                </div>
              </div>
            )}
          </div>
        )}

        {activeTab === "analytics" && (
          <div>
            <div className="page-header">
              <div className="page-title">Portfolio Analytics</div>
              <div className="page-sub">Overview of your MSME lending pipeline on CredSetu</div>
            </div>
            <div className="widget-grid-4" style={{ marginBottom: 24 }}>
              {[
                { label: "Total Pipeline Value", val: "₹53L", sub: "Across 5 applications" },
                { label: "Average Credit Score", val: "660", sub: "Above platform median" },
                { label: "GREEN Tier Apps", val: "2", sub: "Lowest risk" },
                { label: "Approval Rate", val: "38%", sub: "vs industry 28%" },
              ].map(w => (
                <div className="widget-mini" key={w.label}>
                  <div className="wm-label">{w.label}</div>
                  <div className="wm-val">{w.val}</div>
                  <div className="wm-sub">{w.sub}</div>
                </div>
              ))}
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24 }}>
              <div className="card">
                <div className="card-title">Score Distribution</div>
                <ResponsiveContainer width="100%" height={200}>
                  <BarChart data={[
                    { range: "500–580", count: 1, fill: T.orange },
                    { range: "580–650", count: 0, fill: T.yellow },
                    { range: "650–720", count: 2, fill: T.teal },
                    { range: "720–850", count: 2, fill: T.green },
                  ]}>
                    <CartesianGrid strokeDasharray="3 3" stroke={T.border} />
                    <XAxis dataKey="range" tick={{ fontSize: 11, fill: T.slateLight }} />
                    <YAxis tick={{ fontSize: 11, fill: T.slateLight }} />
                    <Tooltip />
                    <Bar dataKey="count" radius={[4, 4, 0, 0]}>
                      {[T.orange, T.yellow, T.teal, T.green].map((c, i) => (
                        <Cell key={i} fill={c} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
              <div className="card">
                <div className="card-title">Application Status Breakdown</div>
                <ResponsiveContainer width="100%" height={200}>
                  <PieChart>
                    <Pie data={[
                      { name: "Under Review", value: 2, color: T.teal },
                      { name: "Approved", value: 1, color: T.green },
                      { name: "More Info Req.", value: 1, color: T.saffron },
                      { name: "Submitted", value: 1, color: T.slate },
                    ]} cx="50%" cy="50%" innerRadius={50} outerRadius={80} dataKey="value">
                      {[T.teal, T.green, T.saffron, T.slate].map((c, i) => (
                        <Cell key={i} fill={c} />
                      ))}
                    </Pie>
                    <Tooltip formatter={(v, n) => [v, n]} />
                  </PieChart>
                </ResponsiveContainer>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 10, justifyContent: "center", marginTop: 8 }}>
                  {[["Under Review", T.teal], ["Approved", T.green], ["More Info", T.saffron], ["Submitted", T.slate]].map(([l, c]) => (
                    <div key={l} style={{ display: "flex", alignItems: "center", gap: 5, fontSize: 11 }}>
                      <div style={{ width: 8, height: 8, borderRadius: "50%", background: c }} />
                      <span style={{ color: T.slate }}>{l}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}

export default LenderPortal;
