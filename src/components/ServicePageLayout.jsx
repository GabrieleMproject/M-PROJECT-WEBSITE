import React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ChevronRight,
  Cpu,
  Globe,
  Layers,
  Smartphone,
  ShieldCheck,
} from 'lucide-react';
import WhatsAppIcon from './WhatsAppIcon';
import ProcessTimeline from './ProcessTimeline';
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

  return (
    <main id="main-content" className="flex-grow pt-16 lg:pt-[72px]">
      {/* Hero Section */}
      <section className="bg-swiss-grid border-b border-slate-200 py-14 sm:py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Breadcrumb */}
          <nav aria-label="Breadcrumb" className="mb-6">
            <ol className="flex flex-wrap items-center gap-1.5 font-mono text-xs text-[#64748B]">
              <li>
                <Link to="/" className="hover:text-[#16375A] transition-colors">
                  Home
                </Link>
              </li>
              <li aria-hidden="true">
                <ChevronRight className="w-3.5 h-3.5" />
              </li>
              <li>
                <Link to="/#servizi" className="hover:text-[#16375A] transition-colors">
                  Servizi
                </Link>
              </li>
              <li aria-hidden="true">
                <ChevronRight className="w-3.5 h-3.5" />
              </li>
              <li aria-current="page" className="text-[#16375A] font-semibold">
                {service.navTitle}
              </li>
            </ol>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            <div className="lg:col-span-8 space-y-5">
              <div className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.12em] text-[#0369A1]">
                <span className="w-2 h-2 rounded-full bg-[#0284C7]" aria-hidden="true" />
                <span>{service.eyebrow}</span>
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#0F172A] leading-[1.1] text-balance">
                {service.title}{' '}
                <span className="text-[#16375A]">{service.titleHighlight}</span>
              </h1>

              <p className="text-base sm:text-lg text-[#475569] leading-relaxed max-w-3xl">
                {service.lead}
              </p>

              <div className="pt-2 flex flex-col sm:flex-row gap-3">
                <Link
                  to={contactUrl}
                  className="inline-flex items-center justify-center gap-2 bg-[#16375A] hover:bg-[#1E4976] text-white font-semibold text-sm sm:text-base px-6 py-3.5 rounded-lg transition-colors"
                >
                  <span>Richiedi Analisi Tecnica</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <a
                  href={buildWhatsAppUrl(service.ctaContext.whatsappMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 bg-[#16A34A] hover:bg-[#15803D] text-white font-semibold text-sm sm:text-base px-6 py-3.5 rounded-lg transition-colors"
                >
                  <WhatsAppIcon className="w-5 h-5" />
                  <span>Parla su WhatsApp</span>
                </a>
              </div>
            </div>

            {/* Right Metrics Spec Card */}
            <aside className="lg:col-span-4 bg-white border border-slate-200 rounded-xl overflow-hidden shadow-xs">
              <div className="bg-[#0B1D33] text-white px-5 py-3.5 flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <Icon className="w-4 h-4 text-[#38BDF8]" strokeWidth={1.75} />
                  <span className="font-mono text-xs font-semibold tracking-wider">
                    SPEC // {service.code}
                  </span>
                </div>
                <span className="font-mono text-[11px] text-slate-300">B2B · UE</span>
              </div>
              <dl className="divide-y divide-slate-200">
                {service.metricsBar.map((metric) => (
                  <div key={metric.code} className="px-5 py-4 flex items-center justify-between gap-3">
                    <div>
                      <dt className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[#64748B]">
                        {metric.code}
                      </dt>
                      <dd className="text-xs text-[#475569] mt-0.5">{metric.label}</dd>
                    </div>
                    <div className="text-right font-mono text-xs sm:text-sm font-bold text-[#16375A]">
                      {metric.value}
                    </div>
                  </div>
                ))}
              </dl>
            </aside>
          </div>
        </div>
      </section>

      <div className="py-16 lg:py-24 space-y-20 lg:space-y-24">
        {/* Context & Deliverables Matrix */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="max-w-3xl space-y-3">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.12em] text-[#0369A1]">
              DELIVERABLES &amp; INGEGNERIA
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#0F172A]">
              {service.contextTitle}
            </h2>
            <p className="text-base text-[#475569] leading-relaxed">{service.contextBody}</p>
          </div>

          {/* Mobile Cards */}
          <div className="md:hidden space-y-4">
            {service.deliverablesTable.map((row) => (
              <div
                key={row.area}
                className="bg-white border border-slate-200 rounded-xl p-5 space-y-2.5"
              >
                <h3 className="text-base font-bold text-[#16375A]">{row.area}</h3>
                <p className="text-sm text-[#0F172A] leading-relaxed">{row.deliverable}</p>
                <p className="text-sm text-[#475569] pt-2 border-t border-slate-100 leading-relaxed">
                  {row.benefit}
                </p>
              </div>
            ))}
          </div>

          {/* Desktop Table */}
          <div className="hidden md:block bg-white border border-slate-200 rounded-xl overflow-hidden">
            <table className="w-full border-collapse text-left">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50">
                  <th
                    scope="col"
                    className="w-[24%] px-6 py-4 font-mono text-xs font-semibold uppercase tracking-wider text-[#475569]"
                  >
                    Area / Ambito
                  </th>
                  <th
                    scope="col"
                    className="w-[40%] px-6 py-4 font-mono text-xs font-semibold uppercase tracking-wider text-[#475569]"
                  >
                    Implementazione Tecnica
                  </th>
                  <th
                    scope="col"
                    className="w-[36%] px-6 py-4 bg-[#16375A] font-mono text-xs font-semibold uppercase tracking-wider text-white"
                  >
                    Impatto Operativo
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {service.deliverablesTable.map((row) => (
                  <tr key={row.area} className="align-top">
                    <th scope="row" className="px-6 py-5 text-sm font-bold text-[#0F172A]">
                      {row.area}
                    </th>
                    <td className="px-6 py-5 text-sm text-[#475569] leading-relaxed">
                      {row.deliverable}
                    </td>
                    <td className="px-6 py-5 text-sm font-medium text-[#0F172A] bg-[#EFF6FF]/40 leading-relaxed">
                      {row.benefit}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Architecture Layer Application */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-[#0B1D33] text-white rounded-2xl border border-[#24558A] p-6 sm:p-10">
            <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
              <div className="space-y-1.5">
                <p className="font-mono text-xs font-semibold uppercase tracking-[0.12em] text-[#38BDF8]">
                  APPLICAZIONE ARCHITETTURA M PROJECT
                </p>
                <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">
                  Come costruiamo questa soluzione sui 3 layer
                </h2>
              </div>
              <Link
                to="/metodo"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#38BDF8] hover:text-white transition-colors"
              >
                <span>Approfondisci il Metodo</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              <div className="bg-[#0F2744] border border-[#24558A] rounded-xl p-5 space-y-2.5">
                <span className="font-mono text-xs font-semibold text-[#38BDF8]">
                  L0 · DETERMINISTICO (0 € TOKEN)
                </span>
                <p className="text-sm text-slate-200 leading-relaxed">{service.architectureNotes.l0}</p>
              </div>
              <div className="bg-[#0F2744] border border-[#24558A] rounded-xl p-5 space-y-2.5">
                <span className="font-mono text-xs font-semibold text-[#38BDF8]">
                  L1 · AI CONTROLLATA &amp; HITL
                </span>
                <p className="text-sm text-slate-200 leading-relaxed">{service.architectureNotes.l1}</p>
              </div>
              <div className="bg-[#0F2744] border border-[#24558A] rounded-xl p-5 space-y-2.5">
                <span className="font-mono text-xs font-semibold text-[#38BDF8]">
                  L2 · CLOUD UE &amp; SICUREZZA
                </span>
                <p className="text-sm text-slate-200 leading-relaxed">{service.architectureNotes.l2}</p>
              </div>
            </div>
          </div>
        </section>

        {/* Sector Use Cases */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-10 space-y-2.5">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.12em] text-[#0369A1]">
              SCENARI APPLICATIVI
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#0F172A]">
              Ambiti operativi e prove in produzione
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {service.useCases.map((item) => (
              <article
                key={item.title}
                className="bg-white border border-slate-200 rounded-xl p-6 space-y-3"
              >
                <div className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-[#0369A1]">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#0284C7] shrink-0" />
                  <span>{item.sector}</span>
                </div>
                <h3 className="text-lg font-bold text-[#0F172A] leading-snug">{item.title}</h3>
                <p className="text-sm text-[#475569] leading-relaxed">{item.description}</p>
              </article>
            ))}
          </div>
        </section>

        {/* Process Timeline */}
        <ProcessTimeline
          steps={service.phases}
          eyebrow="TEMPI & FASI INDICATIVE"
          title="Come attiviamo il progetto, passo dopo passo"
          subtitle="Tempi trasparenti e modulari senza listini rigidi: il perimetro viene calibrato sui flussi prioritari della tua organizzazione."
        />

        {/* FAQ */}
        <FaqAccordion
          items={service.faqs}
          eyebrow="DOMANDE FREQUENTI SUL SERVIZIO"
          title={`Domande comuni su ${service.navTitle}`}
        />

        {/* CTA Band */}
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
