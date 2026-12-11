import React from 'react';
import WhatsAppIcon from './WhatsAppIcon';
import { buildWhatsAppUrl } from '../lib/contactConfig';

export default function FloatingWhatsApp() {
  return (
    <a
      href={buildWhatsAppUrl()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Scrivici su WhatsApp"
      className="fixed bottom-4 right-4 z-30 inline-flex items-center gap-2 bg-[#16A34A] hover:bg-[#15803D] text-white font-semibold text-sm px-4 py-3 rounded-xl shadow-md hover:shadow-lg transition-all duration-200"
    >
      <WhatsAppIcon className="w-5 h-5 shrink-0" />
      <span className="hidden sm:inline">WhatsApp</span>
    </a>
  );
}
