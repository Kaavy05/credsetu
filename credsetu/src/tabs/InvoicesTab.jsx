import { useState } from "react";
import T from '../tokens.js';

function InvoicesTab({ msme }) {
  const [invoices, setInvoices] = useState([
    { id: 1, buyer: "Metro Cash & Carry", amount: 4.8, due: "30 Apr", advance: null, status: "Pending" },
    { id: 2, buyer: "Reliance Retail", amount: 12.5, due: "15 May", advance: null, status: "Pending" },
  ]);
  const [submitted, setSubmitted] = useState([]);

  const handleDiscount = (id) => {
    setInvoices(iv => iv.map(i => i.id === id ? { ...i, advance: (i.amount * 0.88).toFixed(2), status: "Offer Received" } : i));
    setSubmitted(s => [...s, id]);
  };

  const advanceRate = msme.score >= 700 ? 92 : msme.score >= 650 ? 88 : 85;
  const fee = msme.score >= 700 ? 1.8 : msme.score >= 650 ? 2.4 : 3.1;

  return (
    <div>
      <div className="page-header">
        <div className="page-title">Invoice Discounting</div>
        <div className="page-sub">Convert outstanding invoices to immediate working capital</div>
      </div>
      <div className="widget-grid-3" style={{ marginBottom: 24 }}>
        <div className="widget-mini">
          <div className="wm-label">Advance Rate</div>
          <div className="wm-val" style={{ color: T.teal }}>{advanceRate}%</div>
          <div className="wm-sub">Based on your credit score</div>
        </div>
        <div className="widget-mini">
          <div className="wm-label">Discount Fee</div>
          <div className="wm-val">{fee}%</div>
          <div className="wm-sub">Monthly, competitive rate</div>
        </div>
        <div className="widget-mini">
          <div className="wm-label">Eligible Invoices</div>
          <div className="wm-val">{invoices.length}</div>
          <div className="wm-sub">Total: ₹{invoices.reduce((s, i) => s + i.amount, 0).toFixed(1)}L</div>
        </div>
      </div>
      <div className="card">
        <div className="card-title">Outstanding Invoices</div>
        {invoices.map(inv => (
          <div key={inv.id} style={{ padding: "16px 0", borderBottom: `1px solid ${T.border}`, display: "flex", alignItems: "center", justifyContent: "space-between", gap: 16 }}>
            <div>
              <div style={{ fontWeight: 700, fontSize: 15 }}>{inv.buyer}</div>
              <div style={{ fontSize: 12, color: T.slate }}>Due: {inv.due}</div>
            </div>
            <div style={{ textAlign: "right" }}>
              <div style={{ fontFamily: "'DM Serif Display',serif", fontSize: 20 }}>₹{inv.amount}L</div>
              {inv.advance && (
                <div style={{ fontSize: 12, color: T.green, fontWeight: 600 }}>Advance: ₹{inv.advance}L</div>
              )}
            </div>
            <div>
              {submitted.includes(inv.id) ? (
                <span style={{ color: T.teal, fontWeight: 700, fontSize: 13 }}>✓ Offer Received</span>
              ) : (
                <button className="btn-sm-teal" style={{ whiteSpace: "nowrap" }} onClick={() => handleDiscount(inv.id)}>
                  Discount This
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default InvoicesTab;
