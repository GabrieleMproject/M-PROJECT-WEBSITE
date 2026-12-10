import React from 'react';
import { Link } from 'react-router-dom';
import logoNegative from '../assets/logo-negative.svg';
import { CONTACT_INFO, buildWhatsAppUrl } from '../lib/contactConfig';

export default function Footer() {
  return (
    <footer className="bg-gray-900 py-16 px-6 text-center text-gray-400 text-sm mt-auto rounded-t-3xl md:rounded-t-[3rem] mx-4 md:mx-8 mb-0 shadow-2xl">
      <div className="max-w-4xl mx-auto space-y-6">
        <div className="flex justify-center mb-4">
          <Link to="/" className="hover:opacity-100 transition-opacity opacity-90">
            <img src={logoNegative} alt="M PROJECT S.R.L. Logo" className="h-10 md:h-12 w-auto" />
          </Link>
        </div>
        <p className="text-gray-400 leading-relaxed">
          {CONTACT_INFO.companyName} · Sede Legale: {CONTACT_INFO.addressLine1}, {CONTACT_INFO.addressLine2}<br />
          P.IVA: {CONTACT_INFO.vatEu} · REA: {CONTACT_INFO.rea} · PEC: {CONTACT_INFO.pec}
        </p>
        <div className="flex flex-wrap justify-center items-center gap-x-6 gap-y-2 text-sm text-gray-300">
          <a href={`mailto:${CONTACT_INFO.email}`} className="hover:text-white transition-colors">
            {CONTACT_INFO.email}
          </a>
          <a href={CONTACT_INFO.phoneHref} className="hover:text-white transition-colors">
            {CONTACT_INFO.phoneDisplay}
          </a>
          <a
            href={buildWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="text-green-400 hover:text-green-300 font-medium transition-colors"
          >
            WhatsApp Diretto
          </a>
        </div>
        <div className="pt-4 flex flex-wrap justify-center gap-5 text-xs text-gray-500">
          <Link to="/condofast" className="hover:text-blue-400 transition-colors">CondoFAST</Link>
          <a href="https://www.peakdock.it" target="_blank" rel="noopener noreferrer" className="hover:text-blue-400 transition-colors">PeakDock</a>
          <Link to="/contact" className="hover:text-blue-400 transition-colors">Contatti</Link>
          <Link to="/privacy-policy" className="hover:text-gray-300 transition-colors">Privacy Policy</Link>
          <Link to="/termini-e-condizioni" className="hover:text-gray-300 transition-colors">Termini e Condizioni</Link>
        </div>
        <div className="pt-4 text-xs text-gray-600">
          © {new Date().getFullYear()} {CONTACT_INFO.companyName} Tutti i diritti riservati.
        </div>
      </div>
    </footer>
  );
}
