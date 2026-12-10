import React from 'react';
import { Link } from 'react-router-dom';
import logo from '../assets/logo.svg';
import WhatsAppIcon from './WhatsAppIcon';
import { buildWhatsAppUrl } from '../lib/contactConfig';

export default function Navbar() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-200/70 shadow-sm px-4 md:px-8 py-3.5 flex justify-between items-center transition-all duration-300">
      <Link to="/" className="flex items-center hover:opacity-80 transition-opacity shrink-0">
        <img src={logo} alt="M PROJECT S.R.L. Logo" className="h-8 md:h-9 w-auto" />
      </Link>
      <div className="flex items-center gap-2.5 sm:gap-4 md:gap-6">
        <a href="/#servizi" className="hidden md:inline text-sm font-medium text-gray-600 hover:text-blue-600 transition-colors">
          Servizi
        </a>
        <a href="/#progetti" className="hidden sm:inline text-sm font-medium text-gray-600 hover:text-blue-600 transition-colors">
          I nostri Brand
        </a>
        <Link to="/condofast" className="text-sm font-medium text-gray-600 hover:text-blue-600 transition-colors">
          CondoFAST
        </Link>
        <a
          href={buildWhatsAppUrl()}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Contattaci su WhatsApp"
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#15803D] bg-green-50 hover:bg-green-100 border border-green-200 px-3 py-2 rounded-full transition-colors"
        >
          <WhatsAppIcon className="w-4 h-4 shrink-0" />
          <span className="hidden lg:inline">WhatsApp</span>
        </a>
        <Link
          to="/contact"
          className="text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded-full transition-colors shadow-md"
        >
          Contattaci
        </Link>
      </div>
    </nav>
  );
}
