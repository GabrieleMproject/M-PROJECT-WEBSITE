import React, { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Check, ShieldCheck, SlidersHorizontal, X } from 'lucide-react';
import {
  COOKIE_CONSENT_KEY,
  OPEN_COOKIE_PREFS_EVENT,
  PRODUCT_LEGAL_LINKS,
} from '../lib/legalLinks';

function readSavedPreferences() {
  if (typeof window === 'undefined') return null;
  try {
    const raw = window.localStorage.getItem(COOKIE_CONSENT_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (parsed && parsed.necessary === true) {
      return parsed;
    }
    return null;
  } catch {
    return null;
  }
}

function formatSavedDate(isoString) {
  if (!isoString) return null;
  try {
    return new Intl.DateTimeFormat('it-IT', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    }).format(new Date(isoString));
  } catch {
    return null;
  }
}

export default function CookieBanner() {
  const [isVisible, setIsVisible] = useState(false);
  const [showPreferences, setShowPreferences] = useState(false);
  const [savedAt, setSavedAt] = useState(null);

  const saveTechnicalPreferences = useCallback(() => {
    const payload = {
      necessary: true,
      analytics: false,
      marketing: false,
      updatedAt: new Date().toISOString(),
    };
    if (typeof window !== 'undefined') {
      try {
        window.localStorage.setItem(COOKIE_CONSENT_KEY, JSON.stringify(payload));
      } catch {
        // Archiviazione locale non disponibile
      }
    }
    setSavedAt(payload.updatedAt);
    setShowPreferences(false);
    setIsVisible(false);
  }, []);

  const handleClose = useCallback(() => {
    if (!readSavedPreferences()) {
      saveTechnicalPreferences();
      return;
    }
    setShowPreferences(false);
    setIsVisible(false);
  }, [saveTechnicalPreferences]);

  useEffect(() => {
    if (typeof window === 'undefined') return undefined;

    let timerId;
    const existing = readSavedPreferences();
    if (existing) {
      setSavedAt(existing.updatedAt || null);
    } else {
      timerId = window.setTimeout(() => {
        setIsVisible(true);
      }, 700);
    }

    const handleOpenPreferences = () => {
      const current = readSavedPreferences();
      if (current?.updatedAt) {
        setSavedAt(current.updatedAt);
      }
      setShowPreferences(true);
      setIsVisible(true);
    };

    window.addEventListener(OPEN_COOKIE_PREFS_EVENT, handleOpenPreferences);

    return () => {
      if (timerId) window.clearTimeout(timerId);
      window.removeEventListener(OPEN_COOKIE_PREFS_EVENT, handleOpenPreferences);
    };
  }, []);

  useEffect(() => {
    if (!isVisible || typeof window === 'undefined') return undefined;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        handleClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isVisible, handleClose]);

  if (!isVisible) return null;

  const formattedDate = formatSavedDate(savedAt);

  return (
    <div
      role="dialog"
      aria-modal="false"
      aria-label="Informativa e preferenze cookie"
      className="fixed bottom-4 inset-x-4 sm:bottom-6 sm:left-6 sm:right-auto sm:w-[430px] z-50"
    >
      <div className="bg-white border border-slate-200 shadow-xl rounded-2xl p-5 text-[#0F172A]">
        <div className="flex items-start justify-between gap-3 mb-2.5">
          <div className="flex items-center gap-2.5">
            <span className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-[#EEF3F8] text-[#16375A] shrink-0">
              <ShieldCheck className="w-4 h-4" aria-hidden="true" />
            </span>
            <div>
              <p className="text-sm font-semibold text-[#0F172A] leading-tight">
                Privacy e Cookie Tecnici
              </p>
              <p className="text-xs text-[#64748B]">
                Zero tracker pubblicitari o di profilazione
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={handleClose}
            aria-label="Chiudi informativa cookie continuando con i soli cookie tecnici"
            className="inline-flex items-center justify-center w-7 h-7 rounded-lg text-[#64748B] hover:text-[#0F172A] hover:bg-slate-100 transition-colors shrink-0"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <p className="text-xs sm:text-sm text-[#475569] leading-relaxed mb-3.5">
          Questo sito utilizza esclusivamente cookie e archivi tecnici strettamente necessari al
          funzionamento e alla sicurezza anti-spam. Consulta la{' '}
          <Link
            to={PRODUCT_LEGAL_LINKS.mproject.cookies}
            onClick={() => setIsVisible(false)}
            className="text-[#16375A] font-medium underline underline-offset-2 hover:text-[#0E243D]"
          >
            Cookie Policy
          </Link>{' '}
          e la{' '}
          <Link
            to={PRODUCT_LEGAL_LINKS.mproject.privacy}
            onClick={() => setIsVisible(false)}
            className="text-[#16375A] font-medium underline underline-offset-2 hover:text-[#0E243D]"
          >
            Privacy Policy
          </Link>
          .
        </p>

        {showPreferences && (
          <div className="space-y-2.5 mb-4 pt-3 border-t border-slate-100">
            <div className="rounded-xl border border-slate-200 bg-[#FAFAFB] p-3">
              <div className="flex items-center justify-between gap-2 mb-1">
                <span className="text-xs font-semibold text-[#0F172A]">
                  Cookie tecnici e sicurezza
                </span>
                <span className="inline-flex items-center gap-1 rounded-full bg-[#EEF3F8] px-2.5 py-0.5 text-[11px] font-medium text-[#16375A]">
                  <Check className="w-3 h-3" aria-hidden="true" />
                  Sempre attivi
                </span>
              </div>
              <p className="text-xs text-[#64748B] leading-relaxed">
                Indispensabili per salvare le preferenze cookie, gestire il contesto tecnico di
                sessione e proteggere il modulo contatti dallo spam.
              </p>
            </div>

            <div className="rounded-xl border border-slate-200 bg-[#FAFAFB] p-3">
              <div className="flex items-center justify-between gap-2 mb-1">
                <span className="text-xs font-semibold text-[#0F172A]">
                  Profilazione, marketing e terze parti
                </span>
                <span className="inline-flex items-center rounded-full bg-slate-100 px-2.5 py-0.5 text-[11px] font-medium text-[#475569]">
                  Zero tracker
                </span>
              </div>
              <p className="text-xs text-[#64748B] leading-relaxed">
                Nessuno script pubblicitario, nessun pixel di tracciamento e nessuna richiesta verso
                server esterni di web font.
              </p>
            </div>

            {formattedDate && (
              <p className="text-[11px] text-[#64748B]">
                Preferenza registrata il {formattedDate}.
              </p>
            )}
          </div>
        )}

        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
          <button
            type="button"
            onClick={saveTechnicalPreferences}
            className="flex-1 inline-flex items-center justify-center rounded-xl bg-[#16375A] hover:bg-[#0E243D] text-white text-xs sm:text-sm font-medium py-2.5 px-4 transition-colors cursor-pointer"
          >
            Continua con i tecnici
          </button>

          <button
            type="button"
            onClick={() => setShowPreferences((prev) => !prev)}
            aria-expanded={showPreferences}
            className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-[#0F172A] text-xs sm:text-sm font-medium py-2.5 px-4 transition-colors cursor-pointer"
          >
            <SlidersHorizontal className="w-3.5 h-3.5 text-[#475569]" aria-hidden="true" />
            {showPreferences ? 'Nascondi' : 'Preferenze'}
          </button>
        </div>
      </div>
    </div>
  );
}
