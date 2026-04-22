function GlobalNav({ page, onNavigate }) {
  return (
    <nav className="nav">
      <div className="nav-logo" onClick={() => onNavigate("landing")} style={{ cursor: "pointer" }}>
        <span>Cred</span>Setu
        <span className="nav-pill">MVP Demo</span>
      </div>
      <div className="nav-right">
        {page === "landing" && (
          <>
            <button className="nav-btn nav-btn-ghost" onClick={() => onNavigate("lender-portal")}>Lender Portal</button>
            <button className="nav-btn nav-btn-primary" onClick={() => onNavigate("onboard")}>Get Started</button>
          </>
        )}
        {(page === "msme-dashboard" || page === "lender-portal") && (
          <button className="nav-btn nav-btn-ghost" onClick={() => onNavigate("landing")}>← Home</button>
        )}
        {page === "onboard" && (
          <button className="nav-btn nav-btn-ghost" onClick={() => onNavigate("landing")}>← Back</button>
        )}
      </div>
    </nav>
  );
}

export default GlobalNav;
