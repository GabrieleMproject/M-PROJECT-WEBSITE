import React, { useRef } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Cpu,
  FileCheck2,
  Globe,
  Layers,
  ShieldCheck,
  Smartphone,
} from 'lucide-react';
import BrandVisual from '../components/BrandVisual';
import CondoFastLogo, { CondoFastIcon } from '../components/CondoFastLogo';
import FaqAccordion from '../components/FaqAccordion';
import ContactCtaBand from '../components/ContactCtaBand';
import WhatsAppIcon from '../components/WhatsAppIcon';
import peakdockLogo from '../assets/peakdock-logo.svg';
import peakdockShowcase from '../assets/peakdock-showcase.webp';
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

function CondoFastVisualStage() {
  return (
    <div
      aria-hidden="true"
      className="relative aspect-[16/10] w-full overflow-hidden bg-gradient-to-br from-[#F2F6FC] via-[#F9FBFE] to-[#E5EFFB] border-b border-[#E6EAF0] select-none"
    >
      {/* Subtle architectural diagonal sheen */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(58% 68% at 80% 18%, rgba(37, 99, 235, 0.1) 0%, rgba(37, 99, 235, 0) 70%)',
        }}
      />

      {/* Minimalist Cloud Browser Frame (right overlap zone reserved cleanly for iPhone) */}
      <div className="absolute left-4 sm:left-6 top-5 sm:top-6 right-14 sm:right-20 bottom-0 rounded-t-2xl bg-white border border-[#DCE5F2] border-b-0 shadow-[0_24px_60px_-28px_rgba(14,36,61,0.22)] transition-transform duration-500 ease-out group-hover:-translate-y-1">
        {/* Clean browser header (all items in unobstructed left zone) */}
        <div className="flex items-center gap-3 pl-3.5 sm:pl-5 pr-[80px] sm:pr-[104px] py-2.5 border-b border-[#EEF2F7]">
          <div className="flex items-center gap-1.5 shrink-0">
            <span className="w-2 h-2 rounded-full bg-slate-200" />
            <span className="w-2 h-2 rounded-full bg-slate-200" />
            <span className="w-2 h-2 rounded-full bg-slate-200" />
          </div>
          <div className="flex items-center gap-1.5 min-w-0">
            <CondoFastIcon size={15} />
            <span className="text-[11px] font-semibold tracking-tight text-[#0F172A] truncate">
              Condo<span className="text-[#2563EB]">FAST</span> Cloud
            </span>
          </div>
        </div>

        {/* Unobstructed content area with guaranteed right safe gutter */}
        <div className="pl-3.5 sm:pl-5 pr-[80px] sm:pr-[104px] py-3.5 sm:py-5 space-y-2.5 sm:space-y-3">
          <div className="grid grid-cols-2 gap-2 sm:gap-2.5">
            <div className="rounded-xl bg-[#F8FAFD] border border-[#EAEFF6] px-2.5 sm:px-3 py-2 sm:py-2.5">
              <p className="text-[10px] text-[#64748B]">Rendiconto</p>
              <p className="text-[11px] sm:text-xs font-semibold text-[#0F172A] mt-0.5 whitespace-nowrap">
                Art. 1130-bis
              </p>
            </div>
            <div className="rounded-xl bg-[#F8FAFD] border border-[#EAEFF6] px-2.5 sm:px-3 py-2 sm:py-2.5">
              <p className="text-[10px] text-[#64748B]">Fiscale &amp; RAS</p>
              <p className="text-[11px] sm:text-xs font-semibold text-[#0F172A] mt-0.5 whitespace-nowrap">
                F24 · GDPR
              </p>
            </div>
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between gap-2 rounded-xl border border-[#EEF2F7] px-2.5 sm:px-3.5 py-2 sm:py-2.5 bg-white">
              <div className="flex items-center gap-2 min-w-0">
                <FileCheck2 className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#2563EB] shrink-0" strokeWidth={1.75} />
                <span className="text-[11px] sm:text-xs font-medium text-[#0F172A] truncate">
                  Bilancio e riparti
                </span>
              </div>
              <span className="hidden sm:inline-flex text-[10px] font-medium text-[#16375A] bg-[#EEF3F8] px-2 py-0.5 rounded-full shrink-0">
                Allineato
              </span>
            </div>

            <div className="flex items-center justify-between gap-2 rounded-xl border border-[#EEF2F7] px-2.5 sm:px-3.5 py-2 sm:py-2.5 bg-white">
              <div className="flex items-center gap-2 min-w-0">
                <ShieldCheck className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#16375A] shrink-0" strokeWidth={1.75} />
                <span className="text-[11px] sm:text-xs font-medium text-[#0F172A] truncate">
                  Archivio .ZIP &amp; Cloud UE
                </span>
              </div>
              <span className="hidden sm:inline-flex text-[10px] font-medium text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full shrink-0">
                Pronto
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Overlapping Minimalist iPhone Silhouette (iOS & Android Ecosystem) */}
      <div className="absolute right-3.5 sm:right-5 top-9 sm:top-11 bottom-[-14px] w-[108px] sm:w-[144px] rounded-[22px] sm:rounded-[24px] bg-[#0F172A] p-[4px] sm:p-[5px] shadow-[0_24px_48px_-16px_rgba(15,23,42,0.42)] transition-transform duration-500 ease-out group-hover:-translate-y-2">
        <div className="w-full h-full rounded-[18px] sm:rounded-[19px] bg-[#FAFAFB] overflow-hidden flex flex-col">
          {/* Notch */}
          <div className="flex justify-center pt-1.5 pb-1">
            <span className="w-8 sm:w-10 h-1.5 rounded-full bg-[#0F172A]/85" />
          </div>

          <div className="px-2 sm:px-2.5 pt-1 sm:pt-1.5 pb-3 space-y-1.5 sm:space-y-2">
            <div className="flex items-center gap-1.5">
              <CondoFastIcon size={13} />
              <span className="text-[9px] sm:text-[10px] font-semibold text-[#0F172A]">
                App Mobile
              </span>
            </div>

            <div className="rounded-lg sm:rounded-xl bg-[#16375A] text-white p-2 sm:p-2.5 space-y-0.5 sm:space-y-1">
              <p className="text-[8px] sm:text-[9px] uppercase tracking-wider text-slate-300">
                Stabile
              </p>
              <p className="text-[9px] sm:text-[10px] font-semibold leading-tight">
                Documenti e avvisi live
              </p>
            </div>

            <div className="rounded-lg sm:rounded-xl bg-white border border-[#E6EAF0] p-1.5 sm:p-2 flex items-center gap-1.5">
              <CheckCircle2 className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-emerald-600 shrink-0" strokeWidth={2} />
              <span className="text-[8.5px] sm:text-[9.5px] font-medium text-[#0F172A] leading-tight">
                iOS &amp; Android
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Home() {
  const { condofast, peakdock } = PRODUCT_LEGAL_LINKS;
  const heroVisualAnchorRef = useRef(null);

  return (
    <main id="main-content" className="relative flex-grow pt-16 lg:pt-[76px]">
      {/* Seamless Full-Page 3D Extruded M Project Monogram Animated Exclusively on Scroll */}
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

        {/* Proprietary Brands — High-Craft Minimalist Showcase */}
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
                Portiamo nei progetti dei nostri clienti la stessa concretezza con cui costruiamo e facciamo crescere ogni giorno i nostri brand.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
              {/* CondoFAST Showcase Card */}
              <article className="group bg-white/95 border border-[#E6EAF0] hover:border-[#16375A]/30 rounded-3xl overflow-hidden flex flex-col justify-between transition-all duration-300 hover:shadow-[0_24px_64px_-32px_rgba(22,55,90,0.2)]">
                <CondoFastVisualStage />

                <div className="p-7 sm:p-9 flex flex-col flex-grow justify-between">
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-4 mb-5">
                      <CondoFastLogo size={36} theme="light" />
                      <span className="text-xs font-medium text-[#16375A] bg-[#EEF3F8] px-3 py-1 rounded-full">
                        SaaS &amp; App Mobile
                      </span>
                    </div>
                    <p className="text-sm sm:text-base text-[#475569] leading-[1.7] mb-5">
                      La piattaforma cloud e l’app mobile ufficiale per amministratori di condominio in Italia: contabilità ex art. 1130-bis c.c., F24, lavori straordinari, Registro Sicurezza RAS, Fascicolo GDPR e archivio consegne in .ZIP.
                    </p>
                    <p className="text-xs text-[#64748B] mb-7">
                      Cloud Europeo · App Apple &amp; Google Play · Conformità GDPR Art. 28
                    </p>
                  </div>

                  <div className="pt-5 border-t border-[#E6EAF0] flex flex-wrap items-center gap-x-5 gap-y-3">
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
                </div>
              </article>

              {/* PeakDock Showcase Card */}
              <article className="group bg-white/95 border border-[#E6EAF0] hover:border-[#16375A]/30 rounded-3xl overflow-hidden flex flex-col justify-between transition-all duration-300 hover:shadow-[0_24px_64px_-32px_rgba(22,55,90,0.2)]">
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#F4F5F7] border-b border-[#E6EAF0]">
                  <img
                    src={peakdockShowcase}
                    alt="Supporto da parete minimalista PeakDock per snowboard e maschera"
                    width={1200}
                    height={896}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-black/10 to-transparent"
                  />
                </div>

                <div className="p-7 sm:p-9 flex flex-col flex-grow justify-between">
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-4 mb-5">
                      <img
                        src={peakdockLogo}
                        alt="PeakDock"
                        width={180}
                        height={38}
                        className="h-8 sm:h-9 w-auto"
                      />
                      <span className="text-xs font-medium text-[#0F172A] bg-[#F1F5F9] px-3 py-1 rounded-full">
                        E-Commerce &amp; Design 3D
                      </span>
                    </div>
                    <p className="text-sm sm:text-base text-[#475569] leading-[1.7] mb-5">
                      Brand direct-to-consumer di supporti da parete minimalisti progettati e realizzati in Italia per snowboard, sci e attrezzatura outdoor, con piattaforma e-commerce proprietaria e configuratore 3D interattivo.
                    </p>
                    <p className="text-xs text-[#64748B] mb-7">
                      Design Made in Italy · Configuratore 3D Interattivo · Conformità GPSR UE
                    </p>
                  </div>

                  <div className="pt-5 border-t border-[#E6EAF0] flex flex-wrap items-center gap-x-5 gap-y-3">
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
