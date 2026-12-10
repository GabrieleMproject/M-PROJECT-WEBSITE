import React from 'react';
import { Building2, CloudLightning, ShieldCheck, Cpu, ArrowRight, Smartphone, FileCheck2 } from 'lucide-react';
import CondoFastLogo from '../components/CondoFastLogo';
import WhatsAppIcon from '../components/WhatsAppIcon';
import { buildWhatsAppUrl } from '../lib/contactConfig';

export default function CondoFast() {
  const features = [
    {
      icon: <Building2 className="h-8 w-8 text-blue-600" />,
      title: 'Contabilità al Centesimo & Rendiconti',
      description: 'Rendiconto a norma art. 1130-bis c.c., gestione lavori straordinari e fondo speciale art. 1135 c.c., F24 con ritenute 4% e riconciliazione bonifici parlanti.',
    },
    {
      icon: <CloudLightning className="h-8 w-8 text-blue-600" />,
      title: 'Accessibilità Cloud 100%',
      description: 'Nessuna installazione sul PC dello studio: lavora da Windows, Mac o tablet con aggiornamenti automatici inclusi e backup continui.',
    },
    {
      icon: <Cpu className="h-8 w-8 text-blue-600" />,
      title: 'Intelligenza Artificiale Integrata',
      description: 'Lettura automatica di fatture, F24, estratti conto e certificati di sicurezza con verifica umana prima della registrazione contabile.',
    },
    {
      icon: <Smartphone className="h-8 w-8 text-blue-600" />,
      title: 'App Mobile Ufficiale iOS & Android',
      description: 'Disponibile su Apple App Store e Google Play per i condòmini: documenti dello stabile, segnalazione guasti con foto e comunicazioni dirette.',
    },
    {
      icon: <FileCheck2 className="h-8 w-8 text-blue-600" />,
      title: 'Sicurezza RAS, GDPR & Archivio .ZIP',
      description: 'Registro Anagrafe Sicurezza con semaforo scadenze, generatore Fascicolo GDPR condominiale e pacchetto passaggi di consegne .ZIP ex art. 1129 c.c.',
    },
    {
      icon: <ShieldCheck className="h-8 w-8 text-blue-600" />,
      title: 'Sicurezza & Conformità GDPR UE',
      description: 'Infrastruttura cloud europea con isolamento multi-tenant, crittografia end-to-end, backup automatici e Accordo di Nomina DPA art. 28 GDPR.',
    },
  ];

  return (
    <main className="flex-grow pt-32 pb-16 px-6">
      {/* Hero Section */}
      <div className="max-w-5xl mx-auto text-center space-y-8 mb-24">
        <div className="flex justify-center mb-2">
          <div className="p-4 bg-white/80 backdrop-blur-md rounded-3xl shadow-lg border border-gray-100 inline-flex items-center">
            <CondoFastLogo size={52} theme="light" />
          </div>
        </div>
        <div className="inline-block px-4 py-1.5 rounded-full bg-blue-100 text-blue-700 font-semibold text-sm mb-4">
          Il gestionale cloud per studi di amministrazione condominiale
        </div>
        <h1 className="text-4xl md:text-7xl font-extrabold tracking-tight text-gray-900 leading-tight">
          Amministra in modo intelligente. <br className="hidden md:block" />
          <span className="text-blue-600">Scopri CondoFAST.</span>
        </h1>
        <p className="text-xl md:text-2xl text-gray-600 font-light max-w-3xl mx-auto leading-relaxed">
          La piattaforma cloud e app mobile sviluppata da M Project S.r.l. per automatizzare contabilità, adempimenti fiscali e gestione quotidiana degli stabili in Italia.
        </p>
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href="https://condofast.it/?demo=1&source=mprojectsrl"
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto flex justify-center items-center space-x-2 bg-blue-600 text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-blue-700 hover:shadow-xl transition-all duration-300 hover:-translate-y-0.5"
          >
            <span>Prenota Demo di 15 Minuti</span>
            <ArrowRight className="h-5 w-5" />
          </a>
          <a
            href={buildWhatsAppUrl('Ciao, vorrei informazioni o prenotare una demo di CondoFAST per il mio studio.')}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto flex justify-center items-center space-x-2 bg-[#16A34A] text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-[#15803D] hover:shadow-lg transition-all duration-300 hover:-translate-y-0.5"
          >
            <WhatsAppIcon className="h-5 w-5" />
            <span>Scrivici su WhatsApp</span>
          </a>
        </div>
      </div>

      {/* Features Grid */}
      <div id="features" className="max-w-6xl mx-auto grid md:grid-cols-2 lg:grid-cols-3 gap-7 mb-24 scroll-mt-28">
        {features.map((feature) => (
          <div key={feature.title} className="group bg-white/80 backdrop-blur-md border border-gray-100 shadow-lg rounded-3xl p-8 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
            <div className="h-14 w-14 bg-gradient-to-br from-blue-50 to-blue-100 border border-blue-200 rounded-2xl flex items-center justify-center mb-5 shadow-sm">
              {feature.icon}
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-3">{feature.title}</h3>
            <p className="text-gray-600 leading-relaxed">{feature.description}</p>
          </div>
        ))}
      </div>

      {/* FAQ Section */}
      <div className="max-w-4xl mx-auto mb-24">
        <h2 className="text-3xl font-bold text-center text-gray-900 mb-10">Domande Frequenti</h2>
        <div className="space-y-5">
          <div className="bg-white/80 backdrop-blur-md border border-gray-100 shadow-sm rounded-2xl p-6 md:p-8">
            <h4 className="text-lg font-bold text-gray-900 mb-2">Serve installare qualche software sul PC?</h4>
            <p className="text-gray-600">No. CondoFAST è 100% in cloud e accessibile da browser su Windows, Mac o tablet, affiancato dall’App Mobile ufficiale su Apple App Store e Google Play.</p>
          </div>
          <div className="bg-white/80 backdrop-blur-md border border-gray-100 shadow-sm rounded-2xl p-6 md:p-8">
            <h4 className="text-lg font-bold text-gray-900 mb-2">Posso importare i dati dal mio vecchio gestionale?</h4>
            <p className="text-gray-600">Sì, supportiamo l’importazione guidata di anagrafiche, tabelle millesimali e saldi iniziali da file Excel/CSV/PDF, con affiancamento dedicato sul primo condominio pilota.</p>
          </div>
          <div className="bg-white/80 backdrop-blur-md border border-gray-100 shadow-sm rounded-2xl p-6 md:p-8">
            <h4 className="text-lg font-bold text-gray-900 mb-2">I dati dei condòmini sono protetti e conformi al GDPR?</h4>
            <p className="text-gray-600">Sì. Tutti i database risiedono in data center europei con backup automatici, crittografia e nomina formale a Responsabile del Trattamento (DPA art. 28 GDPR).</p>
          </div>
        </div>
      </div>

      {/* Blocco Prezzi (Rimando a CondoFast.it) */}
      <div id="pricing" className="max-w-4xl mx-auto mb-24 scroll-mt-28">
        <div className="bg-white border border-gray-200 rounded-[2rem] p-10 md:p-12 text-center shadow-lg relative overflow-hidden">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4 relative z-10">Piani trasparenti per ogni studio</h2>
          <p className="text-lg md:text-xl text-gray-600 mb-8 max-w-2xl mx-auto relative z-10">
            Dallo studio individuale fino alle realtà multi-collaboratore, con servizi cloud e app condòmini integrati senza vincoli nascosti.
          </p>
          <a
            href="https://condofast.it/pricing.html"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center bg-blue-600 text-white hover:bg-blue-700 font-bold text-lg px-8 py-4 rounded-xl transition-all shadow-md hover:shadow-xl relative z-10"
          >
            Consulta i Prezzi su condofast.it <ArrowRight className="ml-2 w-5 h-5" />
          </a>
        </div>
      </div>

      {/* Vision Section */}
      <div className="max-w-4xl mx-auto text-center bg-gradient-to-br from-blue-900 to-indigo-900 rounded-[3rem] p-10 md:p-16 text-white shadow-2xl relative overflow-hidden">
        <div className="relative z-10">
          <div className="flex justify-center mb-6">
            <CondoFastLogo size={44} theme="dark" />
          </div>
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Pronto a vederlo dal vivo?</h2>
          <p className="text-lg md:text-xl font-light text-blue-100 leading-relaxed mb-8">
            In 15 minuti ti mostriamo il gestionale su un condominio demo reale: contabilità, F24, Registro Sicurezza RAS e App Mobile.
          </p>
          <a
            href="https://condofast.it/?demo=1&source=mprojectsrl"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center bg-white text-blue-900 hover:bg-blue-50 font-bold text-lg px-8 py-4 rounded-full transition-all shadow-lg"
          >
            Vai su condofast.it <ArrowRight className="ml-2 w-5 h-5" />
          </a>
        </div>
      </div>
    </main>
  );
}
