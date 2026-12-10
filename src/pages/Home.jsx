import React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ArrowUpRight,
  Cpu,
  Globe,
  Layers,
  Mail,
  Phone,
  Smartphone,
  ShieldCheck,
} from 'lucide-react';
import CondoFastLogo from '../components/CondoFastLogo';
import WhatsAppIcon from '../components/WhatsAppIcon';
import peakdockLogo from '../assets/peakdock-logo.svg';
import { CONTACT_INFO, buildWhatsAppUrl } from '../lib/contactConfig';

const SERVICES = [
  {
    icon: Layers,
    title: 'Software Gestionali Cloud su Misura',
    description:
      'Progettiamo gestionali operativi verticali, portali clienti e piattaforme SaaS per PMI, imprese di manutenzione/servizi e studi professionali, integrati con fatturazione elettronica e flussi aziendali.',
  },
  {
    icon: Cpu,
    title: 'Automazioni & Intelligenza Artificiale',
    description:
      'Automatizziamo lettura email, fatture, DDT, scontrini e documenti tecnici con estrazione dati AI e controllo umano (Human-in-the-Loop) per azzerare il data entry ripetitivo.',
  },
  {
    icon: Smartphone,
    title: 'App Mobile iOS, Android & PWA',
    description:
      'Realizziamo applicazioni mobile pubblicate su Apple App Store e Google Play e Web App mobile-first pensate per squadre tecniche sul campo e clienti finali.',
  },
  {
    icon: Globe,
    title: 'Siti Web, E-Commerce & AI Discovery',
    description:
      'Costruiamo siti veloci, conformi GDPR e strutturati fin dal codice per essere trovati facilmente sia su Google sia nei nuovi motori di ricerca AI come ChatGPT.',
  },
];

const FAQS = [
  {
    q: 'Che tipo di progetti realizza M Project S.r.l.?',
    a: 'Sviluppiamo software gestionali cloud su misura, piattaforme SaaS, app mobile iOS/Android, siti web ad alte prestazioni e automazioni aziendali basate su Intelligenza Artificiale, oltre ai nostri brand proprietari CondoFAST e PeakDock.',
  },
  {
    q: 'Dove operate e lavorate anche da remoto?',
    a: 'La nostra sede legale è ad Albavilla (Como). Affianchiamo aziende e studi in presenza tra Como, Lecco e Lombardia, e operiamo da remoto in tutta Italia e nell’Unione Europea.',
  },
  {
    q: 'Come funziona la richiesta di un preventivo per un software su misura?',
    a: 'Partiamo da una breve call conoscitiva gratuita di 15–20 minuti per capire i flussi operativi della tua azienda. Entro pochi giorni consegniamo una proposta chiara a fasi, con tempi certi, costi trasparenti e infrastruttura cloud conforme GDPR UE.',
  },
  {
    q: 'Qual è il modo più veloce per contattarvi?',
    a: 'Puoi scriverci direttamente su WhatsApp o chiamare il +39 393 304 9952, inviare una mail a info@mprojectsrl.it oppure compilare il modulo nella pagina Contatti.',
  },
];

export default function Home() {
  return (
    <main className="flex-grow pt-28 md:pt-36 pb-20 px-6">
      {/* Hero Section */}
      <section className="max-w-5xl mx-auto text-center space-y-7">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-50 border border-blue-200 text-blue-700 font-semibold text-xs sm:text-sm">
          <ShieldCheck className="w-4 h-4 shrink-0" />
          <span>Software House Italiana · Como &amp; Italia · Infrastruttura GDPR UE</span>
        </div>

        <h1 className="text-4xl sm:text-5xl md:text-7xl font-extrabold tracking-tight text-gray-900 leading-[1.08]">
          Sviluppiamo software e AI <br className="hidden md:block" />
          <span className="text-blue-600">che fanno lavorare meglio.</span>
        </h1>

        <p className="text-lg sm:text-xl md:text-2xl text-gray-600 font-light max-w-3xl mx-auto leading-relaxed">
          M Project S.r.l. progetta gestionali cloud su misura, piattaforme SaaS, app mobile e automazioni AI per PMI e professionisti — ed è la società dietro i brand <strong>CondoFAST</strong> e <strong>PeakDock</strong>.
        </p>

        <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-3.5">
          <Link
            to="/contact"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold text-base px-7 py-4 rounded-full shadow-lg hover:shadow-xl transition-all hover:-translate-y-0.5"
          >
            <span>Richiedi una Consulenza</span>
            <ArrowRight className="w-5 h-5" />
          </Link>
          <a
            href={buildWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#16A34A] hover:bg-[#15803D] text-white font-semibold text-base px-7 py-4 rounded-full shadow-md hover:shadow-lg transition-all hover:-translate-y-0.5"
          >
            <WhatsAppIcon className="w-5 h-5" />
            <span>Scrivici su WhatsApp</span>
          </a>
        </div>
      </section>

      {/* Services Section */}
      <section id="servizi" className="max-w-6xl mx-auto mt-24 md:mt-32 scroll-mt-28">
        <div className="text-center max-w-2xl mx-auto mb-12 space-y-3">
          <p className="text-xs font-bold uppercase tracking-widest text-blue-600">Soluzioni B2B</p>
          <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 tracking-tight">
            Ingegneria software su misura per la tua azienda
          </h2>
          <p className="text-gray-600 text-base md:text-lg">
            Dalla prima analisi operativa fino al rilascio in cloud, con un unico interlocutore tecnico e zero burocrazia.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
          {SERVICES.map((service) => {
            const Icon = service.icon;
            return (
              <div
                key={service.title}
                className="bg-white/80 backdrop-blur-md border border-gray-200/80 shadow-md hover:shadow-xl rounded-3xl p-8 transition-all duration-300 hover:-translate-y-1"
              >
                <div className="w-12 h-12 rounded-2xl bg-blue-50 border border-blue-100 text-blue-600 flex items-center justify-center mb-5">
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{service.title}</h3>
                <p className="text-gray-600 leading-relaxed">{service.description}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Proprietary Brands Section */}
      <section id="progetti" className="max-w-6xl mx-auto mt-24 md:mt-32 scroll-mt-28">
        <div className="text-center max-w-2xl mx-auto mb-12 space-y-3">
          <p className="text-xs font-bold uppercase tracking-widest text-blue-600">I Nostri Brand</p>
          <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 tracking-tight">
            Prodotti proprietari sviluppati in casa
          </h2>
          <p className="text-gray-600 text-base md:text-lg">
            Oltre ai progetti su misura per le imprese, creiamo e gestiamo piattaforme e brand digitali proprietari.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {/* CondoFAST Card */}
          <div className="group h-full bg-white/85 backdrop-blur-md border border-gray-200/80 shadow-lg hover:shadow-2xl rounded-3xl p-9 md:p-11 transition-all duration-300 hover:-translate-y-1.5 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-4 mb-6">
                <CondoFastLogo size={42} theme="light" />
                <span className="text-xs font-semibold uppercase tracking-wider px-3 py-1 rounded-full bg-blue-50 text-blue-700 border border-blue-200 shrink-0">
                  SaaS B2B · Live
                </span>
              </div>
              <p className="text-base md:text-lg text-gray-600 leading-relaxed">
                Il gestionale cloud di nuova generazione con App Mobile iOS e Android per gli studi di amministrazione condominiale italiani: contabilità art. 1130-bis, F24 con ritenute 4%, riconciliazione bancaria, Registro Sicurezza RAS e Fascicolo GDPR.
              </p>
            </div>
            <div className="mt-9 pt-6 border-t border-gray-100 flex flex-wrap items-center gap-4">
              <Link
                to="/condofast"
                className="inline-flex items-center gap-1.5 text-blue-600 hover:text-blue-700 font-semibold transition-colors"
              >
                <span>Scheda prodotto</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <a
                href="https://condofast.it"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-gray-700 hover:text-gray-900 font-medium transition-colors"
              >
                <span>Visita condofast.it</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* PeakDock Card */}
          <div className="group h-full bg-white/85 backdrop-blur-md border border-gray-200/80 shadow-lg hover:shadow-2xl rounded-3xl p-9 md:p-11 transition-all duration-300 hover:-translate-y-1.5 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-4 mb-6">
                <img
                  src={peakdockLogo}
                  alt="PeakDock Logo"
                  className="h-9 md:h-10 w-auto"
                />
                <span className="text-xs font-semibold uppercase tracking-wider px-3 py-1 rounded-full bg-slate-100 text-slate-700 border border-slate-200 shrink-0">
                  E-Commerce &amp; 3D
                </span>
              </div>
              <p className="text-base md:text-lg text-gray-600 leading-relaxed">
                Il brand direct-to-consumer di M Project S.r.l. dedicato a supporti da parete minimalisti ingegnerizzati in Italia in PETG ad alta densità per Snowboard, Sci e maschere MTB/Moto, con configuratore 3D interattivo e fissaggio Fischer DuoPower o 3M VHB.
              </p>
            </div>
            <div className="mt-9 pt-6 border-t border-gray-100 flex flex-wrap items-center gap-4">
              <a
                href="https://www.peakdock.it"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-slate-900 hover:text-blue-600 font-semibold transition-colors"
              >
                <span>Visita peakdock.it</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="max-w-4xl mx-auto mt-24 md:mt-32 scroll-mt-28">
        <div className="text-center mb-10 space-y-2">
          <p className="text-xs font-bold uppercase tracking-widest text-blue-600">Domande Frequenti</p>
          <h2 className="text-3xl font-extrabold text-gray-900 tracking-tight">
            Come lavoriamo con aziende e studi
          </h2>
        </div>

        <div className="space-y-4">
          {FAQS.map((item) => (
            <details
              key={item.q}
              className="group bg-white/80 backdrop-blur-md border border-gray-200/80 rounded-2xl p-6 shadow-sm open:shadow-md transition-all"
            >
              <summary className="font-bold text-gray-900 text-base md:text-lg cursor-pointer list-none flex items-center justify-between gap-4">
                <span>{item.q}</span>
                <span className="text-blue-600 text-xl font-normal group-open:rotate-45 transition-transform shrink-0">+</span>
              </summary>
              <p className="mt-3 text-gray-600 leading-relaxed">{item.a}</p>
            </details>
          ))}
        </div>
      </section>

      {/* Direct Contact CTA Banner */}
      <section className="max-w-5xl mx-auto mt-24">
        <div className="bg-gradient-to-br from-slate-900 via-blue-950 to-slate-900 rounded-[2rem] p-8 sm:p-12 md:p-14 text-white shadow-2xl">
          <div className="grid md:grid-cols-5 gap-8 items-center">
            <div className="md:col-span-3 space-y-4">
              <p className="text-xs font-bold uppercase tracking-widest text-blue-300">Contatto Rapido</p>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold tracking-tight">
                Hai un progetto software o vuoi digitalizzare la tua azienda?
              </h2>
              <p className="text-blue-100/90 text-base md:text-lg leading-relaxed">
                Parla direttamente con il nostro team tecnico. Rispondiamo velocemente via WhatsApp, telefono, email o modulo dedicato.
              </p>
            </div>
            <div className="md:col-span-2 flex flex-col gap-3">
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 bg-[#16A34A] hover:bg-[#15803D] text-white font-semibold px-6 py-3.5 rounded-xl transition-colors shadow-lg"
              >
                <WhatsAppIcon className="w-5 h-5" />
                <span>Scrivici su WhatsApp</span>
              </a>
              <a
                href={CONTACT_INFO.phoneHref}
                className="inline-flex items-center justify-center gap-2.5 bg-white/10 hover:bg-white/20 border border-white/20 text-white font-semibold px-6 py-3.5 rounded-xl transition-colors"
              >
                <Phone className="w-4 h-4" />
                <span>{CONTACT_INFO.phoneDisplay}</span>
              </a>
              <a
                href={`mailto:${CONTACT_INFO.email}`}
                className="inline-flex items-center justify-center gap-2.5 bg-white/10 hover:bg-white/20 border border-white/20 text-white font-medium px-6 py-3.5 rounded-xl transition-colors"
              >
                <Mail className="w-4 h-4" />
                <span>{CONTACT_INFO.email}</span>
              </a>
              <Link
                to="/contact"
                className="inline-flex items-center justify-center gap-2 bg-white text-slate-900 hover:bg-blue-50 font-semibold px-6 py-3.5 rounded-xl transition-colors"
              >
                <span>Compila il modulo richiesta</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
