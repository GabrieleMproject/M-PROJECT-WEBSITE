import React, { useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Cpu, Globe, Layers, Smartphone } from 'lucide-react';
import BrandVisual from '../components/BrandVisual';
import CondoFastLogo from '../components/CondoFastLogo';
import FaqAccordion from '../components/FaqAccordion';
import ContactCtaBand from '../components/ContactCtaBand';
import WhatsAppIcon from '../components/WhatsAppIcon';
import peakdockLogo from '../assets/peakdock-logo.svg';
import { buildWhatsAppUrl } from '../lib/contactConfig';
import { PRODUCT_LEGAL_LINKS } from '../lib/legalLinks';
import { SERVICES_LIST } from '../data/servicesData';
import { HERO_CONTENT, HOME_FAQS, HOME_PRINCIPLES } from '../data/siteContent';

const SERVICE_ICONS = {
  Layers,
  Cpu,
  Smartphone,
  Globe,
};

export default function Home() {
  const { condofast, peakdock } = PRODUCT_LEGAL_LINKS;
  const heroVisualAnchorRef = useRef(null);

  return (
    <main id="main-content" className="relative flex-grow pt-16 lg:pt-[76px]">
      {/* Seamless Full-Page 3D Extruded M Project Monogram Animated on Scroll (zero box/frame) */}
      <BrandVisual variant="scroll3d" heroAnchorRef={heroVisualAnchorRef} />

      {/* Minimalist Editorial Hero — open transparent surface letting 3D monogram float freely */}
      <section className="relative z-10 surface-hero-glow border-b border-[#E6EAF0]/90 py-12 sm:py-16 lg:py-16 xl:py-20">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            <div className="lg:col-span-7 space-y-5 lg:space-y-6">
              <p className="text-xs font-medium uppercase tracking-[0.14em] text-[#16375A]/80">
                {HERO_CONTENT.badge}
              </p>

              <h1 className="text-4xl sm:text-5xl lg:text-[56px] xl:text-[60px] font-semibold tracking-[-0.038em] text-[#0F172A] leading-[1.04] text-balance">
                {HERO_CONTENT.titleLead}{' '}
                <span className="text-[#16375A]">{HERO_CONTENT.titleAccent}</span>
              </h1>

              <p className="text-lg sm:text-[19px] text-[#475569] leading-[1.6] max-w-xl">
                {HERO_CONTENT.subtitle}
              </p>

              <div className="pt-1 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3.5">
                <Link
                  to="/contact"
                  className="inline-flex items-center justify-center gap-2 bg-[#16375A] hover:bg-[#112C4A] text-white font-medium text-sm sm:text-base px-7 py-3.5 rounded-full transition-colors"
                >
                  <span>{HERO_CONTENT.primaryCta}</span>
                  <ArrowRight className="w-4 h-4" strokeWidth={1.75} />
                </Link>
                <a
                  href={buildWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2.5 bg-white/95 hover:bg-emerald-50 border border-[#DCE4EE] hover:border-emerald-200 text-[#0F172A] font-medium text-sm sm:text-base px-7 py-3.5 rounded-full transition-colors"
                >
                  <WhatsAppIcon className="w-4 h-4 text-[#16A34A]" />
                  <span>{HERO_CONTENT.secondaryCta}</span>
                </a>
              </div>
            </div>

            {/* Invisible open-air spatial anchor (zero border, zero background) aligning the 3D monogram */}
            <div
              ref={heroVisualAnchorRef}
              aria-hidden="true"
              className="lg:col-span-5 h-[190px] sm:h-[230px] lg:h-[290px] xl:h-[310px] pointer-events-none"
            />
          </div>
        </div>
      </section>

      {/* Quiet 3-Pillar Hairline Strip */}
      <section
        aria-label="Principi M Project"
        className="relative z-10 bg-white/82 backdrop-blur-[2px] border-b border-[#E6EAF0]"
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
          <ul className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-[#E6EAF0]">
            {HOME_PRINCIPLES.map((principle) => {
              const label = typeof principle === 'string' ? principle : principle.title;
              return (
                <li
                  key={label}
                  className="py-4 sm:py-5 md:px-8 first:md:pl-0 last:md:pr-0 flex items-center gap-3"
                >
                  <span
                    aria-hidden="true"
                    className="w-1.5 h-1.5 rounded-full bg-[#16375A] shrink-0"
                  />
                  <span className="text-sm sm:text-[15px] font-medium text-[#0F172A]">{label}</span>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <div className="relative z-10 pt-16 pb-20 lg:pt-20 lg:pb-28 space-y-24 lg:space-y-28">
        {/* Services 2x2 Editorial Grid */}
        <section id="servizi" className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 scroll-mt-28">
          <div className="max-w-2xl mb-12 sm:mb-14 space-y-3">
            <p className="text-xs font-medium uppercase tracking-[0.14em] text-[#16375A]/75">
              Servizi
            </p>
            <h2 className="text-3xl sm:text-4xl font-semibold tracking-[-0.025em] text-[#0F172A] leading-tight">
              Tecnologia su misura per far lavorare meglio la tua azienda.
            </h2>
            <p className="text-base sm:text-[17px] text-[#475569] leading-relaxed">
              Dalla progettazione fino al rilascio in cloud europeo, con un unico interlocutore tecnico diretto.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
            {SERVICES_LIST.map((service) => {
              const Icon = SERVICE_ICONS[service.iconName] || Layers;
              return (
                <article
                  key={service.slug}
                  className="group bg-white/92 backdrop-blur-[2px] border border-[#E6EAF0] hover:border-[#16375A]/30 rounded-3xl p-8 sm:p-10 flex flex-col justify-between transition-all duration-300 hover:shadow-[0_20px_50px_-28px_rgba(22,55,90,0.18)]"
                >
                  <div>
                    <div className="w-11 h-11 rounded-2xl bg-[#EEF3F8] text-[#16375A] flex items-center justify-center mb-6">
                      <Icon className="w-5 h-5" strokeWidth={1.75} />
                    </div>
                    <h3 className="text-xl sm:text-2xl font-semibold tracking-[-0.02em] text-[#0F172A] mb-3">
                      {service.navTitle}
                    </h3>
                    <p className="text-sm sm:text-base text-[#475569] leading-[1.68]">
                      {service.shortDescription}
                    </p>
                  </div>

                  <div className="pt-8 mt-6 border-t border-[#F1F5F9]">
                    <Link
                      to={service.path}
                      className="inline-flex items-center gap-2 text-sm font-medium text-[#16375A] group-hover:gap-2.5 transition-all"
                    >
                      <span>Approfondisci</span>
                      <ArrowRight className="w-4 h-4" strokeWidth={1.75} />
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        {/* Proprietary Brands Showcase */}
        <section
          id="progetti"
          className="bg-white/78 backdrop-blur-[2px] border-y border-[#E6EAF0] py-20 lg:py-28 scroll-mt-24"
        >
          <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
            <div className="max-w-2xl mb-12 sm:mb-14 space-y-3">
              <p className="text-xs font-medium uppercase tracking-[0.14em] text-[#16375A]/75">
                Brand proprietari
              </p>
              <h2 className="text-3xl sm:text-4xl font-semibold tracking-[-0.025em] text-[#0F172A] leading-tight">
                Prodotti progettati, lanciati e gestiti da M Project S.r.l.
              </h2>
              <p className="text-base sm:text-[17px] text-[#475569] leading-relaxed">
                Portiamo nei progetti dei nostri clienti la stessa concretezza con cui realizziamo e facciamo crescere ogni giorno i nostri brand.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* CondoFAST Showcase */}
              <article className="group bg-gradient-to-br from-white/95 via-[#FAFAFB]/95 to-[#EEF3F8]/85 border border-[#E6EAF0] hover:border-[#16375A]/30 rounded-3xl p-8 sm:p-10 flex flex-col justify-between transition-all duration-300">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-4 mb-7">
                    <CondoFastLogo size={40} theme="light" />
                    <span className="text-xs font-medium text-[#16375A] bg-[#EEF3F8] px-3 py-1 rounded-full">
                      SaaS &amp; App Mobile
                    </span>
                  </div>
                  <p className="text-base text-[#475569] leading-[1.7] mb-8">
                    La piattaforma cloud e l’app mobile ufficiale per amministratori di condominio in Italia: contabilità ex art. 1130-bis c.c., F24, lavori straordinari, Registro Sicurezza RAS, Fascicolo GDPR e archivio passaggi di consegne.
                  </p>
                </div>

                <div className="pt-6 border-t border-[#E6EAF0] flex flex-wrap items-center gap-x-5 gap-y-3">
                  <Link
                    to="/condofast"
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-[#16375A] hover:text-[#112C4A] transition-colors"
                  >
                    <span>Scopri CondoFAST</span>
                    <ArrowRight className="w-4 h-4" strokeWidth={1.75} />
                  </Link>
                  <a
                    href={condofast.site}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-sm text-[#475569] hover:text-[#0F172A] transition-colors"
                  >
                    <span>condofast.it</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                  <a
                    href={condofast.appStore}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-medium text-[#64748B] hover:text-[#16375A] transition-colors"
                  >
                    <span>App Store</span>
                    <ArrowUpRight className="w-3 h-3" />
                  </a>
                  <a
                    href={condofast.googlePlay}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-medium text-[#64748B] hover:text-[#16375A] transition-colors"
                  >
                    <span>Google Play</span>
                    <ArrowUpRight className="w-3 h-3" />
                  </a>
                </div>
              </article>

              {/* PeakDock Showcase */}
              <article className="group bg-gradient-to-br from-white/95 via-[#FAFAFB]/95 to-[#F3F5F8]/90 border border-[#E6EAF0] hover:border-[#16375A]/30 rounded-3xl p-8 sm:p-10 flex flex-col justify-between transition-all duration-300">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-4 mb-7">
                    <img
                      src={peakdockLogo}
                      alt="PeakDock"
                      width={180}
                      height={38}
                      className="h-9 w-auto"
                    />
                    <span className="text-xs font-medium text-[#0F172A] bg-[#F1F5F9] px-3 py-1 rounded-full">
                      E-Commerce &amp; Design 3D
                    </span>
                  </div>
                  <p className="text-base text-[#475569] leading-[1.7] mb-8">
                    Brand direct-to-consumer di supporti da parete minimalisti progettati e realizzati in Italia per snowboard, sci e attrezzatura outdoor, con piattaforma e-commerce proprietaria e configuratore 3D interattivo.
                  </p>
                </div>

                <div className="pt-6 border-t border-[#E6EAF0] flex flex-wrap items-center gap-x-5 gap-y-3">
                  <a
                    href={peakdock.site}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-[#16375A] hover:text-[#112C4A] transition-colors"
                  >
                    <span>Visita peakdock.it</span>
                    <ArrowUpRight className="w-4 h-4" strokeWidth={1.75} />
                  </a>
                  <Link
                    to="/servizi/ai-discovery-geo"
                    className="inline-flex items-center gap-1 text-sm text-[#475569] hover:text-[#0F172A] transition-colors"
                  >
                    <span>Siti Web &amp; E-Commerce</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </article>
            </div>
          </div>
        </section>

        {/* Essential FAQ */}
        <FaqAccordion
          items={HOME_FAQS}
          eyebrow="Domande frequenti"
          title="Risposte essenziali"
        />

        {/* Final Contact CTA Band */}
        <ContactCtaBand />
      </div>
    </main>
  );
}
