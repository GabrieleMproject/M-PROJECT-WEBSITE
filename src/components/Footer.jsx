import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import logoNegative from '../assets/logo-negative.svg';
import BrandVisual from './BrandVisual';
import { CONTACT_INFO, buildWhatsAppUrl } from '../lib/contactConfig';
import { OPEN_COOKIE_PREFS_EVENT, PRODUCT_LEGAL_LINKS } from '../lib/legalLinks';
import { SERVICES_LIST } from '../data/servicesData';

export default function Footer() {
  const handleOpenCookiePreferences = () => {
    if (typeof window !== 'undefined') {
      window.dispatchEvent(new CustomEvent(OPEN_COOKIE_PREFS_EVENT));
    }
  };

  const { mproject, condofast, peakdock } = PRODUCT_LEGAL_LINKS;

  return (
    <footer className="relative z-10 overflow-hidden bg-[#0E243D] text-slate-300 border-t border-white/10 mt-auto">
      <BrandVisual
        variant="watermark"
        className="absolute -right-28 -bottom-24 w-[520px] h-auto opacity-40"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 pt-16 pb-12 lg:pt-20 lg:pb-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          {/* Column 1: Brand & Official Company Info */}
          <div className="lg:col-span-4 space-y-5">
            <Link to="/" className="inline-block hover:opacity-90 transition-opacity">
              <img
                src={logoNegative}
                alt="M PROJECT S.R.L."
                width={178}
                height={36}
                className="h-8 w-auto"
              />
            </Link>
            <p className="text-sm text-slate-300/90 leading-relaxed max-w-xs">
              Software house italiana dedicata a gestionali cloud, automazioni AI e app mobile su misura per imprese e studi professionali.
            </p>
            <div className="text-xs text-slate-400 space-y-1.5 pt-2 leading-relaxed">
              <p className="text-slate-200 font-medium">
                {CONTACT_INFO.companyName} — {CONTACT_INFO.legalFormNote}
              </p>
              <p>
                {CONTACT_INFO.addressLine1}, {CONTACT_INFO.addressLine2}
              </p>
              <p>
                C.F. e N. Iscr. {CONTACT_INFO.businessRegister}: {CONTACT_INFO.vat} · P.IVA:{' '}
                {CONTACT_INFO.vatEu} · REA: {CONTACT_INFO.rea}
              </p>
              <p>
                Capitale Sociale: {CONTACT_INFO.shareCapital} · PEC: {CONTACT_INFO.pec}
              </p>
            </div>
          </div>

          {/* Column 2: Services */}
          <div className="lg:col-span-2 space-y-4">
            <h2 className="text-xs font-medium uppercase tracking-[0.14em] text-slate-400">
              Servizi
            </h2>
            <ul className="space-y-3 text-sm">
              {SERVICES_LIST.map((service) => (
                <li key={service.slug}>
                  <Link
                    to={service.path}
                    className="text-slate-300 hover:text-white transition-colors"
                  >
                    {service.navTitle}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Proprietary Products & Product Legal Hub */}
          <div className="lg:col-span-3 space-y-5">
            <h2 className="text-xs font-medium uppercase tracking-[0.14em] text-slate-400">
              Prodotti &amp; Policy
            </h2>

            <div className="space-y-2">
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm">
                <Link
                  to="/condofast"
                  className="font-medium text-white hover:text-slate-200 transition-colors"
                >
                  CondoFAST
                </Link>
                <a
                  href={condofast.site}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-0.5 text-xs text-slate-300 hover:text-white transition-colors"
                >
                  <span>condofast.it</span>
                  <ArrowUpRight className="w-3 h-3" />
                </a>
              </div>
              <div className="flex flex-wrap gap-x-3 gap-y-1.5 text-xs text-slate-400">
                <Link to="/condofast" className="hover:text-white transition-colors">
                  Scheda
                </Link>
                <a
                  href={condofast.privacy}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors"
                >
                  Privacy
                </a>
                <a
                  href={condofast.terms}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors"
                >
                  Termini
                </a>
                <a
                  href={condofast.dpa}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors"
                >
                  DPA
                </a>
                <a
                  href={condofast.security}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors"
                >
                  Sicurezza
                </a>
                {condofast.aiCompliance && (
                  <a
                    href={condofast.aiCompliance}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white transition-colors"
                  >
                    AI Compliance
                  </a>
                )}
                {condofast.cookiePolicy && (
                  <a
                    href={condofast.cookiePolicy}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white transition-colors"
                  >
                    Cookie
                  </a>
                )}
              </div>
            </div>

            <div className="space-y-2 pt-3 border-t border-white/10">
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm">
                <a
                  href={peakdock.site}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-medium text-white hover:text-slate-200 transition-colors"
                >
                  <span>PeakDock</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-slate-400" />
                </a>
                <a
                  href={peakdock.site}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs text-slate-300 hover:text-white transition-colors"
                >
                  peakdock.it
                </a>
              </div>
              <div className="flex flex-wrap gap-x-3 gap-y-1.5 text-xs text-slate-400">
                <a
                  href={peakdock.privacy}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors"
                >
                  Privacy
                </a>
                <a
                  href={peakdock.terms}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors"
                >
                  Termini
                </a>
                <a
                  href={peakdock.returns}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors"
                >
                  Recesso
                </a>
                <a
                  href={peakdock.gpsr}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors"
                >
                  GPSR
                </a>
              </div>
            </div>
          </div>

          {/* Column 4: Contacts & M Project Legal */}
          <div className="lg:col-span-3 space-y-4">
            <h2 className="text-xs font-medium uppercase tracking-[0.14em] text-slate-400">
              Contatti &amp; Legale
            </h2>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a
                  href={buildWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-emerald-400 hover:text-emerald-300 font-medium transition-colors"
                >
                  WhatsApp Diretto
                </a>
              </li>
              <li>
                <a
                  href={CONTACT_INFO.phoneHref}
                  className="text-slate-300 hover:text-white transition-colors"
                >
                  {CONTACT_INFO.phoneDisplay}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${CONTACT_INFO.email}`}
                  className="text-slate-300 hover:text-white transition-colors"
                >
                  {CONTACT_INFO.email}
                </a>
              </li>
              <li>
                <Link to="/contact" className="text-slate-300 hover:text-white transition-colors">
                  Modulo Contatti
                </Link>
              </li>
            </ul>

            <div className="pt-3 border-t border-white/10 flex flex-wrap gap-x-4 gap-y-2 text-xs text-slate-400">
              <Link to={mproject.privacy} className="hover:text-white transition-colors">
                Privacy Policy
              </Link>
              <Link to={mproject.terms} className="hover:text-white transition-colors">
                Termini e Condizioni
              </Link>
              <Link to={mproject.cookies} className="hover:text-white transition-colors">
                Cookie Policy
              </Link>
              <button
                type="button"
                onClick={handleOpenCookiePreferences}
                className="text-slate-300 hover:text-white underline underline-offset-4 cursor-pointer transition-colors"
              >
                Preferenze Cookie
              </button>
            </div>
          </div>
        </div>

        <div className="mt-14 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-400">
          <p>
            © {new Date().getFullYear()} {CONTACT_INFO.companyName} Tutti i diritti riservati.
          </p>
          <p>Albavilla (CO), Italia · Infrastruttura Cloud Europea</p>
        </div>
      </div>
    </footer>
  );
}
