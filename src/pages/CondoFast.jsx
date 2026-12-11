import React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  ChevronRight,
  ShieldCheck,
  Smartphone,
} from 'lucide-react';
import CondoFastLogo from '../components/CondoFastLogo';
import WhatsAppIcon from '../components/WhatsAppIcon';
import FaqAccordion from '../components/FaqAccordion';
import { buildWhatsAppUrl } from '../lib/contactConfig';
import { CONDOFAST_FAQS, CONDOFAST_MODULES } from '../data/engineeringData';

const PILOTA_STEPS = [
  {
    step: '01',
    title: 'Demo Live di 15 Minuti',
    description:
      'Presentazione operativa su un condominio dimostrativo reale: contabilità, F24, Registro Sicurezza RAS e App Mobile.',
  },
  {
    step: '02',
    title: 'Avvio su 1 Condominio Pilota',
    description:
      'Importazione guidata di anagrafiche, tabelle millesimali e saldi iniziali da Excel, CSV o PDF con verifica congiunta delle quadrature.',
  },
  {
    step: '03',
    title: 'Estensione Graduale allo Studio',
    description:
      'Una volta validato il flusso sul pilota, pianifichiamo il passaggio progressivo degli altri stabili secondo i tempi operativi dello studio.',
  },
];

export default function CondoFast() {
  return (
    <main id="main-content" className="flex-grow pt-16 lg:pt-[72px]">
      {/* Hero */}
      <section className="bg-swiss-grid border-b border-slate-200 py-14 sm:py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav aria-label="Breadcrumb" className="mb-6">
            <ol className="flex items-center gap-1.5 font-mono text-xs text-[#64748B]">
              <li>
                <Link to="/" className="hover:text-[#16375A] transition-colors">
                  Home
                </Link>
              </li>
              <li aria-hidden="true">
                <ChevronRight className="w-3.5 h-3.5" />
              </li>
              <li aria-current="page" className="text-[#16375A] font-semibold">
                CondoFAST
              </li>
            </ol>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-8 space-y-5">
              <div className="inline-flex items-center gap-3 bg-white border border-slate-200 rounded-xl px-4 py-2.5">
                <CondoFastLogo size={36} theme="light" />
                <span className="h-5 w-px bg-slate-200" aria-hidden="true" />
                <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#0369A1]">
                  PRODOTTO PROPRIETARIO M PROJECT S.R.L.
                </span>
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#0F172A] leading-[1.1] text-balance">
                CondoFAST: il gestionale cloud e app mobile{' '}
                <span className="text-[#16375A]">per amministratori di condominio.</span>
              </h1>

              <p className="text-base sm:text-lg text-[#475569] leading-relaxed max-w-3xl">
                CondoFAST (<strong>condofast.it</strong>) è la piattaforma SaaS cloud sviluppata e gestita direttamente da M Project S.r.l. per gli studi di amministrazione condominiale in Italia. Copre in un unico ambiente browser e app mobile ufficiale su Apple App Store e Google Play la contabilità condominiale a norma art. 1130-bis c.c., i lavori straordinari ex art. 1135 c.c., gli F24 con ritenuta d’acconto al 4%, il Registro Anagrafe Sicurezza (RAS), il Fascicolo GDPR e l’archivio passaggi di consegne .ZIP.
              </p>

              <div className="pt-2 flex flex-col sm:flex-row sm:flex-wrap gap-3">
                <a
                  href="https://condofast.it/?demo=1&source=mprojectsrl"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 bg-[#16375A] hover:bg-[#1E4976] text-white font-semibold text-sm sm:text-base px-6 py-3.5 rounded-lg transition-colors"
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
                  className="inline-flex items-center justify-center gap-2 bg-[#16A34A] hover:bg-[#15803D] text-white font-semibold text-sm sm:text-base px-6 py-3.5 rounded-lg transition-colors"
                >
                  <WhatsAppIcon className="w-5 h-5" />
                  <span>Scrivici su WhatsApp</span>
                </a>
                <a
                  href="https://condofast.it/pricing.html"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 bg-white hover:bg-slate-50 border border-slate-300 text-[#16375A] font-semibold text-sm sm:text-base px-5 py-3.5 rounded-lg transition-colors"
                >
                  <span>Vedi Piani su condofast.it</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              </div>
            </div>

            {/* Right Store & Architecture Card */}
            <aside className="lg:col-span-4 bg-white border border-slate-200 rounded-xl overflow-hidden">
              <div className="bg-[#0B1D33] text-white px-5 py-3.5 flex items-center justify-between">
                <span className="font-mono text-xs font-semibold tracking-wider">
                  PIATTAFORMA LIVE
                </span>
                <span className="font-mono text-[11px] text-[#38BDF8]">WEB · iOS · ANDROID</span>
              </div>
              <div className="p-5 space-y-4">
                <div className="space-y-2 text-sm text-[#475569]">
                  <div className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#0284C7] shrink-0 mt-0.5" />
                    <span>100% browser cloud UE (Windows, Mac, tablet)</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#0284C7] shrink-0 mt-0.5" />
                    <span>Isolamento database multi-tenant RLS + DPA Art. 28</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#0284C7] shrink-0 mt-0.5" />
                    <span>Calcoli contabili deterministici + verifica umana</span>
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-200 space-y-2.5">
                  <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#64748B] flex items-center gap-1.5">
                    <Smartphone className="w-3.5 h-3.5 text-[#16375A]" />
                    <span>App Mobile Ufficiale</span>
                  </p>
                  <div className="grid grid-cols-1 gap-2">
                    <a
                      href="https://apps.apple.com/it/app/id6834401160"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-between px-3.5 py-2.5 rounded-lg bg-slate-50 hover:bg-[#EFF6FF] border border-slate-200 text-sm font-semibold text-[#0F172A] transition-colors"
                    >
                      <span>Apple App Store (iOS)</span>
                      <ArrowUpRight className="w-4 h-4 text-[#16375A]" />
                    </a>
                    <a
                      href="https://play.google.com/store/apps/details?id=it.mprojectsrl.condofast"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-between px-3.5 py-2.5 rounded-lg bg-slate-50 hover:bg-[#EFF6FF] border border-slate-200 text-sm font-semibold text-[#0F172A] transition-colors"
                    >
                      <span>Google Play Store (Android)</span>
                      <ArrowUpRight className="w-4 h-4 text-[#16375A]" />
                    </a>
                  </div>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>

      <div className="py-16 lg:py-24 space-y-20 lg:space-y-24">
        {/* Modules Table */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="max-w-3xl space-y-2.5">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.12em] text-[#0369A1]">
              ARCHITETTURA FUNZIONALE
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#0F172A]">
              Moduli principali della piattaforma CondoFAST
            </h2>
            <p className="text-base text-[#475569] leading-relaxed">
              CondoFAST dimostra sul campo la capacità di M Project S.r.l. di ingegnerizzare gestionali verticali complessi con quadrature automatiche al centesimo e app mobile pubblicate sugli store ufficiali.
            </p>
          </div>

          {/* Mobile Cards */}
          <div className="md:hidden space-y-4">
            {CONDOFAST_MODULES.map((item) => (
              <div
                key={item.module}
                className="bg-white border border-slate-200 rounded-xl p-5 space-y-2.5"
              >
                <h3 className="text-base font-bold text-[#16375A]">{item.module}</h3>
                <p className="text-sm text-[#0F172A] leading-relaxed">{item.features}</p>
                <p className="text-xs font-medium text-[#475569] pt-2 border-t border-slate-100">
                  {item.quality}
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
                    className="w-[26%] px-6 py-4 font-mono text-xs font-semibold uppercase tracking-wider text-[#475569]"
                  >
                    Modulo Operativo
                  </th>
                  <th
                    scope="col"
                    className="w-[40%] px-6 py-4 font-mono text-xs font-semibold uppercase tracking-wider text-[#475569]"
                  >
                    Funzionalità Principali
                  </th>
                  <th
                    scope="col"
                    className="w-[34%] px-6 py-4 bg-[#16375A] font-mono text-xs font-semibold uppercase tracking-wider text-white"
                  >
                    Controllo Qualità &amp; Conformità
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {CONDOFAST_MODULES.map((item) => (
                  <tr key={item.module} className="align-top">
                    <th scope="row" className="px-6 py-5 text-sm font-bold text-[#0F172A]">
                      {item.module}
                    </th>
                    <td className="px-6 py-5 text-sm text-[#475569] leading-relaxed">
                      {item.features}
                    </td>
                    <td className="px-6 py-5 text-sm font-medium text-[#0F172A] bg-[#EFF6FF]/40 leading-relaxed">
                      {item.quality}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Guided Pilot Onboarding */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-10 space-y-2.5">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.12em] text-[#0369A1]">
              MIGRAZIONE GUIDATA SENZA RISCHI
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#0F172A]">
              Avvio graduale su un primo condominio pilota
            </h2>
            <p className="text-base text-[#475569] leading-relaxed">
              Nessun passaggio improvviso sull’intero parco stabili: affianchiamo lo studio con tempi dedicati per verificare ogni saldo e tabella millesimale sul primo stabile pilota.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {PILOTA_STEPS.map((item) => (
              <div
                key={item.step}
                className="bg-white border border-slate-200 rounded-xl p-6 space-y-3"
              >
                <span className="inline-flex items-center justify-center w-9 h-9 rounded-lg bg-[#16375A] text-white font-mono text-xs font-bold">
                  {item.step}
                </span>
                <h3 className="text-lg font-bold text-[#0F172A]">{item.title}</h3>
                <p className="text-sm text-[#475569] leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* FAQ */}
        <FaqAccordion
          items={CONDOFAST_FAQS}
          eyebrow="DOMANDE FREQUENTI CONDOFAST"
          title="Chiarimenti tecnici e operativi per gli studi"
        />

        {/* Final CondoFAST CTA */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-[#0B1D33] bg-navy-grid border border-[#24558A] rounded-2xl p-6 sm:p-10 lg:p-12 text-white">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8">
              <div className="space-y-4 max-w-2xl">
                <CondoFastLogo size={38} theme="dark" />
                <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">
                  Scopri CondoFAST dal vivo in una demo di 15 minuti
                </h2>
                <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                  Esplora i piani trasparenti e richiedi la tua sessione dimostrativa sul portale ufficiale, oppure contattaci direttamente per informazioni tecniche o migrazioni assistite.
                </p>
                <div className="inline-flex items-center gap-2 font-mono text-xs text-[#38BDF8]">
                  <ShieldCheck className="w-4 h-4" />
                  <span>Server UE · GDPR Art. 28 · Archivio .ZIP ex art. 1129 c.c.</span>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row lg:flex-col gap-3 shrink-0">
                <a
                  href="https://condofast.it/?demo=1&source=mprojectsrl"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 bg-white hover:bg-slate-100 text-[#16375A] font-semibold px-6 py-3.5 rounded-lg transition-colors"
                >
                  <span>Prenota Demo su condofast.it</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
                <Link
                  to="/contact?servizio=CondoFAST%20%E2%80%94%20Demo%20%2F%20Informazioni"
                  className="inline-flex items-center justify-center gap-2 bg-[#0F2744] hover:bg-[#16375A] border border-[#24558A] text-white font-semibold px-6 py-3.5 rounded-lg transition-colors"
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
