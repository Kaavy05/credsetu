import T from './tokens.js';

const css = `
  @import url('https://fonts.googleapis.com/css2?family=DM+Serif+Display:ital@0;1&family=DM+Sans:wght@300;400;500;600;700&display=swap');

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  body {
    font-family: 'DM Sans', sans-serif;
    background: ${T.offwhite};
    color: ${T.navy};
    min-height: 100vh;
    -webkit-font-smoothing: antialiased;
  }

  /* SCROLLBAR */
  ::-webkit-scrollbar { width: 6px; height: 6px; }
  ::-webkit-scrollbar-track { background: ${T.offwhite}; }
  ::-webkit-scrollbar-thumb { background: ${T.border}; border-radius: 3px; }

  /* GLOBAL NAV */
  .nav {
    position: fixed; top: 0; left: 0; right: 0; z-index: 100;
    background: ${T.navy};
    height: 60px;
    display: flex; align-items: center; justify-content: space-between;
    padding: 0 32px;
    box-shadow: 0 2px 16px rgba(11,31,58,0.18);
  }
  .nav-logo {
    font-family: 'DM Serif Display', serif;
    font-size: 22px; color: ${T.white};
    letter-spacing: -0.3px;
    display: flex; align-items: center; gap: 10px;
  }
  .nav-logo span { color: ${T.teal}; }
  .nav-pill {
    background: ${T.tealFaint}; color: ${T.teal};
    font-size: 11px; font-weight: 600; letter-spacing: 0.5px;
    padding: 4px 10px; border-radius: 20px;
  }
  .nav-right { display: flex; align-items: center; gap: 16px; }
  .nav-btn {
    font-family: 'DM Sans', sans-serif;
    font-size: 13px; font-weight: 500;
    padding: 8px 18px; border-radius: 8px;
    border: none; cursor: pointer;
    transition: all 0.18s ease;
  }
  .nav-btn-ghost { background: transparent; color: ${T.slateLight}; }
  .nav-btn-ghost:hover { color: ${T.white}; }
  .nav-btn-primary { background: ${T.teal}; color: ${T.white}; }
  .nav-btn-primary:hover { background: ${T.tealLight}; transform: translateY(-1px); }

  /* HERO */
  .hero {
    min-height: 100vh;
    background: linear-gradient(135deg, ${T.navy} 0%, #0d2a4a 55%, #0a2238 100%);
    display: flex; flex-direction: column;
    align-items: center; justify-content: center;
    padding: 80px 24px 64px;
    position: relative; overflow: hidden;
  }
  .hero::before {
    content: '';
    position: absolute; inset: 0;
    background: radial-gradient(ellipse 80% 60% at 50% 40%, rgba(14,124,123,0.15) 0%, transparent 70%);
    pointer-events: none;
  }
  .hero-grid {
    position: absolute; inset: 0;
    background-image: linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px),
                      linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px);
    background-size: 48px 48px;
    pointer-events: none;
  }
  .hero-badge {
    background: rgba(14,124,123,0.2);
    border: 1px solid rgba(14,124,123,0.4);
    color: ${T.teal};
    font-size: 12px; font-weight: 600; letter-spacing: 1px;
    padding: 6px 16px; border-radius: 20px;
    margin-bottom: 24px;
    animation: fadeInUp 0.6s ease both;
  }
  .hero-title {
    font-family: 'DM Serif Display', serif;
    font-size: clamp(38px, 6vw, 68px);
    color: ${T.white};
    text-align: center;
    line-height: 1.1;
    max-width: 820px;
    animation: fadeInUp 0.6s ease 0.1s both;
  }
  .hero-title span { color: ${T.teal}; }
  .hero-sub {
    font-size: clamp(14px, 2vw, 18px);
    color: rgba(255,255,255,0.6);
    text-align: center;
    max-width: 560px;
    line-height: 1.7;
    margin-top: 20px;
    animation: fadeInUp 0.6s ease 0.2s both;
  }
  .hero-ctas {
    display: flex; gap: 16px; margin-top: 40px;
    animation: fadeInUp 0.6s ease 0.3s both;
    flex-wrap: wrap; justify-content: center;
  }
  .btn-primary {
    background: ${T.teal}; color: ${T.white};
    font-family: 'DM Sans', sans-serif;
    font-size: 15px; font-weight: 600;
    padding: 14px 32px; border-radius: 10px;
    border: none; cursor: pointer;
    transition: all 0.2s ease;
    box-shadow: 0 4px 20px rgba(14,124,123,0.35);
  }
  .btn-primary:hover { background: ${T.tealLight}; transform: translateY(-2px); box-shadow: 0 8px 28px rgba(14,124,123,0.45); }
  .btn-secondary {
    background: transparent; color: ${T.white};
    font-family: 'DM Sans', sans-serif;
    font-size: 15px; font-weight: 500;
    padding: 14px 32px; border-radius: 10px;
    border: 1px solid rgba(255,255,255,0.2); cursor: pointer;
    transition: all 0.2s ease;
  }
  .btn-secondary:hover { background: rgba(255,255,255,0.08); border-color: rgba(255,255,255,0.4); }

  .hero-stats {
    display: flex; gap: 48px; margin-top: 64px;
    padding-top: 40px;
    border-top: 1px solid rgba(255,255,255,0.1);
    animation: fadeInUp 0.6s ease 0.4s both;
    flex-wrap: wrap; justify-content: center;
  }
  .hero-stat-val {
    font-family: 'DM Serif Display', serif;
    font-size: 32px; color: ${T.white};
    text-align: center;
  }
  .hero-stat-val span { color: ${T.teal}; }
  .hero-stat-label { font-size: 12px; color: rgba(255,255,255,0.45); text-align: center; margin-top: 4px; letter-spacing: 0.5px; }

  /* HOW IT WORKS */
  .section { padding: 96px 32px; }
  .section-label {
    font-size: 11px; font-weight: 700; letter-spacing: 2px;
    color: ${T.teal}; text-transform: uppercase;
    text-align: center; margin-bottom: 12px;
  }
  .section-title {
    font-family: 'DM Serif Display', serif;
    font-size: clamp(28px, 4vw, 42px);
    text-align: center; color: ${T.navy};
    line-height: 1.15; max-width: 600px; margin: 0 auto 56px;
  }
  .steps-row {
    display: flex; gap: 0;
    max-width: 900px; margin: 0 auto;
    position: relative;
  }
  .steps-row::before {
    content: '';
    position: absolute; top: 28px; left: 10%; right: 10%; height: 2px;
    background: linear-gradient(90deg, ${T.teal}, ${T.tealLight}, ${T.saffron});
    z-index: 0;
  }
  .step {
    flex: 1; text-align: center; position: relative; z-index: 1;
    padding: 0 16px;
  }
  .step-num {
    width: 56px; height: 56px; border-radius: 50%;
    background: ${T.navy}; color: ${T.white};
    font-size: 20px; font-weight: 700;
    display: flex; align-items: center; justify-content: center;
    margin: 0 auto 20px; position: relative;
    border: 3px solid ${T.teal};
    box-shadow: 0 0 0 6px ${T.offwhite};
  }
  .step-title { font-weight: 700; font-size: 15px; color: ${T.navy}; margin-bottom: 8px; }
  .step-desc { font-size: 13px; color: ${T.slate}; line-height: 1.6; }

  /* FEATURES GRID */
  .features-bg { background: ${T.navy}; }
  .features-grid {
    display: grid; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
    gap: 24px; max-width: 1100px; margin: 0 auto;
  }
  .feature-card {
    background: rgba(255,255,255,0.05);
    border: 1px solid rgba(255,255,255,0.08);
    border-radius: 16px; padding: 28px 24px;
    transition: all 0.22s ease;
  }
  .feature-card:hover { background: rgba(255,255,255,0.09); border-color: rgba(14,124,123,0.4); transform: translateY(-3px); }
  .feature-icon { font-size: 28px; margin-bottom: 16px; }
  .feature-title { font-weight: 600; font-size: 16px; color: ${T.white}; margin-bottom: 8px; }
  .feature-desc { font-size: 13px; color: rgba(255,255,255,0.5); line-height: 1.65; }

  /* DASHBOARD LAYOUT */
  .app-shell {
    display: flex; min-height: 100vh; padding-top: 60px;
  }
  .sidebar {
    width: 240px; min-height: calc(100vh - 60px);
    background: ${T.navy};
    padding: 24px 0; position: fixed; top: 60px; left: 0; bottom: 0;
    overflow-y: auto;
    border-right: 1px solid rgba(255,255,255,0.06);
    z-index: 50;
  }
  .sidebar-section {
    padding: 0 16px; margin-bottom: 8px;
  }
  .sidebar-label {
    font-size: 10px; font-weight: 700; letter-spacing: 1.5px;
    color: rgba(255,255,255,0.3); text-transform: uppercase;
    padding: 0 8px; margin-bottom: 6px; margin-top: 16px;
  }
  .sidebar-item {
    display: flex; align-items: center; gap: 10px;
    padding: 10px 12px; border-radius: 8px; cursor: pointer;
    font-size: 14px; font-weight: 500; color: rgba(255,255,255,0.55);
    transition: all 0.16s ease; user-select: none;
  }
  .sidebar-item:hover { background: rgba(255,255,255,0.07); color: ${T.white}; }
  .sidebar-item.active { background: rgba(14,124,123,0.2); color: ${T.teal}; }
  .sidebar-item.active .si-icon { color: ${T.teal}; }
  .si-icon { font-size: 16px; width: 20px; text-align: center; }
  .main-content {
    margin-left: 240px; flex: 1; padding: 32px;
    min-height: calc(100vh - 60px);
  }

  /* CARDS */
  .card {
    background: ${T.white}; border: 1px solid ${T.border};
    border-radius: 16px; padding: 24px;
    box-shadow: 0 1px 4px rgba(11,31,58,0.05);
  }
  .card-title {
    font-size: 11px; font-weight: 700; letter-spacing: 1.5px;
    color: ${T.slate}; text-transform: uppercase; margin-bottom: 16px;
  }

  /* SCORE GAUGE */
  .score-gauge-wrap {
    background: linear-gradient(135deg, ${T.navy}, #1a3a6b);
    border-radius: 20px; padding: 32px 28px;
    color: ${T.white}; position: relative; overflow: hidden;
  }
  .score-gauge-wrap::before {
    content: '';
    position: absolute; top: -40px; right: -40px;
    width: 200px; height: 200px;
    background: radial-gradient(circle, rgba(14,124,123,0.2) 0%, transparent 70%);
    pointer-events: none;
  }
  .score-number {
    font-family: 'DM Serif Display', serif;
    font-size: 72px; line-height: 1; font-weight: normal;
    letter-spacing: -2px;
  }
  .score-max { font-size: 22px; color: rgba(255,255,255,0.4); font-weight: 300; }
  .tier-badge {
    display: inline-flex; align-items: center; gap: 6px;
    padding: 5px 14px; border-radius: 20px;
    font-size: 12px; font-weight: 700; letter-spacing: 1px;
    margin-top: 12px;
  }
  .score-bar-track {
    height: 8px; background: rgba(255,255,255,0.12);
    border-radius: 4px; margin-top: 24px; overflow: hidden;
  }
  .score-bar-fill {
    height: 100%; border-radius: 4px;
    background: linear-gradient(90deg, ${T.red}, ${T.orange}, ${T.yellow}, ${T.green});
    transition: width 1.2s cubic-bezier(0.4,0,0.2,1);
  }
  .score-range-labels {
    display: flex; justify-content: space-between;
    font-size: 10px; color: rgba(255,255,255,0.3);
    margin-top: 6px;
  }

  /* FACTOR BARS */
  .factor-row { margin-bottom: 16px; }
  .factor-header { display: flex; justify-content: space-between; margin-bottom: 6px; }
  .factor-name { font-size: 13px; font-weight: 500; color: ${T.navy}; }
  .factor-val { font-size: 13px; font-weight: 700; color: ${T.teal}; }
  .factor-track { height: 6px; background: ${T.border}; border-radius: 3px; overflow: hidden; }
  .factor-fill { height: 100%; border-radius: 3px; background: ${T.teal}; transition: width 1s ease; }

  /* LOAN CARDS */
  .loan-card {
    background: ${T.white}; border: 1px solid ${T.border};
    border-radius: 14px; padding: 20px 22px;
    transition: all 0.2s ease;
    display: flex; flex-direction: column; gap: 12px;
  }
  .loan-card:hover { border-color: ${T.teal}; box-shadow: 0 4px 20px rgba(14,124,123,0.1); transform: translateY(-2px); }
  .loan-card-header { display: flex; align-items: flex-start; justify-content: space-between; }
  .lender-name { font-weight: 700; font-size: 16px; color: ${T.navy}; }
  .lender-type { font-size: 11px; color: ${T.slate}; font-weight: 500; margin-top: 2px; }
  .match-pill {
    background: ${T.tealFaint}; color: ${T.teal};
    font-size: 12px; font-weight: 700;
    padding: 4px 10px; border-radius: 20px;
    white-space: nowrap;
  }
  .loan-stat { display: flex; flex-direction: column; gap: 2px; }
  .loan-stat-label { font-size: 10px; color: ${T.slateLight}; font-weight: 600; letter-spacing: 0.5px; text-transform: uppercase; }
  .loan-stat-val { font-size: 15px; font-weight: 700; color: ${T.navy}; }
  .loan-stats-row { display: grid; grid-template-columns: repeat(3,1fr); gap: 12px; padding: 12px 0; border-top: 1px solid ${T.border}; border-bottom: 1px solid ${T.border}; }
  .loan-actions { display: flex; gap: 10px; }
  .btn-sm-teal {
    flex: 1; background: ${T.teal}; color: ${T.white};
    font-size: 13px; font-weight: 600; padding: 10px;
    border-radius: 8px; border: none; cursor: pointer;
    transition: all 0.18s ease;
  }
  .btn-sm-teal:hover { background: ${T.tealLight}; }
  .btn-sm-ghost {
    flex: 1; background: transparent; color: ${T.teal};
    font-size: 13px; font-weight: 600; padding: 10px;
    border-radius: 8px; border: 1px solid ${T.teal}; cursor: pointer;
    transition: all 0.18s ease;
  }
  .btn-sm-ghost:hover { background: ${T.tealFaint}; }

  /* WIDGET GRID */
  .widget-grid-4 { display: grid; grid-template-columns: repeat(4,1fr); gap: 16px; margin-bottom: 24px; }
  .widget-grid-2 { display: grid; grid-template-columns: repeat(2,1fr); gap: 16px; margin-bottom: 24px; }
  .widget-grid-3 { display: grid; grid-template-columns: repeat(3,1fr); gap: 16px; margin-bottom: 24px; }
  .widget-mini {
    background: ${T.white}; border: 1px solid ${T.border};
    border-radius: 14px; padding: 20px;
  }
  .wm-label { font-size: 11px; font-weight: 600; letter-spacing: 0.8px; color: ${T.slateLight}; text-transform: uppercase; margin-bottom: 8px; }
  .wm-val { font-size: 26px; font-weight: 700; font-family: 'DM Serif Display', serif; color: ${T.navy}; }
  .wm-sub { font-size: 12px; color: ${T.slate}; margin-top: 4px; }
  .wm-trend { font-size: 12px; font-weight: 600; margin-top: 6px; }

  /* APP TABLE */
  .app-table { width: 100%; border-collapse: collapse; }
  .app-table th {
    text-align: left; font-size: 11px; font-weight: 700;
    color: ${T.slateLight}; text-transform: uppercase; letter-spacing: 0.8px;
    padding: 8px 16px; background: ${T.offwhite}; border-bottom: 1px solid ${T.border};
  }
  .app-table td { padding: 14px 16px; border-bottom: 1px solid ${T.border}; font-size: 14px; }
  .app-table tr:last-child td { border-bottom: none; }
  .app-table tr:hover td { background: ${T.offwhite}; }
  .status-pill {
    display: inline-flex; align-items: center; gap: 5px;
    padding: 4px 10px; border-radius: 20px;
    font-size: 11px; font-weight: 700;
  }

  /* TIPS */
  .tip-item {
    display: flex; gap: 12px; align-items: flex-start;
    padding: 14px 16px; background: ${T.offwhite};
    border-radius: 10px; margin-bottom: 10px;
    border-left: 3px solid ${T.teal};
  }
  .tip-icon { font-size: 16px; flex-shrink: 0; margin-top: 1px; }
  .tip-text { font-size: 13px; line-height: 1.6; color: ${T.navy}; }

  /* FRAUD FLAGS */
  .flag-item {
    display: flex; gap: 12px; align-items: flex-start;
    padding: 12px 16px; background: #fff7ed;
    border-radius: 10px; margin-bottom: 8px;
    border-left: 3px solid ${T.orange};
  }

  /* CONSENT MODAL */
  .modal-overlay {
    position: fixed; inset: 0; z-index: 200;
    background: rgba(11,31,58,0.65);
    display: flex; align-items: center; justify-content: center;
    padding: 24px;
    animation: fadeIn 0.2s ease;
  }
  .modal {
    background: ${T.white}; border-radius: 20px;
    padding: 32px; max-width: 480px; width: 100%;
    box-shadow: 0 24px 80px rgba(11,31,58,0.3);
    animation: slideUp 0.3s ease;
  }
  .modal-title {
    font-family: 'DM Serif Display', serif;
    font-size: 22px; color: ${T.navy}; margin-bottom: 8px;
  }
  .modal-sub { font-size: 14px; color: ${T.slate}; line-height: 1.6; margin-bottom: 20px; }
  .consent-box {
    background: ${T.tealFaint}; border: 1px solid rgba(14,124,123,0.2);
    border-radius: 12px; padding: 16px; margin-bottom: 20px;
    font-size: 13px; color: ${T.navy}; line-height: 1.7;
  }
  .modal-actions { display: flex; gap: 12px; }

  /* LENDER PORTAL */
  .filter-row { display: flex; gap: 12px; margin-bottom: 24px; flex-wrap: wrap; align-items: center; }
  .filter-select {
    font-family: 'DM Sans', sans-serif;
    font-size: 13px; font-weight: 500;
    padding: 9px 14px; border-radius: 8px;
    border: 1px solid ${T.border}; background: ${T.white};
    color: ${T.navy}; cursor: pointer; outline: none;
    transition: border-color 0.16s;
  }
  .filter-select:focus { border-color: ${T.teal}; }
  .search-input {
    font-family: 'DM Sans', sans-serif;
    font-size: 13px; padding: 9px 14px;
    border-radius: 8px; border: 1px solid ${T.border};
    background: ${T.white}; color: ${T.navy}; outline: none;
    transition: border-color 0.16s;
    flex: 1; min-width: 180px;
  }
  .search-input:focus { border-color: ${T.teal}; }

  /* PAGE HEADER */
  .page-header { margin-bottom: 28px; }
  .page-title {
    font-family: 'DM Serif Display', serif;
    font-size: 28px; color: ${T.navy}; line-height: 1.2;
  }
  .page-sub { font-size: 14px; color: ${T.slate}; margin-top: 6px; }

  /* ONBOARDING */
  .onboard-wrap {
    max-width: 540px; margin: 0 auto; padding: 40px 24px;
  }
  .step-indicator { display: flex; gap: 8px; margin-bottom: 40px; justify-content: center; }
  .step-dot {
    width: 10px; height: 10px; border-radius: 50%;
    background: ${T.border}; transition: all 0.3s ease;
  }
  .step-dot.done { background: ${T.teal}; }
  .step-dot.active { background: ${T.teal}; transform: scale(1.3); }
  .form-label { font-size: 13px; font-weight: 600; color: ${T.navy}; margin-bottom: 6px; display: block; }
  .form-input {
    font-family: 'DM Sans', sans-serif;
    width: 100%; padding: 12px 14px;
    border: 1px solid ${T.border}; border-radius: 10px;
    font-size: 14px; color: ${T.navy}; outline: none;
    background: ${T.white}; transition: border-color 0.16s;
    margin-bottom: 16px;
  }
  .form-input:focus { border-color: ${T.teal}; box-shadow: 0 0 0 3px ${T.tealFaint}; }
  .form-group { margin-bottom: 4px; }
  .upload-zone {
    border: 2px dashed ${T.border}; border-radius: 12px;
    padding: 32px; text-align: center; cursor: pointer;
    transition: all 0.2s ease; background: ${T.offwhite};
    margin-bottom: 16px;
  }
  .upload-zone:hover { border-color: ${T.teal}; background: ${T.tealFaint}; }
  .upload-icon { font-size: 32px; margin-bottom: 12px; }
  .upload-title { font-weight: 600; color: ${T.navy}; margin-bottom: 4px; }
  .upload-sub { font-size: 12px; color: ${T.slate}; }
  .demo-link {
    font-size: 13px; color: ${T.teal}; font-weight: 600;
    cursor: pointer; text-decoration: underline;
  }

  /* ANIMATIONS */
  @keyframes fadeInUp {
    from { opacity: 0; transform: translateY(20px); }
    to { opacity: 1; transform: translateY(0); }
  }
  @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
  @keyframes slideUp {
    from { opacity: 0; transform: translateY(20px); }
    to { opacity: 1; transform: translateY(0); }
  }
  @keyframes pulse { 0%,100% { opacity: 1; } 50% { opacity: 0.5; } }

  /* RESPONSIVE */
  @media (max-width: 900px) {
    .sidebar { display: none; }
    .main-content { margin-left: 0; }
    .widget-grid-4 { grid-template-columns: repeat(2,1fr); }
    .widget-grid-3 { grid-template-columns: 1fr 1fr; }
    .steps-row::before { display: none; }
    .steps-row { flex-direction: column; gap: 32px; }
  }
  @media (max-width: 600px) {
    .widget-grid-4, .widget-grid-2, .widget-grid-3 { grid-template-columns: 1fr; }
    .hero-stats { gap: 24px; }
    .nav { padding: 0 16px; }
    .main-content { padding: 16px; }
    .section { padding: 64px 20px; }
  }
`;

export default css;
