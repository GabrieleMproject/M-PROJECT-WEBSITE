import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ChevronRight, Lock, Scale, ShieldCheck } from 'lucide-react';
import ArchitectureBlueprint from '../components/ArchitectureBlueprint';
import ComparisonTable from '../components/ComparisonTable';
import ProcessTimeline from '../components/ProcessTimeline';
import FaqAccordion from '../components/FaqAccordion';
import ContactCtaBand from '../components/ContactCtaBand';
import { METODO_FAQS, METODO_PILLARS } from '../data/engineeringData';

export default function Metodo() {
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
                Metodo Ingegneristico
              </li>
            </ol>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-5">
              <div className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.12em] text-[#0369A1]">
                <span className="w-2 h-2 rounded-full bg-[#0284C7]" aria-hidden="true" />
                <span>INGEGNERIA &amp; GOVERNANCE AI · M PROJECT S.R.L.</span>
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#0F172A] leading-[1.1] text-balance">
                Il metodo ingegneristico M Project S.r.l.:{' '}
                <span className="text-[#16375A]">software solidi, costi certi e controllo umano.</span>
              </h1>

              <p className="text-base sm:text-lg text-[#475569] leading-relaxed max-w-2xl">
                Il metodo di sviluppo di M Project S.r.l. si fonda su cinque garanzie architetturali e contrattuali pensate per proteggere i margini operativi delle imprese clienti nel medio e lungo periodo: logica deterministica prima dell’AI (“Livello 0 = Zero AI”), verifica umana obbligatoria (Human-in-the-Loop), Zero Vendor Lock-In, sicurezza multi-tenant in Unione Europea e soglie Fair Use trasparenti.
              </p>

              <div className="pt-2 flex flex-wrap gap-3">
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 bg-[#16375A] hover:bg-[#1E4976] text-white font-semibold text-sm sm:text-base px-6 py-3.5 rounded-lg transition-colors"
                >
                  <span>Parla con il Team Tecnico</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  to="/servizi/gestionali-cloud"
                  className="inline-flex items-center gap-2 bg-white hover:bg-slate-50 border border-slate-300 text-[#16375A] font-semibold text-sm sm:text-base px-6 py-3.5 rounded-lg transition-colors"
                >
                  <span>Esplora i Servizi B2B</span>
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5">
              <ArchitectureBlueprint defaultLayer="L0" />
            </div>
          </div>
        </div>
      </section>

      <div className="py-16 lg:py-24 space-y-20 lg:space-y-24">
        {/* 5 Pillars */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-10 space-y-2.5">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.12em] text-[#0369A1]">
              I 5 PILASTRI ARCHITETTURALI
            </p>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[#0F172A]">
              Codice deterministico dove basta la matematica, AI solo dove genera valore
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {METODO_PILLARS.map((pillar) => (
              <article
                key={pillar.code}
                className="bg-white border border-slate-200 rounded-xl p-6 space-y-3"
              >
                <span className="inline-flex items-center justify-center w-9 h-9 rounded-lg bg-[#16375A] text-white font-mono text-xs font-bold">
                  {pillar.code}
                </span>
                <h3 className="text-lg font-bold text-[#0F172A] leading-snug">{pillar.title}</h3>
                <p className="text-sm text-[#475569] leading-relaxed">{pillar.description}</p>
              </article>
            ))}
          </div>
        </section>

        {/* Governance & Fair Use Box */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-[#0B1D33] text-white border border-[#24558A] rounded-2xl p-6 sm:p-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-5 space-y-3">
                <p className="font-mono text-xs font-semibold uppercase tracking-[0.12em] text-[#38BDF8]">
                  TRASPARENZA ECONOMICA &amp; COMPLIANCE
                </p>
                <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">
                  Clausole chiare e tutela reciproca prima della firma
                </h2>
                <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                  M Project S.r.l. non propone listini opachi né promesse irrealistiche come migrazioni istantanee non verificate o servizi AI illimitati a costo fisso per sempre.
                </p>
              </div>
              <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="bg-[#0F2744] border border-[#24558A] rounded-xl p-5 space-y-2">
                  <Scale className="w-5 h-5 text-[#38BDF8]" />
                  <h3 className="text-sm font-bold">Fair Use AI</h3>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    Franchigie chiare sui volumi AI, pacchetti extra modulari e funzioni core sempre operative anche con AI spenta.
                  </p>
                </div>
                <div className="bg-[#0F2744] border border-[#24558A] rounded-xl p-5 space-y-2">
                  <Lock className="w-5 h-5 text-[#38BDF8]" />
                  <h3 className="text-sm font-bold">Zero Lock-In</h3>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    Database SQL standard, proxy AI sostituibile e download integrale dei dati aziendali in CSV, JSON, PDF e .ZIP.
                  </p>
                </div>
                <div className="bg-[#0F2744] border border-[#24558A] rounded-xl p-5 space-y-2">
                  <ShieldCheck className="w-5 h-5 text-[#38BDF8]" />
                  <h3 className="text-sm font-bold">GDPR &amp; DPA Art. 28</h3>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    Server nell’Unione Europea, isolamento multi-tenant RLS, backup cifrati e Nomina a Responsabile del Trattamento.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <ComparisonTable />

        <ProcessTimeline />

        <FaqAccordion
          items={METODO_FAQS}
          eyebrow="DOMANDE SUL METODO"
          title="Domande tecniche su Zero-Token, sicurezza e proprietà dei dati"
        />

        <ContactCtaBand
          title="Vuoi applicare questo metodo ingegneristico al tuo prossimo software?"
          description="Raccontaci il flusso operativo che vuoi modernizzare: ti restituiamo una valutazione concreta su architettura, tempi e fasi."
          whatsappMessage="Ciao M Project S.r.l., ho visto il vostro metodo ingegneristico e vorrei prenotare una call conoscitiva."
        />
      </div>
    </main>
  );
}
