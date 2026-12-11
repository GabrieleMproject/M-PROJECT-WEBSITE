import React, { useEffect } from 'react';
import { Route, Routes } from 'react-router-dom';
import { GoogleReCaptchaProvider } from 'react-google-recaptcha-v3';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import CookieBanner from './components/CookieBanner';
import ScrollToTop from './components/ScrollToTop';
import FloatingWhatsApp from './components/FloatingWhatsApp';
import RouteMetaSync from './components/RouteMetaSync';
import Home from './pages/Home';
import ServizioDetail from './pages/ServizioDetail';
import CondoFast from './pages/CondoFast';
import Contact from './pages/Contact';
import PrivacyPolicy from './pages/PrivacyPolicy';
import TermsAndConditions from './pages/TermsAndConditions';
import CookiePolicy from './pages/CookiePolicy';
import { captureAttribution } from './lib/attribution';

function AppShell() {
  useEffect(() => {
    captureAttribution();
  }, []);

  return (
    <>
      <ScrollToTop />
      <RouteMetaSync />
      <div className="min-h-screen flex flex-col font-sans bg-[#FAFAFB] text-[#0F172A] selection:bg-[#16375A]/15 selection:text-[#16375A] overflow-x-clip">
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route
            path="/servizi/gestionali-cloud"
            element={<ServizioDetail slug="gestionali-cloud" />}
          />
          <Route
            path="/servizi/automazioni-ai"
            element={<ServizioDetail slug="automazioni-ai" />}
          />
          <Route path="/servizi/app-mobile" element={<ServizioDetail slug="app-mobile" />} />
          <Route
            path="/servizi/ai-discovery-geo"
            element={<ServizioDetail slug="ai-discovery-geo" />}
          />
          <Route path="/condofast" element={<CondoFast />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/privacy-policy" element={<PrivacyPolicy />} />
          <Route path="/termini-e-condizioni" element={<TermsAndConditions />} />
          <Route path="/cookie-policy" element={<CookiePolicy />} />
          <Route path="*" element={<Home />} />
        </Routes>
        <Footer />
        <FloatingWhatsApp />
        <CookieBanner />
      </div>
    </>
  );
}

export default function App() {
  const reCaptchaKey = import.meta.env.VITE_RECAPTCHA_SITE_KEY;

  if (reCaptchaKey && typeof window !== 'undefined') {
    return (
      <GoogleReCaptchaProvider reCaptchaKey={reCaptchaKey}>
        <AppShell />
      </GoogleReCaptchaProvider>
    );
  }

  return <AppShell />;
}
