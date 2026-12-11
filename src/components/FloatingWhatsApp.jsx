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
      className="fixed bottom-5 right-5 z-30 inline-flex items-center gap-2 bg-[#16A34A] hover:bg-[#15803D] text-white font-medium text-sm px-4 py-3 rounded-full shadow-[0_10px_28px_-8px_rgba(22,163,74,0.55)] hover:shadow-[0_14px_32px_-8px_rgba(21,128,61,0.65)] transition-all duration-200"
    >
      <WhatsAppIcon className="w-5 h-5 shrink-0" />
      <span className="hidden sm:inline">WhatsApp</span>
    </a>
  );
}
