import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Mail, Phone } from 'lucide-react';
import BrandVisual from './BrandVisual';
import WhatsAppIcon from './WhatsAppIcon';
import { CONTACT_INFO, buildWhatsAppUrl } from '../lib/contactConfig';

export default function ContactCtaBand({
  eyebrow = 'Contatto diretto',
  title = 'Parliamo del tuo prossimo progetto digitale.',
  description = 'Un primo confronto conoscitivo senza impegno per ascoltare i tuoi obiettivi e proporti un percorso chiaro, concreto e su misura.',
  whatsappMessage,
  contactUrl = '/contact',
}) {
  return (
    <section className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
      <div className="relative overflow-hidden surface-dark-brand rounded-3xl px-7 py-12 sm:px-12 sm:py-16 lg:px-16 lg:py-20 text-white shadow-[0_28px_80px_-36px_rgba(14,36,61,0.55)]">
        <BrandVisual
          variant="watermark"
          className="absolute -right-24 -top-12 w-[540px] sm:w-[680px] h-auto opacity-80"
        />

        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-7 space-y-4">
            {eyebrow && (
              <p className="text-xs font-medium uppercase tracking-[0.14em] text-slate-300">
                {eyebrow}
              </p>
            )}
            <h2 className="text-2xl sm:text-3xl lg:text-[40px] font-semibold tracking-[-0.025em] text-white leading-[1.12] text-balance">
              {title}
            </h2>
            <p className="text-base sm:text-[17px] text-slate-300 leading-relaxed max-w-xl">
              {description}
            </p>
          </div>

          <div className="lg:col-span-5 flex flex-col gap-3">
            <Link
              to={contactUrl}
              className="inline-flex items-center justify-center gap-2 bg-white hover:bg-[#F3F6FA] text-[#0E243D] font-medium text-sm sm:text-base px-6 py-3.5 rounded-full transition-colors"
            >
              <span>Richiedi una Consulenza</span>
              <ArrowRight className="w-4 h-4" strokeWidth={1.75} />
            </Link>

            <a
              href={buildWhatsAppUrl(whatsappMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2.5 bg-[#16A34A] hover:bg-[#15803D] text-white font-medium text-sm sm:text-base px-6 py-3.5 rounded-full transition-colors"
            >
              <WhatsAppIcon className="w-4 h-4 shrink-0" />
              <span>Scrivici su WhatsApp</span>
            </a>

            <div className="pt-2 flex flex-wrap items-center justify-center lg:justify-start gap-x-6 gap-y-2 text-xs sm:text-sm text-slate-300">
              <a
                href={CONTACT_INFO.phoneHref}
                className="inline-flex items-center gap-2 hover:text-white transition-colors"
              >
                <Phone className="w-3.5 h-3.5 text-slate-400 shrink-0" strokeWidth={1.75} />
                <span>{CONTACT_INFO.phoneDisplay}</span>
              </a>
              <a
                href={`mailto:${CONTACT_INFO.email}`}
                className="inline-flex items-center gap-2 hover:text-white transition-colors"
              >
                <Mail className="w-3.5 h-3.5 text-slate-400 shrink-0" strokeWidth={1.75} />
                <span>{CONTACT_INFO.email}</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
