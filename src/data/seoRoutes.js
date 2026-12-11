const ORG_ID = 'https://mprojectsrl.it/#organization';
const WEBSITE_ID = 'https://mprojectsrl.it/#website';
const OG_IMAGE = 'https://mprojectsrl.it/og-image.png';

const BASE_ORGANIZATION = {
  '@type': ['Organization', 'ProfessionalService'],
  '@id': ORG_ID,
  name: 'M Project S.r.l.',
  legalName: 'M PROJECT S.R.L.',
  url: 'https://mprojectsrl.it',
  logo: 'https://mprojectsrl.it/icon-512.png',
  image: OG_IMAGE,
  description:
    'Software house B2B italiana con sede ad Albavilla (Como), specializzata in software gestionali cloud su misura, piattaforme SaaS, automazioni con Intelligenza Artificiale (architettura Livello 0 = Zero AI e Human-in-the-Loop), app mobile iOS/Android e siti AI Discovery (GEO). Società proprietaria dei brand CondoFAST e PeakDock.',
  vatID: 'IT04314510134',
  taxID: '04314510134',
  email: 'info@mprojectsrl.it',
  telephone: '+39 393 304 9952',
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'Via Civati 23',
    postalCode: '22031',
    addressLocality: 'Albavilla',
    addressRegion: 'CO',
    addressCountry: 'IT',
  },
  areaServed: [
    { '@type': 'AdministrativeArea', name: 'Provincia di Como' },
    { '@type': 'AdministrativeArea', name: 'Provincia di Lecco' },
    { '@type': 'AdministrativeArea', name: 'Lombardia' },
    { '@type': 'Country', name: 'Italy' },
    { '@type': 'Place', name: 'European Union' },
  ],
  contactPoint: [
    {
      '@type': 'ContactPoint',
      contactType: 'sales',
      email: 'info@mprojectsrl.it',
      telephone: '+39 393 304 9952',
      url: 'https://mprojectsrl.it/contact',
      availableLanguage: ['it', 'en'],
      areaServed: ['IT', 'EU'],
    },
  ],
};

function buildFaqSchema(id, items) {
  return {
    '@type': 'FAQPage',
    '@id': id,
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.a,
      },
    })),
  };
}

function buildBreadcrumb(id, items) {
  return {
    '@type': 'BreadcrumbList',
    '@id': id,
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: item.url,
    })),
  };
}

export const SEO_ROUTES = [
  {
    path: '/',
    canonical: 'https://mprojectsrl.it/',
    title: 'M Project S.r.l. | Software House B2B: Cloud, AI e App',
    description:
      'Software house B2B a Como operativa in Italia e UE: gestionali cloud su misura, automazioni AI con controllo umano, app mobile e i brand CondoFAST e PeakDock.',
    ogType: 'website',
    jsonLd: {
      '@context': 'https://schema.org',
      '@graph': [
        {
          ...BASE_ORGANIZATION,
          brand: [
            {
              '@type': 'Brand',
              name: 'CondoFAST',
              url: 'https://condofast.it',
              description:
                'Gestionale SaaS cloud e app mobile iOS/Android per amministratori di condominio italiani.',
            },
            {
              '@type': 'Brand',
              name: 'PeakDock',
              url: 'https://www.peakdock.it',
              description:
                'Brand e-commerce di supporti da parete minimalisti in PETG tecnico ad alta densità per snowboard, sci e maschere MTB/Moto, Made in Italy.',
            },
          ],
          hasOfferCatalog: {
            '@type': 'OfferCatalog',
            name: 'Servizi Software B2B e AI M Project S.r.l.',
            itemListElement: [
              {
                '@type': 'Offer',
                itemOffered: {
                  '@type': 'Service',
                  name: 'Software Gestionali Cloud su Misura',
                  url: 'https://mprojectsrl.it/servizi/gestionali-cloud',
                },
              },
              {
                '@type': 'Offer',
                itemOffered: {
                  '@type': 'Service',
                  name: 'Automazioni Aziendali e AI Controllata',
                  url: 'https://mprojectsrl.it/servizi/automazioni-ai',
                },
              },
              {
                '@type': 'Offer',
                itemOffered: {
                  '@type': 'Service',
                  name: 'Sviluppo App Mobile iOS, Android e PWA',
                  url: 'https://mprojectsrl.it/servizi/app-mobile',
                },
              },
              {
                '@type': 'Offer',
                itemOffered: {
                  '@type': 'Service',
                  name: 'Siti Web, E-Commerce e AI Discovery (GEO)',
                  url: 'https://mprojectsrl.it/servizi/ai-discovery-geo',
                },
              },
            ],
          },
        },
        {
          '@type': 'WebSite',
          '@id': WEBSITE_ID,
          url: 'https://mprojectsrl.it',
          name: 'M Project S.r.l.',
          inLanguage: 'it-IT',
          publisher: { '@id': ORG_ID },
        },
        {
          '@type': 'WebPage',
          '@id': 'https://mprojectsrl.it/#webpage',
          url: 'https://mprojectsrl.it/',
          name: 'M Project S.r.l. | Software House B2B: Cloud, AI e App',
          description:
            'Software house B2B a Como operativa in Italia e UE: gestionali cloud su misura, automazioni AI con controllo umano, app mobile e i brand CondoFAST e PeakDock.',
          isPartOf: { '@id': WEBSITE_ID },
          about: { '@id': ORG_ID },
          breadcrumb: { '@id': 'https://mprojectsrl.it/#breadcrumb' },
          inLanguage: 'it-IT',
        },
        buildBreadcrumb('https://mprojectsrl.it/#breadcrumb', [
          { name: 'Home', url: 'https://mprojectsrl.it/' },
        ]),
        buildFaqSchema('https://mprojectsrl.it/#faq', [
          {
            q: 'Che tipo di azienda è M Project S.r.l. e quali software sviluppa?',
            a: "M Project S.r.l. è una software house B2B con sede ad Albavilla (Como), iscritta al REA CO-435726 e attiva in Lombardia, in tutta Italia e nell'Unione Europea. Sviluppa software gestionali cloud su misura, piattaforme SaaS, app mobile iOS e Android, automazioni con Intelligenza Artificiale controllata e siti ottimizzati per AI Discovery, oltre ai brand proprietari CondoFAST e PeakDock.",
          },
          {
            q: "In che modo operate in Lombardia e nel resto d'Italia ed Europa?",
            a: "Affianchiamo imprese e studi professionali in presenza nelle province di Como, Lecco, Monza, Milano e in tutta la Lombardia, e seguiamo progetti in tutta Italia e nell'Unione Europea da remoto con sessioni tecniche dedicate, ambienti di anteprima cloud e canali diretti telefonici, email e WhatsApp.",
          },
          {
            q: 'Cosa distingue M Project S.r.l. da una web agency tradizionale?',
            a: 'Non realizziamo solo interfacce grafiche: progettiamo software gestionali, database multi-tenant protetti da Row Level Security, integrazioni API, flussi contabili e applicazioni mobili con test automatici e architetture di sicurezza verificate ogni giorno anche sui nostri prodotti proprietari CondoFAST e PeakDock.',
          },
          {
            q: "Come gestite i costi e i rischi dell'Intelligenza Artificiale nei software aziendali?",
            a: 'Applichiamo il principio Livello 0 = Zero AI: tutto ciò che è strutturato o matematico viene eseguito da codice deterministico a costo zero di token. L’AI interviene solo dove serve su testi o scansioni non strutturate tramite proxy sostituibile, con conferma umana obbligatoria (Human-in-the-Loop) e soglie di Utilizzo Equo (Fair Use) trasparenti.',
          },
          {
            q: "Come si richiede un'analisi di fattibilità o una proposta progettuale?",
            a: 'È sufficiente prenotare una call conoscitiva di 15-20 minuti tramite il modulo su https://mprojectsrl.it/contact, scrivendo a info@mprojectsrl.it oppure su WhatsApp al +39 393 304 9952. Entro pochi giorni lavorativi forniamo una proposta tecnica modulare suddivisa per fasi e rilasci realistici.',
          },
        ]),
      ],
    },
  },
  {
    path: '/servizi/gestionali-cloud',
    canonical: 'https://mprojectsrl.it/servizi/gestionali-cloud',
    title: 'Software Gestionali Cloud su Misura B2B | M Project S.r.l.',
    description:
      'Progettiamo gestionali cloud verticali, piattaforme SaaS e portali B2B per PMI e studi professionali in Lombardia e Italia. Architetture GDPR senza lock-in.',
    ogType: 'website',
    jsonLd: {
      '@context': 'https://schema.org',
      '@graph': [
        BASE_ORGANIZATION,
        {
          '@type': 'WebPage',
          '@id': 'https://mprojectsrl.it/servizi/gestionali-cloud#webpage',
          url: 'https://mprojectsrl.it/servizi/gestionali-cloud',
          name: 'Software Gestionali Cloud su Misura B2B | M Project S.r.l.',
          description:
            'Progettiamo gestionali cloud verticali, piattaforme SaaS e portali B2B per PMI e studi professionali in Lombardia e Italia. Architetture GDPR senza lock-in.',
          isPartOf: { '@id': WEBSITE_ID },
          breadcrumb: { '@id': 'https://mprojectsrl.it/servizi/gestionali-cloud#breadcrumb' },
          mainEntity: { '@id': 'https://mprojectsrl.it/servizi/gestionali-cloud#service' },
          inLanguage: 'it-IT',
        },
        buildBreadcrumb('https://mprojectsrl.it/servizi/gestionali-cloud#breadcrumb', [
          { name: 'Home', url: 'https://mprojectsrl.it/' },
          { name: 'Gestionali Cloud su Misura', url: 'https://mprojectsrl.it/servizi/gestionali-cloud' },
        ]),
        {
          '@type': 'Service',
          '@id': 'https://mprojectsrl.it/servizi/gestionali-cloud#service',
          serviceType: 'Sviluppo Software Gestionali Cloud su Misura e SaaS B2B',
          name: 'Software Gestionali Cloud su Misura B2B',
          description:
            'Progettazione e sviluppo di gestionali operativi verticali, portali clienti multi-tenant e piattaforme SaaS in cloud europeo GDPR senza vendor lock-in.',
          provider: { '@id': ORG_ID },
          areaServed: ['Como', 'Lecco', 'Lombardia', 'Italia', 'Unione Europea'],
          audience: {
            '@type': 'BusinessAudience',
            audienceType: 'PMI, imprese di manutenzione e servizi, studi professionali',
          },
        },
        buildFaqSchema('https://mprojectsrl.it/servizi/gestionali-cloud#faq', [
          {
            q: 'Quando conviene sviluppare un gestionale cloud su misura invece di acquistare un software pronto?',
            a: "Conviene quando l'azienda spende molte ore ogni settimana a copiare dati tra email, fogli di calcolo e software rigidi, oppure quando i tecnici e i clienti esterni hanno bisogno di flussi dedicati (schede tecniche specifiche, portali committenti o integrazioni su misura) non coperti dai gestionali standard.",
          },
          {
            q: 'Il nuovo gestionale può dialogare con il software di fatturazione o contabilità che già utilizziamo?',
            a: "Sì. Progettiamo integrazioni via API o parser strutturati per alimentare il ciclo di fatturazione esistente creando bozze verificabili dall'ufficio amministrativo, evitando doppi inserimenti e rispettando il controllo umano prima dell'invio al Sistema di Interscambio (SDI).",
          },
          {
            q: 'Quanto tempo serve per mettere in funzione un primo gestionale su misura?',
            a: 'La progettazione iniziale richiede in genere 1-2 settimane e un nucleo operativo utilizzabile dal team pilota viene rilasciato in 4-6 settimane in base alla complessità del perimetro. Operiamo per rilasci graduali e verificabili, evitando migrazioni affrettate senza collaudo.',
          },
          {
            q: 'Chi detiene i dati e cosa succede se in futuro vogliamo cambiare sistema?',
            a: "Tutti i dati inseriti restano al 100% di proprietà dell'azienda cliente. La piattaforma adotta standard aperti (database SQL relazionale e storage europeo S3-compatibile) e prevede strumenti di esportazione completa in CSV, JSON, PDF e archivi ZIP senza penali di uscita o vincoli proprietari.",
          },
        ]),
      ],
    },
  },
  {
    path: '/servizi/automazioni-ai',
    canonical: 'https://mprojectsrl.it/servizi/automazioni-ai',
    title: 'Automazioni Aziendali e AI Controllata | M Project S.r.l.',
    description:
      'Automazioni aziendali con architettura Livello 0 Zero AI: logica deterministica prima, AI per DDT, fatture e email con Human-in-the-Loop e costi prevedibili.',
    ogType: 'website',
    jsonLd: {
      '@context': 'https://schema.org',
      '@graph': [
        BASE_ORGANIZATION,
        {
          '@type': 'WebPage',
          '@id': 'https://mprojectsrl.it/servizi/automazioni-ai#webpage',
          url: 'https://mprojectsrl.it/servizi/automazioni-ai',
          name: 'Automazioni Aziendali e AI Controllata | M Project S.r.l.',
          description:
            'Automazioni aziendali con architettura Livello 0 Zero AI: logica deterministica prima, AI per DDT, fatture e email con Human-in-the-Loop e costi prevedibili.',
          isPartOf: { '@id': WEBSITE_ID },
          breadcrumb: { '@id': 'https://mprojectsrl.it/servizi/automazioni-ai#breadcrumb' },
          mainEntity: { '@id': 'https://mprojectsrl.it/servizi/automazioni-ai#service' },
          inLanguage: 'it-IT',
        },
        buildBreadcrumb('https://mprojectsrl.it/servizi/automazioni-ai#breadcrumb', [
          { name: 'Home', url: 'https://mprojectsrl.it/' },
          { name: 'Automazioni Aziendali e AI', url: 'https://mprojectsrl.it/servizi/automazioni-ai' },
        ]),
        {
          '@type': 'Service',
          '@id': 'https://mprojectsrl.it/servizi/automazioni-ai#service',
          serviceType: 'Automazioni Aziendali Deterministiche e Intelligenza Artificiale B2B',
          name: 'Automazioni Aziendali e AI Controllata (Livello 0 + HITL)',
          description:
            'Automazione flussi email, DDT, fatture, scontrini e schede tecniche con codice deterministico a costo zero di token, proxy AI sostituibile e controllo umano obbligatorio.',
          provider: { '@id': ORG_ID },
          areaServed: ['Como', 'Lecco', 'Lombardia', 'Italia', 'Unione Europea'],
        },
        buildFaqSchema('https://mprojectsrl.it/servizi/automazioni-ai#faq', [
          {
            q: 'Cosa significa l’architettura Livello 0 = Zero AI di M Project S.r.l.?',
            a: "Significa risolvere tutto ciò che segue regole certe o formati strutturati (XML, email da portali, calcoli fiscali, validazioni) con codice software deterministico a zero consumo di token AI. L'Intelligenza Artificiale interviene solo dove i dati sono davvero non strutturati, abbattendo costi ed errori.",
          },
          {
            q: "Come impedite che l'Intelligenza Artificiale commetta errori su fatture, DDT o contabilità?",
            a: "Ogni estrazione AI attraversa un cancello Human-in-the-Loop: il software compila una bozza evidenziando i dati estratti accanto al documento originale, ma la registrazione definitiva e l'eventuale invio contabile avvengono solo dopo la conferma esplicita di un operatore umano.",
          },
          {
            q: "Se i costi dei provider AI aumentano o un servizio esterno va offline, l'azienda si ferma?",
            a: "No. Il gestionale resta pienamente operativo per tutte le funzioni core anche senza AI attiva. Inoltre, grazie al proxy unificato server-side, possiamo sostituire il modello o il fornitore AI dietro le quinte senza modificare l'esperienza degli utenti.",
          },
          {
            q: 'Le automazioni possono essere collegate ai nostri flussi email e gestionali esistenti?',
            a: 'Sì. Possiamo integrare caselle email dedicate, API REST esistenti o import/export strutturati per trasformare allegati e segnalazioni in bozze di lavoro già pronte per il team operativo.',
          },
        ]),
      ],
    },
  },
  {
    path: '/servizi/app-mobile',
    canonical: 'https://mprojectsrl.it/servizi/app-mobile',
    title: 'Sviluppo App Mobile iOS, Android e PWA | M Project S.r.l.',
    description:
      'Sviluppiamo app mobile iOS, Android su Apple App Store e Google Play e PWA offline-first per tecnici sul campo e clienti B2B. Esperienza reale su CondoFAST.',
    ogType: 'website',
    jsonLd: {
      '@context': 'https://schema.org',
      '@graph': [
        BASE_ORGANIZATION,
        {
          '@type': 'WebPage',
          '@id': 'https://mprojectsrl.it/servizi/app-mobile#webpage',
          url: 'https://mprojectsrl.it/servizi/app-mobile',
          name: 'Sviluppo App Mobile iOS, Android e PWA | M Project S.r.l.',
          description:
            'Sviluppiamo app mobile iOS, Android su Apple App Store e Google Play e PWA offline-first per tecnici sul campo e clienti B2B. Esperienza reale su CondoFAST.',
          isPartOf: { '@id': WEBSITE_ID },
          breadcrumb: { '@id': 'https://mprojectsrl.it/servizi/app-mobile#breadcrumb' },
          mainEntity: { '@id': 'https://mprojectsrl.it/servizi/app-mobile#service' },
          inLanguage: 'it-IT',
        },
        buildBreadcrumb('https://mprojectsrl.it/servizi/app-mobile#breadcrumb', [
          { name: 'Home', url: 'https://mprojectsrl.it/' },
          { name: 'App Mobile iOS, Android e PWA', url: 'https://mprojectsrl.it/servizi/app-mobile' },
        ]),
        {
          '@type': 'Service',
          '@id': 'https://mprojectsrl.it/servizi/app-mobile#service',
          serviceType: 'Sviluppo Applicazioni Mobile iOS, Android e PWA Enterprise',
          name: 'Sviluppo App Mobile iOS, Android e PWA',
          description:
            'Progettazione, sviluppo e pubblicazione su Apple App Store e Google Play di app mobile e PWA offline-first integrate con gestionali cloud aziendali.',
          provider: { '@id': ORG_ID },
          areaServed: ['Como', 'Lecco', 'Lombardia', 'Italia', 'Unione Europea'],
        },
        buildFaqSchema('https://mprojectsrl.it/servizi/app-mobile#faq', [
          {
            q: "Per una squadra di tecnici sul campo conviene un'app sugli store o una PWA?",
            a: "Nella maggior parte dei casi aziendali B2B una PWA mobile-first integrata al gestionale garantisce maggiore velocità di rilascio, zero attriti per aggiornamenti urgenti e funzionamento offline completo in cantiere o in box interrati. Quando invece il destinatario è il cliente finale esterno, consigliamo la pubblicazione su Apple App Store e Google Play.",
          },
          {
            q: 'Vi occupate voi della pubblicazione su Apple App Store e Google Play?',
            a: "Sì. Gestiamo la preparazione delle build iOS e Android, i requisiti tecnici, le schede store, la conformità alle policy di sicurezza dei dati e la pubblicazione ufficiale, come dimostrato dall'app CondoFAST live su entrambi gli store.",
          },
          {
            q: "L'app funziona se il tecnico lavora in cantine, garage o zone senza copertura internet?",
            a: 'Sì. Progettiamo un modello offline-first con salvataggio locale delle bozze e delle fotografie compresse sul dispositivo, sincronizzando i dati in cloud non appena torna la connessione.',
          },
          {
            q: "Come garantite che l'app per i tecnici rispetti la normativa italiana sul lavoro?",
            a: "Applichiamo il principio di minimizzazione GDPR e il rispetto dell'Art. 4 dello Statuto dei Lavoratori: l'app non implementa geolocalizzazione continua o sorveglianza a distanza del personale, ma traccia esclusivamente gli stati di avanzamento intervento inseriti dall'operatore.",
          },
        ]),
      ],
    },
  },
  {
    path: '/servizi/ai-discovery-geo',
    canonical: 'https://mprojectsrl.it/servizi/ai-discovery-geo',
    title: 'Siti Web, E-Commerce e AI Discovery GEO | M Project S.r.l.',
    description:
      'Progettiamo siti web, e-commerce e architetture AI Discovery (GEO) per essere citati da ChatGPT, Perplexity e Google: JSON-LD, llms.txt e prerendering statico.',
    ogType: 'website',
    jsonLd: {
      '@context': 'https://schema.org',
      '@graph': [
        BASE_ORGANIZATION,
        {
          '@type': 'WebPage',
          '@id': 'https://mprojectsrl.it/servizi/ai-discovery-geo#webpage',
          url: 'https://mprojectsrl.it/servizi/ai-discovery-geo',
          name: 'Siti Web, E-Commerce e AI Discovery GEO | M Project S.r.l.',
          description:
            'Progettiamo siti web, e-commerce e architetture AI Discovery (GEO) per essere citati da ChatGPT, Perplexity e Google: JSON-LD, llms.txt e prerendering statico.',
          isPartOf: { '@id': WEBSITE_ID },
          breadcrumb: { '@id': 'https://mprojectsrl.it/servizi/ai-discovery-geo#breadcrumb' },
          mainEntity: { '@id': 'https://mprojectsrl.it/servizi/ai-discovery-geo#service' },
          inLanguage: 'it-IT',
        },
        buildBreadcrumb('https://mprojectsrl.it/servizi/ai-discovery-geo#breadcrumb', [
          { name: 'Home', url: 'https://mprojectsrl.it/' },
          { name: 'Siti Web, E-Commerce e AI Discovery (GEO)', url: 'https://mprojectsrl.it/servizi/ai-discovery-geo' },
        ]),
        {
          '@type': 'Service',
          '@id': 'https://mprojectsrl.it/servizi/ai-discovery-geo#service',
          serviceType: 'Sviluppo Siti Web, E-Commerce e Generative Engine Optimization (GEO)',
          name: 'Siti Web, E-Commerce e AI Discovery (GEO)',
          description:
            'Progettazione siti web ed e-commerce sicuri con HTML prerenderizzato, Schema.org JSON-LD, llms.txt e ottimizzazione per ChatGPT Search, ChatGPT Business Hub, Perplexity, Claude e Google.',
          provider: { '@id': ORG_ID },
          areaServed: ['Como', 'Lecco', 'Lombardia', 'Italia', 'Unione Europea'],
        },
        buildFaqSchema('https://mprojectsrl.it/servizi/ai-discovery-geo#faq', [
          {
            q: "Che differenza c'è tra SEO tradizionale e AI Discovery (GEO)?",
            a: "La SEO tradizionale ottimizza il sito per posizionarsi tra i link di Google; la GEO (Generative Engine Optimization) struttura contenuti answer-first, grafi JSON-LD, HTML prerenderizzato e file llms.txt affinché ChatGPT Search, Perplexity e Claude comprendano con certezza cosa fa l'azienda e la citino direttamente nelle risposte.",
          },
          {
            q: "Un'impresa B2B locale tra Como, Lecco e la Lombardia trae davvero beneficio da ChatGPT Search?",
            a: 'Sì. Sempre più imprenditori, studi professionali e responsabili acquisti chiedono direttamente agli assistenti AI quali software house o fornitori specializzati operano nella propria zona o risolvono uno specifico problema operativo. Essere leggibili e verificabili dai crawler AI apre un canale di acquisizione ad alta intenzione.',
          },
          {
            q: 'A cosa servono i file llms.txt e llms-full.txt sul dominio aziendale?',
            a: 'Sono file testuali standard in Markdown pubblicati alla radice del sito che forniscono ai modelli linguistici e agli agenti AI una mappa pulita, aggiornata e priva di rumore grafico su identità societaria, servizi, aree servite, brand e contatti ufficiali.',
          },
          {
            q: 'Potete collegare il sito web o configuratore direttamente al nostro gestionale interno?',
            a: "Sì. Le richieste generate dal sito o da un configuratore preventivi possono confluire automaticamente via webhook o API nell'inbox operativa del gestionale aziendale, tracciando anche la provenienza dai motori di ricerca o assistenti AI.",
          },
        ]),
      ],
    },
  },
  {
    path: '/metodo',
    canonical: 'https://mprojectsrl.it/metodo',
    title: 'Metodo: Zero-Token First, HITL e GDPR | M Project S.r.l.',
    description:
      "Scopri il metodo M Project S.r.l.: analisi operativa, logica deterministica prima dell'AI, Human-in-the-Loop, dati in UE e rilascio a fasi senza lock-in.",
    ogType: 'website',
    jsonLd: {
      '@context': 'https://schema.org',
      '@graph': [
        BASE_ORGANIZATION,
        {
          '@type': 'WebPage',
          '@id': 'https://mprojectsrl.it/metodo#webpage',
          url: 'https://mprojectsrl.it/metodo',
          name: 'Metodo: Zero-Token First, HITL e GDPR | M Project S.r.l.',
          description:
            "Scopri il metodo M Project S.r.l.: analisi operativa, logica deterministica prima dell'AI, Human-in-the-Loop, dati in UE e rilascio a fasi senza lock-in.",
          isPartOf: { '@id': WEBSITE_ID },
          breadcrumb: { '@id': 'https://mprojectsrl.it/metodo#breadcrumb' },
          mainEntity: { '@id': 'https://mprojectsrl.it/metodo#service' },
          inLanguage: 'it-IT',
        },
        buildBreadcrumb('https://mprojectsrl.it/metodo#breadcrumb', [
          { name: 'Home', url: 'https://mprojectsrl.it/' },
          { name: 'Metodo Ingegneristico', url: 'https://mprojectsrl.it/metodo' },
        ]),
        {
          '@type': 'Service',
          '@id': 'https://mprojectsrl.it/metodo#service',
          serviceType: 'Ingegneria del Software, Architettura Cloud Europea e Governance AI',
          name: 'Metodo Ingegneristico M Project S.r.l.',
          description:
            'Metodologia di sviluppo software B2B basata su Livello 0 = Zero AI, controllo umano Human-in-the-Loop, zero vendor lock-in, proxy AI sostituibile e conformità GDPR UE.',
          provider: { '@id': ORG_ID },
          areaServed: ['Como', 'Lecco', 'Lombardia', 'Italia', 'Unione Europea'],
        },
        buildFaqSchema('https://mprojectsrl.it/metodo#faq', [
          {
            q: 'Perché insistete tanto sul separare logica deterministica e Intelligenza Artificiale?',
            a: "Perché l'AI generativa è preziosa su foto, testi liberi e audio, ma è inefficiente e rischiosa per compiti dove esistono regole certe. Usare codice deterministico al Livello 0 azzera gli errori di calcolo, rende istantanee le operazioni e abbatte i consumi ricorrenti di token API.",
          },
          {
            q: 'Cosa succede ai costi operativi se i fornitori esterni di AI alzano i prezzi delle API?',
            a: "L'impatto è minimo e gestibile: grazie al Livello 0 l'azienda consuma pochi token mirati, il proxy server-side permette di cambiare modello senza interruzioni, i moduli core continuano a lavorare anche senza AI e le condizioni Fair Use definiscono tetti e pacchetti extra trasparenti.",
          },
          {
            q: "L'azienda mantiene il controllo dei propri dati e può esportarli se cambia fornitore?",
            a: 'Sì, al 100%. Non applichiamo lock-in sui dati: i database relazionali standard e gli archivi documentali sono strutturati per consentire in ogni momento il download integrale in formati aperti (CSV, JSON, PDF, ZIP).',
          },
          {
            q: 'Quali garanzie di conformità GDPR fornite alle imprese e agli studi professionali?',
            a: "Operiamo con data center situati nell'Unione Europea, isolamento dati multi-tenant a livello di database (RLS), crittografia, backup periodici e sottoscrizione dell'Accordo sul Trattamento dei Dati (DPA ai sensi dell'Art. 28 GDPR).",
          },
        ]),
      ],
    },
  },
  {
    path: '/condofast',
    canonical: 'https://mprojectsrl.it/condofast',
    title: 'CondoFAST: Gestionale Cloud Condominio | M Project S.r.l.',
    description:
      'CondoFAST è il gestionale cloud e app iOS/Android di M Project S.r.l. per amministratori di condominio: art. 1130-bis, F24 4%, RAS, GDPR e archivio .ZIP.',
    ogType: 'website',
    jsonLd: {
      '@context': 'https://schema.org',
      '@graph': [
        BASE_ORGANIZATION,
        {
          '@type': 'WebPage',
          '@id': 'https://mprojectsrl.it/condofast#webpage',
          url: 'https://mprojectsrl.it/condofast',
          name: 'CondoFAST: Gestionale Cloud Condominio | M Project S.r.l.',
          description:
            'CondoFAST è il gestionale cloud e app iOS/Android di M Project S.r.l. per amministratori di condominio: art. 1130-bis, F24 4%, RAS, GDPR e archivio .ZIP.',
          isPartOf: { '@id': WEBSITE_ID },
          breadcrumb: { '@id': 'https://mprojectsrl.it/condofast#breadcrumb' },
          mainEntity: { '@id': 'https://condofast.it/#software' },
          inLanguage: 'it-IT',
        },
        buildBreadcrumb('https://mprojectsrl.it/condofast#breadcrumb', [
          { name: 'Home', url: 'https://mprojectsrl.it/' },
          { name: 'CondoFAST', url: 'https://mprojectsrl.it/condofast' },
        ]),
        {
          '@type': 'SoftwareApplication',
          '@id': 'https://condofast.it/#software',
          name: 'CondoFAST',
          applicationCategory: 'BusinessApplication',
          operatingSystem: 'Web, iOS, Android',
          url: 'https://condofast.it',
          downloadUrl: 'https://apps.apple.com/it/app/id6834401160',
          installUrl: 'https://play.google.com/store/apps/details?id=it.mprojectsrl.condofast',
          description:
            'Gestionale SaaS cloud e app mobile iOS/Android sviluppato da M Project S.r.l. per amministratori di condominio in Italia: rendiconto art. 1130-bis c.c., lavori straordinari art. 1135 c.c., F24 ritenute 4%, Bonus Casa, RAS, Fascicolo GDPR e archivio .ZIP.',
          featureList: [
            'Rendiconto condominiale art. 1130-bis c.c.',
            'Lavori straordinari e fondo speciale art. 1135 c.c.',
            'Gestione F24 e ritenute 4%',
            'Riconciliazione bancaria e bonifici parlanti',
            'Registro Anagrafe Sicurezza (RAS)',
            'Generatore Fascicolo GDPR dello stabile',
            'Archivio passaggi di consegne .ZIP ex art. 1129 c.c.',
            'App Mobile ufficiale su Apple App Store e Google Play',
          ],
          author: { '@id': ORG_ID },
          publisher: { '@id': ORG_ID },
          sameAs: [
            'https://condofast.it',
            'https://apps.apple.com/it/app/id6834401160',
            'https://play.google.com/store/apps/details?id=it.mprojectsrl.condofast',
          ],
        },
        buildFaqSchema('https://mprojectsrl.it/condofast#faq', [
          {
            q: 'Occorre installare un programma sul computer o avere un server in studio per usare CondoFAST?',
            a: "No. CondoFAST è 100% in cloud e accessibile da browser su Windows, Mac e tablet con backup automatici in Unione Europea, affiancato dall'app mobile ufficiale su Apple App Store e Google Play.",
          },
          {
            q: 'Come avviene il passaggio dati da un precedente software di gestione condominiale?',
            a: "Supportiamo l'importazione guidata di anagrafiche, unità immobiliari, tabelle millesimali e saldi iniziali da file Excel, CSV e PDF. Avviamo il percorso insieme su un primo condominio pilota con tempi dedicati per verificare ogni quadratura prima di estendere gli altri stabili.",
          },
          {
            q: "L'app mobile CondoFAST per i condòmini è realmente disponibile sugli store ufficiali?",
            a: "Sì. L'app ufficiale di CondoFAST sviluppata da M Project S.r.l. è pubblicata e scaricabile su Apple App Store (ID 6834401160) e su Google Play Store (package it.mprojectsrl.condofast).",
          },
          {
            q: "Come interviene l'Intelligenza Artificiale nella contabilità di CondoFAST?",
            a: "L'AI accelera l'estrazione dei dati da fatture, F24, estratti conto e certificati di sicurezza, ma i calcoli fiscali e le quadrature restano deterministici e nessuna scrittura contabile viene salvata senza la revisione e conferma dell'amministratore.",
          },
          {
            q: 'Come sono tutelati i dati personali dei condòmini rispetto al GDPR?',
            a: "I dati risiedono in infrastruttura cloud europea con isolamento multi-tenant, crittografia, controllo accessi per ruolo e nomina di M Project S.r.l. a Responsabile del Trattamento tramite Accordo DPA ai sensi dell'Art. 28 GDPR.",
          },
        ]),
      ],
    },
  },
  {
    path: '/contact',
    canonical: 'https://mprojectsrl.it/contact',
    title: 'Contatti e Richiesta Analisi Software | M Project S.r.l.',
    description:
      'Contatta M Project S.r.l. ad Albavilla (Como) per gestionali cloud, AI, app mobile o demo CondoFAST: info@mprojectsrl.it, WhatsApp e telefono +39 393 304 9952.',
    ogType: 'website',
    jsonLd: {
      '@context': 'https://schema.org',
      '@graph': [
        BASE_ORGANIZATION,
        {
          '@type': 'ContactPage',
          '@id': 'https://mprojectsrl.it/contact#webpage',
          url: 'https://mprojectsrl.it/contact',
          name: 'Contatti e Richiesta Analisi Software | M Project S.r.l.',
          description:
            'Contatta M Project S.r.l. ad Albavilla (Como) per gestionali cloud, AI, app mobile o demo CondoFAST: info@mprojectsrl.it, WhatsApp e telefono +39 393 304 9952.',
          isPartOf: { '@id': WEBSITE_ID },
          about: { '@id': ORG_ID },
          breadcrumb: { '@id': 'https://mprojectsrl.it/contact#breadcrumb' },
          inLanguage: 'it-IT',
        },
        buildBreadcrumb('https://mprojectsrl.it/contact#breadcrumb', [
          { name: 'Home', url: 'https://mprojectsrl.it/' },
          { name: 'Contatti', url: 'https://mprojectsrl.it/contact' },
        ]),
        buildFaqSchema('https://mprojectsrl.it/contact#faq', [
          {
            q: 'La prima call conoscitiva ha un costo o un vincolo?',
            a: 'No. Il primo confronto tecnico-operativo di 15-20 minuti è gratuito e serve a verificare la fattibilità del progetto prima di redigere una proposta modulare.',
          },
          {
            q: 'Operate anche con aziende fuori dalle province di Como e Lecco?',
            a: "Sì. Oltre agli incontri in presenza in provincia di Como, Lecco, Milano e in Lombardia, seguiamo regolarmente clienti in tutta Italia e nell'Unione Europea da remoto con ambienti demo cloud dedicati.",
          },
          {
            q: 'Qual è il canale più veloce per fissare una demo o chiedere informazioni?',
            a: 'I canali più immediati sono WhatsApp o telefonata al +39 393 304 9952 oppure una mail a info@mprojectsrl.it indicando fascia oraria preferita e settore aziendale.',
          },
        ]),
      ],
    },
  },
  {
    path: '/privacy-policy',
    canonical: 'https://mprojectsrl.it/privacy-policy',
    title: 'Privacy Policy e Informativa GDPR | M Project S.r.l.',
    description:
      'Informativa sul trattamento dei dati personali ai sensi del GDPR (UE 2016/679) per il sito mprojectsrl.it e per i servizi software erogati da M Project S.r.l.',
    ogType: 'website',
    jsonLd: {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'WebPage',
          '@id': 'https://mprojectsrl.it/privacy-policy#webpage',
          url: 'https://mprojectsrl.it/privacy-policy',
          name: 'Privacy Policy e Informativa GDPR | M Project S.r.l.',
          description:
            'Informativa sul trattamento dei dati personali ai sensi del GDPR (UE 2016/679) per il sito mprojectsrl.it e per i servizi software erogati da M Project S.r.l.',
          isPartOf: { '@id': WEBSITE_ID },
          breadcrumb: { '@id': 'https://mprojectsrl.it/privacy-policy#breadcrumb' },
          inLanguage: 'it-IT',
        },
        buildBreadcrumb('https://mprojectsrl.it/privacy-policy#breadcrumb', [
          { name: 'Home', url: 'https://mprojectsrl.it/' },
          { name: 'Privacy Policy', url: 'https://mprojectsrl.it/privacy-policy' },
        ]),
      ],
    },
  },
  {
    path: '/termini-e-condizioni',
    canonical: 'https://mprojectsrl.it/termini-e-condizioni',
    title: "Termini e Condizioni d'Uso del Sito | M Project S.r.l.",
    description:
      "Termini e Condizioni d'Uso del sito mprojectsrl.it, tutela della proprietà intellettuale e disciplina dei servizi digitali di M Project S.r.l. (Foro di Como).",
    ogType: 'website',
    jsonLd: {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'WebPage',
          '@id': 'https://mprojectsrl.it/termini-e-condizioni#webpage',
          url: 'https://mprojectsrl.it/termini-e-condizioni',
          name: "Termini e Condizioni d'Uso del Sito | M Project S.r.l.",
          description:
            "Termini e Condizioni d'Uso del sito mprojectsrl.it, tutela della proprietà intellettuale e disciplina dei servizi digitali di M Project S.r.l. (Foro di Como).",
          isPartOf: { '@id': WEBSITE_ID },
          breadcrumb: { '@id': 'https://mprojectsrl.it/termini-e-condizioni#breadcrumb' },
          inLanguage: 'it-IT',
        },
        buildBreadcrumb('https://mprojectsrl.it/termini-e-condizioni#breadcrumb', [
          { name: 'Home', url: 'https://mprojectsrl.it/' },
          { name: 'Termini e Condizioni', url: 'https://mprojectsrl.it/termini-e-condizioni' },
        ]),
      ],
    },
  },
];

export const SEO_ROUTES_BY_PATH = Object.fromEntries(
  SEO_ROUTES.map((route) => [route.path, route])
);

export function getRouteMeta(pathname) {
  const normalized = pathname === '/' ? '/' : pathname.replace(/\/+$/, '');
  return SEO_ROUTES_BY_PATH[normalized] || SEO_ROUTES_BY_PATH['/'];
}
