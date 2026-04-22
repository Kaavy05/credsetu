import { useState } from "react";
import css from './styles.js';
import GlobalNav from './components/GlobalNav.jsx';
import LandingPage from './pages/LandingPage.jsx';
import OnboardingPage from './pages/OnboardingPage.jsx';
import MSMEDashboard from './pages/MSMEDashboard.jsx';
import LenderPortal from './pages/LenderPortal.jsx';

export default function CredSetu() {
  const [page, setPage] = useState("landing");
  const [msmeKey, setMsmeKey] = useState("kirana");

  const navigate = (target, extra) => {
    if (target === "msme-dashboard" && extra) setMsmeKey(extra);
    setPage(target);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <>
      <style>{css}</style>
      <GlobalNav page={page} onNavigate={navigate} />
      {page === "landing" && <LandingPage onNavigate={navigate} />}
      {page === "onboard" && <OnboardingPage onNavigate={navigate} />}
      {page === "msme-dashboard" && <MSMEDashboard msmeKey={msmeKey} onNavigate={navigate} />}
      {page === "lender-portal" && <LenderPortal onNavigate={navigate} />}
    </>
  );
}
