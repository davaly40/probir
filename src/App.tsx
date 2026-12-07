import { useEffect } from "react";
import { BrowserRouter, Route, Routes, useLocation } from "react-router-dom";
import { AboutPage } from "./pages/AboutPage";
import { AssessmentPage } from "./pages/AssessmentPage";
import { LandingPage } from "./pages/LandingPage";
import { CookiesPage, PrivacyPage, TermsPage } from "./pages/LegalPages";
import { MissingPage } from "./pages/MissingPage";
import { ProfilePage } from "./pages/ProfilePage";
import { ReactionPage } from "./pages/ReactionPage";
import { ResultsPage } from "./pages/ResultsPage";
import { TestsPage } from "./pages/TestsPage";

function ScrollToTop() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const target = document.querySelector(hash);
      if (target) {
        target.scrollIntoView();
        return;
      }
    }
    window.scrollTo(0, 0);
  }, [pathname, hash]);

  return null;
}

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/o-nama" element={<AboutPage />} />
        <Route path="/testovi" element={<TestsPage />} />
        <Route path="/o-vama" element={<ProfilePage />} />
        <Route path="/uvjeti" element={<TermsPage />} />
        <Route path="/privatnost" element={<PrivacyPage />} />
        <Route path="/kolacici" element={<CookiesPage />} />
        <Route path="/rezultat" element={<ResultsPage />} />
        <Route path="/procjena/reakcija" element={<ReactionPage />} />
        <Route path="/procjena/:slug" element={<AssessmentPage />} />
        <Route path="*" element={<MissingPage />} />
      </Routes>
    </BrowserRouter>
  );
}
