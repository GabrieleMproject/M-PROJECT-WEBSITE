import React from 'react';
import { Link } from 'react-router-dom';
import {
  Archive,
  ArrowRight,
  ArrowUpRight,
  Building2,
  ChevronRight,
  Cloud,
  ShieldCheck,
  Smartphone,
  Sparkles,
} from 'lucide-react';
import BrandVisual from '../components/BrandVisual';
import CondoFastLogo from '../components/CondoFastLogo';
import FaqAccordion from '../components/FaqAccordion';
import WhatsAppIcon from '../components/WhatsAppIcon';
import { buildWhatsAppUrl } from '../lib/contactConfig';
import { PRODUCT_LEGAL_LINKS } from '../lib/legalLinks';
import { CONDOFAST_FAQS, CONDOFAST_FEATURES } from '../data/siteContent';

const FEATURE_ICONS = {
  Building2,
  Cloud,
  Sparkles,
  Smartphone,
  ShieldCheck,
  Archive,
};

const ONBOARDING_STEPS = [
  {
    step: '01',
    title: 'Demo operativa di 15 minuti',
    description:
      'Mostriamo dal vivo la gestione di un condominio reale: contabilità, F24, Registro Sicurezza RAS e App Mobile.',
  },
  {
    step: '02',
    title: 'Avvio su un condominio pilota',
    description:
      'Importiamo insieme anagrafiche, tabelle millesimali e saldi iniziali da Excel, CSV o PDF verificando ogni quadratura.',
  },
  {
    step: '03',
    title: 'Estensione graduale allo studio',
    description:
      'Una volta validato il flusso sul primo stabile, pianifichiamo il passaggio progressivo degli altri condomini nei tempi dello studio.',
  },
];

export default function CondoFast() {
  const { condofast } = PRODUCT_LEGAL_LINKS;

  const legalDocs = [
    { label: 'Privacy Policy', href: condofast.privacy },
    { label: 'Termini di Servizio', href: condofast.terms },
    { label: 'DPA Art. 28 GDPR', href: condofast.dpa },
    { label: 'Sicurezza Cloud', href: condofast.security },
    { label: 'AI Compliance', href: condofast.aiCompliance },
    ...(condofast.cookiePolicy
      ? [{ label: 'Cookie Policy', href: condofast.cookiePolicy }]
      : []),
  ];

  return (
    <main id="main-content" className="flex-grow pt-16 lg:pt-[76px]">
      {/* Minimalist Hero */}
      <section className="relative overflow-hidden surface-hero-glow border-b border-[#E6EAF0] py-16 sm:py-24 lg:py-28">
        <BrandVisual
          variant="backdrop"
          className="absolute inset-0 w-full h-full opacity-85"
        />

        <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
          <nav aria-label="Breadcrumb" className="mb-8">
            <ol className="flex items-center gap-1.5 text-xs text-[#64748B]">
              <li>
                <Link to="/" className="hover:text-[#16375A] transition-colors">
                  Home
                </Link>
              </li>
              <li aria-hidden="true">
                <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
              </li>
              <li aria-current="page" className="text-[#16375A] font-medium">
                CondoFAST
              </li>
            </ol>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-8 space-y-6">
              <div className="inline-flex items-center gap-3">
                <CondoFastLogo size={40} theme="light" />
                <span className="h-5 w-px bg-[#DCE4EE]" aria-hidden="true" />
                <span className="text-xs font-medium uppercase tracking-[0.12em] text-[#16375A]/80">
                  Prodotto M Project S.r.l.
                </span>
              </div>

              <h1 className="text-3xl sm:text-5xl lg:text-[54px] font-semibold tracking-[-0.035em] text-[#0F172A] leading-[1.06] text-balance">
                Il gestionale cloud e l’app mobile{' '}
                <span className="text-[#16375A]">per amministratori di condominio.</span>
              </h1>

              <p className="text-base sm:text-lg text-[#475569] leading-[1.7] max-w-2xl">
                <strong>CondoFAST</strong> (condofast.it) è la piattaforma SaaS cloud progettata e gestita da M Project S.r.l. per gli studi di amministrazione condominiale in Italia. Riunisce in un ambiente browser veloce e nell’app mobile ufficiale contabilità a norma, adempimenti fiscali, sicurezza e comunicazione con i condòmini.
              </p>

              <div className="pt-2 flex flex-col sm:flex-row sm:flex-wrap gap-3">
                <a
                  href={condofast.demo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 bg-[#16375A] hover:bg-[#112C4A] text-white font-medium text-sm sm:text-base px-7 py-3.5 rounded-full transition-colors"
                >
                  <span>Prenota Demo di 15 Minuti</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
                <a
                  href={buildWhatsAppUrl(
                    'Ciao M Project S.r.l., vorrei informazioni o prenotare una demo di CondoFAST per il mio studio.'
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 bg-white hover:bg-emerald-50 border border-[#DCE4EE] hover:border-emerald-200 text-[#0F172A] font-medium text-sm sm:text-base px-6 py-3.5 rounded-full transition-colors"
                >
                  <WhatsAppIcon className="w-4 h-4 text-[#16A34A]" />
                  <span>Scrivici su WhatsApp</span>
                </a>
                <a
                  href={condofast.pricing}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 text-sm font-medium text-[#16375A] hover:text-[#112C4A] px-4 py-3.5 transition-colors"
                >
                  <span>Piani su condofast.it</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              </div>
            </div>

            {/* Official Store & Access Card */}
            <aside className="lg:col-span-4 bg-white border border-[#E6EAF0] rounded-3xl p-7 shadow-[0_20px_60px_-32px_rgba(22,55,90,0.16)] space-y-6">
              <div>
                <p className="text-xs font-medium uppercase tracking-[0.14em] text-[#16375A]/75 mb-2">
                  Piattaforma attiva
                </p>
                <p className="text-sm text-[#475569] leading-relaxed">
                  Web app in cloud europeo senza installazioni locali e app mobile ufficiale pubblicata sugli store.
                </p>
              </div>

              <div className="space-y-2.5 pt-5 border-t border-[#E6EAF0]">
                <p className="text-xs font-medium uppercase tracking-[0.12em] text-[#64748B]">
                  App Mobile Ufficiale
                </p>
                <a
                  href={condofast.appStore}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between px-4 py-3 rounded-2xl bg-[#FAFAFB] hover:bg-[#EEF3F8] border border-[#E6EAF0] text-sm font-medium text-[#0F172A] transition-colors"
                >
                  <span>Apple App Store (iOS)</span>
                  <ArrowUpRight className="w-4 h-4 text-[#16375A]" />
                </a>
                <a
                  href={condofast.googlePlay}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between px-4 py-3 rounded-2xl bg-[#FAFAFB] hover:bg-[#EEF3F8] border border-[#E6EAF0] text-sm font-medium text-[#0F172A] transition-colors"
                >
                  <span>Google Play (Android)</span>
                  <ArrowUpRight className="w-4 h-4 text-[#16375A]" />
                </a>
                <a
                  href={condofast.site}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between px-4 py-3 rounded-2xl bg-[#FAFAFB] hover:bg-[#EEF3F8] border border-[#E6EAF0] text-sm font-medium text-[#0F172A] transition-colors"
                >
                  <span>Portale condofast.it</span>
                  <ArrowUpRight className="w-4 h-4 text-[#16375A]" />
                </a>
              </div>
            </aside>
          </div>
        </div>
      </section>

      <div className="py-20 lg:py-28 space-y-24 lg:space-y-32">
        {/* 6 Core Benefit Cards */}
        <section className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12 space-y-3">
            <p className="text-xs font-medium uppercase tracking-[0.14em] text-[#16375A]/75">
              Funzionalità principali
            </p>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-semibold tracking-[-0.025em] text-[#0F172A] leading-tight">
              Tutto lo studio condominiale in un unico spazio ordinato
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {CONDOFAST_FEATURES.map((feature) => {
              const Icon = FEATURE_ICONS[feature.iconName] || Building2;
              return (
                <article
                  key={feature.title}
                  className="bg-white border border-[#E6EAF0] hover:border-[#16375A]/25 rounded-3xl p-7 sm:p-8 transition-all duration-200"
                >
                  <div className="w-10 h-10 rounded-2xl bg-[#EEF3F8] text-[#16375A] flex items-center justify-center mb-5">
                    <Icon className="w-5 h-5" strokeWidth={1.75} />
                  </div>
                  <h3 className="text-lg font-semibold tracking-[-0.015em] text-[#0F172A] mb-2.5">
                    {feature.title}
                  </h3>
                  <p className="text-sm sm:text-[15px] text-[#475569] leading-[1.68]">
                    {feature.description}
                  </p>
                </article>
              );
            })}
          </div>
        </section>

        {/* Guided Pilot Onboarding */}
        <section className="bg-white border-y border-[#E6EAF0] py-20 lg:py-24">
          <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
            <div className="max-w-2xl mb-12 space-y-3">
              <p className="text-xs font-medium uppercase tracking-[0.14em] text-[#16375A]/75">
                Avvio graduale
              </p>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-semibold tracking-[-0.025em] text-[#0F172A] leading-tight">
                Migrazione guidata partendo da un primo stabile pilota
              </h2>
              <p className="text-base text-[#475569] leading-relaxed">
                Nessun cambio traumatico su tutto lo studio: affianchiamo il passaggio passo dopo passo verificando ogni saldo prima di procedere.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {ONBOARDING_STEPS.map((item) => (
                <div
                  key={item.step}
                  className="bg-[#FAFAFB] border border-[#E6EAF0] rounded-2xl p-7 space-y-3"
                >
                  <span className="text-xs font-semibold tracking-[0.1em] text-[#16375A]/70">
                    FASE {item.step}
                  </span>
                  <h3 className="text-lg font-semibold text-[#0F172A]">{item.title}</h3>
                  <p className="text-sm text-[#475569] leading-[1.68]">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CondoFAST Legal & Compliance Hub */}
        <section className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
          <div className="bg-white border border-[#E6EAF0] rounded-3xl p-7 sm:p-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="space-y-1.5 max-w-xl">
              <p className="text-xs font-medium uppercase tracking-[0.14em] text-[#16375A]/75">
                Trasparenza e conformità
              </p>
              <h2 className="text-xl sm:text-2xl font-semibold tracking-[-0.02em] text-[#0F172A]">
                Documentazione legale e privacy di CondoFAST
              </h2>
              <p className="text-sm text-[#475569]">
                Consulta l’informativa privacy, i termini di servizio, il DPA Art. 28 e i documenti di sicurezza pubblicati sui portali ufficiali.
              </p>
            </div>
            <div className="flex flex-wrap gap-2.5">
              {legalDocs.map((doc) => (
                <a
                  key={doc.label}
                  href={doc.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium text-[#16375A] bg-[#FAFAFB] hover:bg-[#EEF3F8] border border-[#E6EAF0] px-4 py-2.5 rounded-full transition-colors"
                >
                  <span>{doc.label}</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ */}
        <FaqAccordion
          items={CONDOFAST_FAQS}
          eyebrow="Domande frequenti"
          title="Chiarimenti su CondoFAST"
        />

        {/* Final Dark CTA */}
        <section className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden surface-dark-brand rounded-3xl px-7 py-12 sm:px-12 sm:py-16 text-white shadow-[0_28px_80px_-36px_rgba(14,36,61,0.55)]">
            <BrandVisual
              variant="watermark"
              className="absolute -right-24 -top-12 w-[540px] h-auto opacity-75"
            />

            <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
              <div className="space-y-4 max-w-2xl">
                <CondoFastLogo size={38} theme="dark" />
                <h2 className="text-2xl sm:text-3xl lg:text-4xl font-semibold tracking-[-0.025em] leading-tight">
                  Scopri CondoFAST dal vivo in una demo di 15 minuti
                </h2>
                <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                  Esplora i piani trasparenti e prenota la tua dimostrazione su condofast.it, oppure scrivi direttamente al team di M Project S.r.l.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row lg:flex-col gap-3 shrink-0">
                <a
                  href={condofast.demo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 bg-white hover:bg-[#F3F6FA] text-[#0E243D] font-medium px-6 py-3.5 rounded-full transition-colors text-sm sm:text-base"
                >
                  <span>Prenota Demo su condofast.it</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
                <Link
                  to="/contact?servizio=CondoFAST%20%E2%80%94%20Demo%20%2F%20Informazioni"
                  className="inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white/15 border border-white/20 text-white font-medium px-6 py-3.5 rounded-full transition-colors text-sm sm:text-base"
                >
                  <span>Scrivi a M Project S.r.l.</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
