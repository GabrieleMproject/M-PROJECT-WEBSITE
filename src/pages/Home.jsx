import React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Cpu,
  Globe,
  Layers,
  ShieldCheck,
  Smartphone,
} from 'lucide-react';
import ArchitectureBlueprint from '../components/ArchitectureBlueprint';
import ComparisonTable from '../components/ComparisonTable';
import ProcessTimeline from '../components/ProcessTimeline';
import FaqAccordion from '../components/FaqAccordion';
import ContactCtaBand from '../components/ContactCtaBand';
import CondoFastLogo from '../components/CondoFastLogo';
import WhatsAppIcon from '../components/WhatsAppIcon';
import peakdockLogo from '../assets/peakdock-logo.svg';
import { buildWhatsAppUrl } from '../lib/contactConfig';
import { SERVICES_LIST } from '../data/servicesData';
import { HOME_FAQS, SECTOR_USE_CASES } from '../data/engineeringData';

const SERVICE_ICONS = {
  Layers,
  Cpu,
  Smartphone,
  Globe,
};

export default function Home() {
  return (
    <main id="main-content" className="flex-grow pt-16 lg:pt-[72px]">
      {/* Hero Section — Swiss Engineering 2 Columns */}
      <section className="bg-swiss-grid border-b border-slate-200 py-14 sm:py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Copy */}
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-md bg-white border border-slate-200 font-mono text-[11px] sm:text-xs font-semibold uppercase tracking-[0.1em] text-[#16375A]">
                <span className="w-2 h-2 rounded-full bg-[#0284C7] shrink-0" aria-hidden="true" />
                <span>Software House B2B · Albavilla (CO) · Italia &amp; UE</span>
              </div>

              <h1 className="text-3xl sm:text-5xl lg:text-[52px] font-extrabold tracking-tight text-[#0F172A] leading-[1.08] text-balance">
                Software house B2B per gestionali cloud,{' '}
                <span className="text-[#16375A]">automazioni AI e app mobile</span> su misura.
              </h1>

              <p className="text-base sm:text-lg text-[#475569] leading-relaxed max-w-2xl">
                <strong>M Project S.r.l.</strong> progetta e sviluppa software gestionali cloud, piattaforme SaaS, app mobile iOS/Android e automazioni aziendali secondo il principio ingegneristico{' '}
                <strong>“Livello 0 = Zero AI”</strong> con controllo umano obbligatorio e Zero Vendor Lock-In. La solidità delle nostre architetture è comprovata in produzione dai brand proprietari{' '}
                <strong>CondoFAST</strong> e <strong>PeakDock</strong>.
              </p>

              <div className="pt-1 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3">
                <Link
                  to="/contact"
                  className="inline-flex items-center justify-center gap-2 bg-[#16375A] hover:bg-[#1E4976] text-white font-semibold text-sm sm:text-base px-6 py-3.5 rounded-lg transition-colors"
                >
                  <span>Richiedi Analisi Tecnica</span>
                  <ArrowRight className="w-4 h-4" strokeWidth={2} />
                </Link>
                <a
                  href={buildWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 bg-[#16A34A] hover:bg-[#15803D] text-white font-semibold text-sm sm:text-base px-6 py-3.5 rounded-lg transition-colors"
                >
                  <WhatsAppIcon className="w-5 h-5" />
                  <span>Scrivici su WhatsApp</span>
                </a>
                <Link
                  to="/metodo"
                  className="inline-flex items-center justify-center gap-1.5 text-sm font-semibold text-[#16375A] hover:text-[#2563EB] px-3 py-2.5 transition-colors"
                >
                  <span>Scopri il Metodo</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>

              {/* 3 Factual Engineering Proofs */}
              <div className="pt-4 grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="bg-white border border-slate-200 rounded-lg px-3.5 py-3">
                  <p className="font-mono text-[11px] font-semibold text-[#0369A1]">LAYER 0</p>
                  <p className="text-xs font-bold text-[#0F172A] mt-0.5">Deterministico · 0 € Token</p>
                </div>
                <div className="bg-white border border-slate-200 rounded-lg px-3.5 py-3">
                  <p className="font-mono text-[11px] font-semibold text-[#0369A1]">CLOUD UE</p>
                  <p className="text-xs font-bold text-[#0F172A] mt-0.5">GDPR · RLS · DPA Art. 28</p>
                </div>
                <div className="bg-white border border-slate-200 rounded-lg px-3.5 py-3">
                  <p className="font-mono text-[11px] font-semibold text-[#0369A1]">PRODUZIONE</p>
                  <p className="text-xs font-bold text-[#0F172A] mt-0.5">App Store &amp; Google Play</p>
                </div>
              </div>
            </div>

            {/* Right Interactive Architecture Blueprint */}
            <div className="lg:col-span-5">
              <ArchitectureBlueprint />
            </div>
          </div>
        </div>
      </section>

      <div className="py-16 lg:py-24 space-y-20 lg:space-y-28">
        {/* 4 B2B Services Section */}
        <section id="servizi" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 scroll-mt-24">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div className="max-w-2xl space-y-2.5">
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.12em] text-[#0369A1]">
                SOLUZIONI B2B SU MISURA
              </p>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[#0F172A]">
                Quattro aree ingegneristiche integrate
              </h2>
              <p className="text-base text-[#475569] leading-relaxed">
                Dalla mappatura operativa fino al rilascio in cloud europeo, con un unico interlocutore tecnico e zero intermediari.
              </p>
            </div>
            <Link
              to="/metodo"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#16375A] hover:text-[#2563EB] shrink-0 transition-colors"
            >
              <span>Vedi architettura e garanzie</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {SERVICES_LIST.map((service) => {
              const Icon = SERVICE_ICONS[service.iconName] || Layers;
              return (
                <article
                  key={service.slug}
                  className="bg-white border border-slate-200 hover:border-slate-300 rounded-xl p-6 sm:p-8 flex flex-col justify-between transition-all hover:shadow-xs"
                >
                  <div>
                    <div className="flex items-center justify-between gap-3 mb-5">
                      <div className="w-11 h-11 rounded-lg bg-slate-100 border border-slate-200 text-[#16375A] flex items-center justify-center">
                        <Icon className="w-5 h-5" strokeWidth={1.75} />
                      </div>
                      <span className="font-mono text-xs font-semibold text-[#64748B]">
                        SERVIZIO {service.code}
                      </span>
                    </div>

                    <h3 className="text-xl font-bold text-[#0F172A] mb-2.5">{service.navTitle}</h3>
                    <p className="text-sm sm:text-base text-[#475569] leading-relaxed mb-5">
                      {service.shortDescription}
                    </p>

                    <ul className="space-y-2 mb-6">
                      {service.bullets.map((bullet) => (
                        <li
                          key={bullet}
                          className="flex items-start gap-2 text-xs sm:text-sm text-[#475569] leading-snug"
                        >
                          <CheckCircle2
                            className="w-4 h-4 text-[#0284C7] shrink-0 mt-0.5"
                            strokeWidth={2}
                          />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-4 border-t border-slate-100">
                    <Link
                      to={service.path}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#16375A] hover:text-[#2563EB] transition-colors"
                    >
                      <span>Approfondisci {service.navTitle}</span>
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        {/* Proprietary Brands — Engineering Proof in Production */}
        <section id="progetti" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 scroll-mt-24">
          <div className="max-w-3xl mb-10 space-y-2.5">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.12em] text-[#0369A1]">
              PROVA INGEGNERISTICA IN PRODUZIONE
            </p>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[#0F172A]">
              Prodotti proprietari progettati e gestiti in casa
            </h2>
            <p className="text-base text-[#475569] leading-relaxed">
              Le stesse architetture cloud, mobile ed e-commerce che progettiamo per le aziende clienti sono operative ogni giorno sui brand proprietari di M Project S.r.l.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* CondoFAST */}
            <article className="group bg-white border border-slate-200 hover:border-slate-300 rounded-xl p-7 sm:p-9 flex flex-col justify-between transition-all">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
                  <CondoFastLogo size={38} theme="light" />
                  <span className="font-mono text-[11px] font-semibold uppercase tracking-wider px-2.5 py-1 rounded-md bg-[#EFF6FF] text-[#16375A] border border-blue-200">
                    SAAS B2B · LIVE
                  </span>
                </div>
                <p className="text-sm sm:text-base text-[#475569] leading-relaxed mb-5">
                  Piattaforma SaaS cloud e App Mobile ufficiale su Apple App Store e Google Play per studi di amministrazione condominiale in Italia: contabilità art. 1130-bis c.c., lavori straordinari art. 1135 c.c., F24 ritenute 4%, riconciliazione bancaria, Registro Sicurezza RAS, Fascicolo GDPR e archivio passaggi di consegne .ZIP.
                </p>
                <div className="flex flex-wrap gap-2 mb-6">
                  <span className="font-mono text-[11px] px-2.5 py-1 rounded-md bg-slate-100 text-[#475569]">
                    PostgreSQL Multi-Tenant RLS
                  </span>
                  <span className="font-mono text-[11px] px-2.5 py-1 rounded-md bg-slate-100 text-[#475569]">
                    iOS App Store &amp; Google Play
                  </span>
                  <span className="font-mono text-[11px] px-2.5 py-1 rounded-md bg-slate-100 text-[#475569]">
                    AI Documentale + HITL
                  </span>
                </div>
              </div>

              <div className="pt-5 border-t border-slate-100 flex flex-wrap items-center gap-x-5 gap-y-2.5">
                <Link
                  to="/condofast"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#16375A] hover:text-[#2563EB] transition-colors"
                >
                  <span>Scheda tecnica</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <a
                  href="https://condofast.it"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-sm font-medium text-[#475569] hover:text-[#0F172A] transition-colors"
                >
                  <span>condofast.it</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
                <a
                  href="https://apps.apple.com/it/app/id6834401160"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-mono text-xs text-[#64748B] hover:text-[#16375A] transition-colors"
                >
                  <span>App Store</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
                <a
                  href="https://play.google.com/store/apps/details?id=it.mprojectsrl.condofast"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-mono text-xs text-[#64748B] hover:text-[#16375A] transition-colors"
                >
                  <span>Google Play</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </article>

            {/* PeakDock */}
            <article className="group bg-white border border-slate-200 hover:border-slate-300 rounded-xl p-7 sm:p-9 flex flex-col justify-between transition-all">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
                  <img
                    src={peakdockLogo}
                    alt="PeakDock"
                    width={180}
                    height={38}
                    className="h-9 w-auto"
                  />
                  <span className="font-mono text-[11px] font-semibold uppercase tracking-wider px-2.5 py-1 rounded-md bg-slate-100 text-[#0F172A] border border-slate-200">
                    E-COMMERCE &amp; 3D · D2C
                  </span>
                </div>
                <p className="text-sm sm:text-base text-[#475569] leading-relaxed mb-5">
                  Brand proprietario direct-to-consumer di supporti da parete minimalisti ingegnerizzati in Italia in PETG ad alta densità per Snowboard, Sci e maschere MTB/Moto. Piattaforma e-commerce con configuratore 3D interattivo, calcolo prezzi e coupon blindati lato server, webhook verificati e conformità GPSR UE.
                </p>
                <div className="flex flex-wrap gap-2 mb-6">
                  <span className="font-mono text-[11px] px-2.5 py-1 rounded-md bg-slate-100 text-[#475569]">
                    Configuratore 3D WebGL
                  </span>
                  <span className="font-mono text-[11px] px-2.5 py-1 rounded-md bg-slate-100 text-[#475569]">
                    Checkout Server-Side Zero-Trust
                  </span>
                  <span className="font-mono text-[11px] px-2.5 py-1 rounded-md bg-slate-100 text-[#475569]">
                    AI Discovery Ready
                  </span>
                </div>
              </div>

              <div className="pt-5 border-t border-slate-100 flex flex-wrap items-center gap-x-5 gap-y-2.5">
                <a
                  href="https://www.peakdock.it"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#16375A] hover:text-[#2563EB] transition-colors"
                >
                  <span>Visita peakdock.it</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
                <Link
                  to="/servizi/ai-discovery-geo"
                  className="inline-flex items-center gap-1 text-sm font-medium text-[#475569] hover:text-[#0F172A] transition-colors"
                >
                  <span>Architettura E-Commerce &amp; GEO</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </article>
          </div>
        </section>

        {/* Sector Use Cases (Anonymous) */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-10 space-y-2.5">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.12em] text-[#0369A1]">
              AMBITI OPERATIVI B2B
            </p>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[#0F172A]">
              Settori in cui progettiamo soluzioni verticali
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {SECTOR_USE_CASES.map((item) => (
              <div
                key={item.code}
                className="bg-white border border-slate-200 rounded-xl p-6 space-y-3"
              >
                <div className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold text-[#0369A1]">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#0284C7]" />
                  <span>{item.code}</span>
                </div>
                <h3 className="text-lg font-bold text-[#0F172A] leading-snug">{item.sector}</h3>
                <p className="text-sm text-[#475569] leading-relaxed">{item.summary}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Comparison Table */}
        <ComparisonTable />

        {/* Process Timeline */}
        <ProcessTimeline />

        {/* FAQ */}
        <FaqAccordion
          items={HOME_FAQS}
          eyebrow="DOMANDE FREQUENTI"
          title="Come lavoriamo con PMI, imprese di servizi e studi professionali"
        />

        {/* Final Dark CTA Band */}
        <ContactCtaBand />
      </div>
    </main>
  );
}
