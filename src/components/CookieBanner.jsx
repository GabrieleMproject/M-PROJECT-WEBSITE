import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

export default function CookieBanner() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    try {
      const consent = window.localStorage.getItem('mproject_cookie_consent');
      if (!consent) {
        const timer = setTimeout(() => setIsVisible(true), 900);
        return () => clearTimeout(timer);
      }
    } catch {
      return undefined;
    }
    return undefined;
  }, []);

  const handleAccept = () => {
    try {
      window.localStorage.setItem('mproject_cookie_consent', 'true');
    } catch {
      // Storage non disponibile
    }
    setIsVisible(false);
  };

  if (!isVisible) return null;

  return (
    <div
      role="dialog"
      aria-label="Informativa sui cookie tecnici"
      className="fixed bottom-4 inset-x-4 md:bottom-6 md:left-6 md:right-auto md:w-[420px] z-50 animate-fade-in-up"
    >
      <div className="bg-[#0B1D33] border border-[#24558A] shadow-xl rounded-xl p-5 text-white">
        <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[#38BDF8] mb-1.5">
          Privacy &amp; Cookie Tecnici
        </p>
        <p className="text-slate-300 text-sm leading-relaxed mb-4">
          Questo sito utilizza esclusivamente cookie tecnici necessari al funzionamento e alla sicurezza anti-spam.{' '}
          <Link to="/privacy-policy" className="text-white underline hover:text-[#38BDF8]">
            Leggi la Privacy Policy
          </Link>
          .
        </p>
        <button
          type="button"
          onClick={handleAccept}
          className="w-full bg-white hover:bg-slate-100 text-[#16375A] text-sm font-semibold py-2.5 px-4 rounded-lg transition-colors"
        >
          Ho capito e chiudi
        </button>
      </div>
    </div>
  );
}
