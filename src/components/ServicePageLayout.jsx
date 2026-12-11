import React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Check,
  ChevronRight,
  Cpu,
  Globe,
  Layers,
  Smartphone,
} from 'lucide-react';
import BrandVisual from './BrandVisual';
import WhatsAppIcon from './WhatsAppIcon';
import FaqAccordion from './FaqAccordion';
import ContactCtaBand from './ContactCtaBand';
import { buildWhatsAppUrl } from '../lib/contactConfig';

const ICONS = {
  Layers,
  Cpu,
  Smartphone,
  Globe,
};

export default function ServicePageLayout({ service }) {
  const Icon = ICONS[service.iconName] || Layers;
  const contactUrl = `/contact?servizio=${encodeURIComponent(service.ctaContext.contactService)}`;
  const outcomes = service.outcomes || [];
  const highlights = service.highlights || [];
  const deliverables = service.deliverables || [];
  const scenarios = service.scenarios || [];
  const faqs = service.faqs || [];

  return (
    <main id="main-content" className="flex-grow pt-16 lg:pt-[76px]">
      {/* Minimalist Editorial Hero */}
      <section className="relative overflow-hidden surface-hero-glow border-b border-[#E6EAF0] py-16 sm:py-24 lg:py-28">
        <BrandVisual
          variant="backdrop"
          className="absolute inset-0 w-full h-full opacity-90"
        />

        <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
          <nav aria-label="Breadcrumb" className="mb-8">
            <ol className="flex flex-wrap items-center gap-1.5 text-xs text-[#64748B]">
              <li>
                <Link to="/" className="hover:text-[#16375A] transition-colors">
                  Home
                </Link>
              </li>
              <li aria-hidden="true">
                <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
              </li>
              <li>
                <Link to="/#servizi" className="hover:text-[#16375A] transition-colors">
                  Servizi
                </Link>
              </li>
              <li aria-hidden="true">
                <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
              </li>
              <li aria-current="page" className="text-[#16375A] font-medium">
                {service.navTitle}
              </li>
            </ol>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2.5 text-xs font-medium uppercase tracking-[0.14em] text-[#16375A]/80">
                <Icon className="w-4 h-4 text-[#16375A]" strokeWidth={1.75} />
                <span>{service.eyebrow}</span>
              </div>

              <h1 className="text-3xl sm:text-5xl lg:text-[52px] font-semibold tracking-[-0.035em] text-[#0F172A] leading-[1.07] text-balance">
                {service.title}{' '}
                <span className="text-[#16375A]">{service.titleHighlight}</span>
              </h1>

              <p className="text-base sm:text-lg text-[#475569] leading-[1.7] max-w-2xl">
                {service.lead}
              </p>

              <div className="pt-2 flex flex-col sm:flex-row sm:flex-wrap gap-3">
                <Link
                  to={contactUrl}
                  className="inline-flex items-center justify-center gap-2 bg-[#16375A] hover:bg-[#112C4A] text-white font-medium text-sm sm:text-base px-7 py-3.5 rounded-full transition-colors"
                >
                  <span>Richiedi una Consulenza</span>
                  <ArrowRight className="w-4 h-4" strokeWidth={1.75} />
                </Link>
                <a
                  href={buildWhatsAppUrl(service.ctaContext.whatsappMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 bg-white hover:bg-emerald-50 border border-[#DCE4EE] hover:border-emerald-200 text-[#0F172A] font-medium text-sm sm:text-base px-7 py-3.5 rounded-full transition-colors"
                >
                  <WhatsAppIcon className="w-4 h-4 text-[#16A34A]" />
                  <span>Parla su WhatsApp</span>
                </a>
              </div>
            </div>

            {/* Right Client Value Summary Card */}
            <aside className="lg:col-span-5 bg-white/95 border border-[#E6EAF0] rounded-3xl p-7 sm:p-8 shadow-[0_20px_60px_-32px_rgba(22,55,90,0.16)] space-y-6">
              {highlights.length > 0 && (
                <dl className="divide-y divide-[#E6EAF0]">
                  {highlights.map((item) => (
                    <div
                      key={item.label}
                      className="py-3.5 first:pt-0 last:pb-0 flex items-baseline justify-between gap-4"
                    >
                      <dt className="text-xs sm:text-sm text-[#64748B]">{item.label}</dt>
                      <dd className="text-sm font-semibold text-[#16375A] text-right">
                        {item.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              )}

              {outcomes.length > 0 && (
                <div className="pt-6 border-t border-[#E6EAF0] space-y-3">
                  <p className="text-xs font-medium uppercase tracking-[0.12em] text-[#64748B]">
                    Benefici chiave
                  </p>
                  <ul className="space-y-2.5">
                    {outcomes.map((outcome) => (
                      <li
                        key={outcome}
                        className="flex items-start gap-2.5 text-sm text-[#0F172A] leading-relaxed"
                      >
                        <span
                          aria-hidden="true"
                          className="w-5 h-5 rounded-full bg-[#EEF3F8] text-[#16375A] flex items-center justify-center shrink-0 mt-0.5"
                        >
                          <Check className="w-3 h-3" strokeWidth={2.25} />
                        </span>
                        <span>{outcome}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </aside>
          </div>
        </div>
      </section>

      <div className="py-20 lg:py-28 space-y-24 lg:space-y-32">
        {/* Deliverables Grid */}
        {deliverables.length > 0 && (
          <section className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
            <div className="max-w-2xl mb-12 space-y-3">
              <p className="text-xs font-medium uppercase tracking-[0.14em] text-[#16375A]/75">
                Cosa realizziamo
              </p>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-semibold tracking-[-0.025em] text-[#0F172A] leading-tight">
                Componenti e funzionalità progettati attorno al tuo lavoro
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {deliverables.map((item) => (
                <article
                  key={item.title}
                  className="bg-white border border-[#E6EAF0] hover:border-[#16375A]/25 rounded-2xl p-7 sm:p-8 transition-all duration-200"
                >
                  <h3 className="text-lg font-semibold tracking-[-0.015em] text-[#0F172A] mb-3">
                    {item.title}
                  </h3>
                  <p className="text-sm sm:text-[15px] text-[#475569] leading-[1.68]">
                    {item.description}
                  </p>
                </article>
              ))}
            </div>
          </section>
        )}

        {/* Scenarios Section */}
        {scenarios.length > 0 && (
          <section className="bg-white border-y border-[#E6EAF0] py-20 lg:py-24">
            <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
              <div className="max-w-2xl mb-12 space-y-3">
                <p className="text-xs font-medium uppercase tracking-[0.14em] text-[#16375A]/75">
                  Ambiti applicativi
                </p>
                <h2 className="text-2xl sm:text-3xl lg:text-4xl font-semibold tracking-[-0.025em] text-[#0F172A] leading-tight">
                  Come supportiamo aziende e studi ogni giorno
                </h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {scenarios.map((item) => (
                  <article
                    key={item.title}
                    className="bg-[#FAFAFB] border border-[#E6EAF0] rounded-2xl p-7 space-y-3"
                  >
                    <p className="text-xs font-medium uppercase tracking-[0.12em] text-[#16375A]/75">
                      {item.sector}
                    </p>
                    <h3 className="text-lg font-semibold tracking-[-0.015em] text-[#0F172A] leading-snug">
                      {item.title}
                    </h3>
                    <p className="text-sm text-[#475569] leading-[1.68]">{item.description}</p>
                  </article>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Service FAQ */}
        <FaqAccordion
          items={faqs}
          eyebrow="Domande frequenti"
          title={`Chiarimenti su ${service.navTitle}`}
        />

        {/* Final Contact CTA Band */}
        <ContactCtaBand
          title={service.ctaContext.title}
          description={service.ctaContext.description}
          whatsappMessage={service.ctaContext.whatsappMessage}
          contactUrl={contactUrl}
        />
      </div>
    </main>
  );
}
