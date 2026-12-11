import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import logoNegative from '../assets/logo-negative.svg';
import { CONTACT_INFO, buildWhatsAppUrl } from '../lib/contactConfig';
import { SERVICES_LIST } from '../data/servicesData';

export default function Footer() {
  return (
    <footer className="bg-[#0B1D33] text-slate-300 border-t border-[#24558A] mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          {/* Colonna 1: Brand & Dati Societari */}
          <div className="lg:col-span-4 space-y-5">
            <Link to="/" className="inline-block hover:opacity-90 transition-opacity">
              <img
                src={logoNegative}
                alt="M PROJECT S.R.L."
                width={178}
                height={36}
                className="h-8 md:h-9 w-auto"
              />
            </Link>
            <p className="text-sm text-slate-300 leading-relaxed max-w-sm">
              Software house B2B italiana specializzata in gestionali cloud su misura, automazioni AI con architettura deterministica e applicazioni mobile.
            </p>
            <div className="font-mono text-xs text-slate-400 space-y-1 pt-1 leading-relaxed">
              <p className="text-slate-200 font-semibold">{CONTACT_INFO.companyName}</p>
              <p>
                {CONTACT_INFO.addressLine1}, {CONTACT_INFO.addressLine2}
              </p>
              <p>
                P.IVA: {CONTACT_INFO.vatEu} · REA: {CONTACT_INFO.rea}
              </p>
              <p>PEC: {CONTACT_INFO.pec}</p>
            </div>
          </div>

          {/* Colonna 2: Servizi B2B */}
          <div className="lg:col-span-3 space-y-3.5">
            <h2 className="font-mono text-xs font-semibold uppercase tracking-[0.12em] text-[#38BDF8]">
              Servizi B2B
            </h2>
            <ul className="space-y-2.5 text-sm">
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

          {/* Colonna 3: Ingegneria & Brand */}
          <div className="lg:col-span-2 space-y-3.5">
            <h2 className="font-mono text-xs font-semibold uppercase tracking-[0.12em] text-[#38BDF8]">
              Ingegneria &amp; Brand
            </h2>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link to="/metodo" className="text-slate-300 hover:text-white transition-colors">
                  Metodo Ingegneristico
                </Link>
              </li>
              <li>
                <Link to="/condofast" className="text-slate-300 hover:text-white transition-colors">
                  CondoFAST (Scheda)
                </Link>
              </li>
              <li>
                <a
                  href="https://condofast.it"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-slate-300 hover:text-white transition-colors"
                >
                  <span>condofast.it</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-slate-400" />
                </a>
              </li>
              <li>
                <a
                  href="https://www.peakdock.it"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-slate-300 hover:text-white transition-colors"
                >
                  <span>peakdock.it</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-slate-400" />
                </a>
              </li>
            </ul>
          </div>

          {/* Colonna 4: Contatti & Legale */}
          <div className="lg:col-span-3 space-y-3.5">
            <h2 className="font-mono text-xs font-semibold uppercase tracking-[0.12em] text-[#38BDF8]">
              Contatti &amp; Conformità
            </h2>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a
                  href={buildWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-emerald-400 hover:text-emerald-300 font-semibold transition-colors"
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
              <li className="pt-2 border-t border-[#1E3A5F] flex flex-wrap gap-x-4 gap-y-1.5 text-xs text-slate-400">
                <Link to="/contact" className="hover:text-white transition-colors">
                  Modulo Contatti
                </Link>
                <Link to="/privacy-policy" className="hover:text-white transition-colors">
                  Privacy Policy
                </Link>
                <Link to="/termini-e-condizioni" className="hover:text-white transition-colors">
                  Termini
                </Link>
                <a href="/llms.txt" className="hover:text-white transition-colors font-mono">
                  llms.txt
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-[#1E3A5F] flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-400">
          <p>© {new Date().getFullYear()} {CONTACT_INFO.companyName} Tutti i diritti riservati.</p>
          <p className="font-mono text-[11px] text-slate-400">
            Infrastruttura Cloud UE · GDPR Art. 28 · Zero Vendor Lock-In
          </p>
        </div>
      </div>
    </footer>
  );
}
