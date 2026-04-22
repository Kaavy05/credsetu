import T from '../tokens.js';
import { ScoreGauge, CustomTooltip } from '../components/SharedComponents.jsx';
import {
  AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer
} from "recharts";

function OverviewTab({ msme, setActiveTab }) {
  const lastMonth = msme.revenue[msme.revenue.length - 1];
  const prevMonth = msme.revenue[msme.revenue.length - 2];
  const growth = (((lastMonth.value - prevMonth.value) / prevMonth.value) * 100).toFixed(1);

  return (
    <div>
      <div className="page-header">
        <div className="page-title">Good morning, {msme.name.split(" ")[0]} 👋</div>
        <div className="page-sub">{msme.business} · {msme.city} · {msme.sector}</div>
      </div>

      {/* TOP ROW */}
      <div style={{ display: "grid", gridTemplateColumns: "1.2fr 2fr", gap: 24, marginBottom: 24 }}>
        <ScoreGauge score={msme.score} tier={msme.tier} />
        <div className="widget-grid-2" style={{ marginBottom: 0 }}>
          <div className="widget-mini">
            <div className="wm-label">Monthly Revenue</div>
            <div className="wm-val">₹{lastMonth.value}L</div>
            <div className="wm-trend" style={{ color: growth > 0 ? T.green : T.red }}>
              {growth > 0 ? "▲" : "▼"} {Math.abs(growth)}% vs last month
            </div>
          </div>
          <div className="widget-mini">
            <div className="wm-label">GST Compliance</div>
            <div className="wm-val" style={{ color: msme.factors.gstCompliance >= 80 ? T.green : T.orange }}>
              {msme.factors.gstCompliance}%
            </div>
            <div className="wm-sub">Last filed: 15 Apr 2025</div>
          </div>
          <div className="widget-mini">
            <div className="wm-label">Cash Flow Ratio</div>
            <div className="wm-val" style={{ color: T.teal }}>
              {(msme.cashflow[2].inflow / msme.cashflow[2].outflow).toFixed(2)}x
            </div>
            <div className="wm-sub">Inflow vs Outflow</div>
          </div>
          <div className="widget-mini">
            <div className="wm-label">Active Applications</div>
            <div className="wm-val">{msme.applications.length}</div>
            <div className="wm-sub" style={{ color: T.teal, cursor: "pointer", fontWeight: 600 }}
              onClick={() => setActiveTab("applications")}>View all →</div>
          </div>
        </div>
      </div>

      {/* REVENUE CHART */}
      <div className="card" style={{ marginBottom: 24 }}>
        <div className="card-title">12-Month Revenue Trend</div>
        <ResponsiveContainer width="100%" height={200}>
          <AreaChart data={msme.revenue}>
            <defs>
              <linearGradient id="revGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor={T.teal} stopOpacity={0.25} />
                <stop offset="95%" stopColor={T.teal} stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke={T.border} />
            <XAxis dataKey="month" tick={{ fontSize: 11, fill: T.slateLight }} />
            <YAxis tick={{ fontSize: 11, fill: T.slateLight }} />
            <Tooltip content={<CustomTooltip />} />
            <Area type="monotone" dataKey="value" stroke={T.teal} strokeWidth={2.5} fill="url(#revGrad)" dot={{ fill: T.teal, r: 3 }} />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      {/* CASHFLOW + TIPS */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24 }}>
        <div className="card">
          <div className="card-title">Cash Flow — Last 3 Months</div>
          <ResponsiveContainer width="100%" height={180}>
            <BarChart data={msme.cashflow}>
              <CartesianGrid strokeDasharray="3 3" stroke={T.border} />
              <XAxis dataKey="month" tick={{ fontSize: 11, fill: T.slateLight }} />
              <YAxis tick={{ fontSize: 11, fill: T.slateLight }} />
              <Tooltip content={<CustomTooltip />} />
              <Bar dataKey="inflow" fill={T.teal} radius={[4, 4, 0, 0]} name="Inflow" />
              <Bar dataKey="outflow" fill={T.saffron} radius={[4, 4, 0, 0]} name="Outflow" />
            </BarChart>
          </ResponsiveContainer>
        </div>
        <div className="card">
          <div className="card-title">Score Improvement Tips</div>
          {msme.tips.map((tip, i) => (
            <div className="tip-item" key={i}>
              <span className="tip-icon">💡</span>
              <span className="tip-text">{tip}</span>
            </div>
          ))}
          {msme.fraudFlags.length > 0 && msme.fraudFlags.map((f, i) => (
            <div className="flag-item" key={i}>
              <span className="tip-icon">🚩</span>
              <span className="tip-text" style={{ color: T.orange }}>{f}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default OverviewTab;
