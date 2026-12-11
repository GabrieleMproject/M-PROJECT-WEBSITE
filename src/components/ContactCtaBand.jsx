import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Mail, Phone } from 'lucide-react';
import WhatsAppIcon from './WhatsAppIcon';
import { CONTACT_INFO, buildWhatsAppUrl } from '../lib/contactConfig';

export default function ContactCtaBand({
  eyebrow = 'CONTATTO TECNICO DIRETTO',
  title = 'Hai un progetto software o un flusso aziendale da digitalizzare?',
  description = 'Parla direttamente con il team tecnico di M Project S.r.l.: partiamo da una call conoscitiva di 15-20 minuti per valutare la fattibilità e consegnarti una proposta chiara a fasi.',
  whatsappMessage,
  contactUrl = '/contact',
}) {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="bg-[#0B1D33] bg-navy-grid border border-[#24558A] rounded-2xl p-6 sm:p-10 lg:p-12 text-white">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-3.5">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.12em] text-[#38BDF8]">
              {eyebrow}
            </p>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-white leading-tight">
              {title}
            </h2>
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-2xl">
              {description}
            </p>
          </div>

          <div className="lg:col-span-5 flex flex-col gap-3">
            <a
              href={buildWhatsAppUrl(whatsappMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2.5 bg-[#16A34A] hover:bg-[#15803D] text-white font-semibold text-sm sm:text-base px-5 py-3.5 rounded-lg transition-colors"
            >
              <WhatsAppIcon className="w-5 h-5 shrink-0" />
              <span>Scrivici su WhatsApp</span>
            </a>

            <Link
              to={contactUrl}
              className="inline-flex items-center justify-center gap-2 bg-white hover:bg-slate-100 text-[#16375A] font-semibold text-sm sm:text-base px-5 py-3.5 rounded-lg transition-colors"
            >
              <span>Richiedi Analisi Tecnica</span>
              <ArrowRight className="w-4 h-4" strokeWidth={2} />
            </Link>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
              <a
                href={CONTACT_INFO.phoneHref}
                className="inline-flex items-center justify-center gap-2 bg-[#0F2744] hover:bg-[#16375A] border border-[#24558A] text-slate-100 font-medium text-xs sm:text-sm px-4 py-3 rounded-lg transition-colors"
              >
                <Phone className="w-4 h-4 text-[#38BDF8] shrink-0" />
                <span>{CONTACT_INFO.phoneDisplay}</span>
              </a>
              <a
                href={`mailto:${CONTACT_INFO.email}`}
                className="inline-flex items-center justify-center gap-2 bg-[#0F2744] hover:bg-[#16375A] border border-[#24558A] text-slate-100 font-medium text-xs sm:text-sm px-4 py-3 rounded-lg transition-colors truncate"
              >
                <Mail className="w-4 h-4 text-[#38BDF8] shrink-0" />
                <span className="truncate">{CONTACT_INFO.email}</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
