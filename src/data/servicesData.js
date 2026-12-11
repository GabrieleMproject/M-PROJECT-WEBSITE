export const SERVICES_LIST = [
  {
    slug: 'gestionali-cloud',
    path: '/servizi/gestionali-cloud',
    code: '01',
    iconName: 'Layers',
    navTitle: 'Gestionali Cloud & SaaS',
    navSubtitle: 'Piattaforme verticali, portali clienti e API',
    eyebrow: 'SERVIZIO 01 · GESTIONALI CLOUD SU MISURA',
    title: 'Software gestionali cloud su misura',
    titleHighlight: 'e piattaforme SaaS B2B',
    lead: "M Project S.r.l. progetta e sviluppa software gestionali cloud su misura, piattaforme SaaS verticali e portali operativi B2B per PMI, imprese di servizi e studi professionali in Lombardia, in Italia e nell'Unione Europea. Ogni gestionale nasce dai flussi reali dell'azienda cliente, gira in cloud europeo senza installazioni locali sui PC, separa i permessi tra ufficio, operatori sul campo e clienti esterni e garantisce la piena esportabilità dei dati senza lock-in.",
    shortDescription:
      'Gestionali operativi verticali, piattaforme SaaS multi-tenant e portali clienti o fornitori dedicati per sostituire fogli di calcolo disallineati e processi manuali.',
    bullets: [
      'Database PostgreSQL multi-tenant con Row Level Security (RLS) per ruoli separati',
      'Portali clienti/committenti dedicati e integrazioni API per bozze fatturazione',
      'Storage europeo S3-compatibile a zero egress ed export dati completo',
    ],
    metricsBar: [
      { code: 'CLOUD', label: 'Infrastruttura', value: 'UE · GDPR Art. 28' },
      { code: 'SECURITY', label: 'Isolamento', value: 'PostgreSQL RLS' },
      { code: 'PORTABILITY', label: 'Proprietà Dati', value: 'Export CSV/JSON/ZIP' },
    ],
    contextTitle: 'Quando conviene un gestionale cloud verticale su misura',
    contextBody:
      "I pacchetti ERP generici impongono spesso di adattare il lavoro dell'azienda a schermate rigide, generando decine di file Excel paralleli e telefonate di coordinamento. Un gestionale cloud sviluppato su misura elimina i doppi inserimenti, riduce gli errori operativi di reparto e offre ai clienti o ai committenti dell'impresa un portale dedicato aggiornato in tempo reale.",
    deliverablesTable: [
      {
        area: 'Architettura Dati & Ruoli',
        deliverable:
          'Database PostgreSQL multi-tenant con Row Level Security (RLS) e profili separati (Direzione, Ufficio, Tecnici, Portale Clienti)',
        benefit: 'Nessun operatore vede dati o listini fuori dal proprio ruolo',
      },
      {
        area: 'Commesse, Agenda & Pratiche',
        deliverable:
          'Calendario operativo 7/7, multi-appuntamento su singola pratica, stati lavorazione tracciati, alert ritardi e indisponibilità',
        benefit: 'Zero pratiche dimenticate e coordinamento immediato tra sede e campo',
      },
      {
        area: 'Portale Clienti & Committenti',
        deliverable:
          'Area web riservata per singolo cliente o singolo stabile con storico interventi, fotografie e documenti scaricabili',
        benefit: 'Riduzione drastica delle richieste telefoniche di aggiornamento stato',
      },
      {
        area: 'Ciclo Economico & Fatturazione',
        deliverable:
          'Preventivi aggiuntivi con approvazione digitale, consuntivo ore interne separate dal prezzo cliente, API per bozze fatture elettroniche',
        benefit: 'Tutela del margine di commessa e zero invii SDI accidentali',
      },
      {
        area: 'Storage Allegati Anti-Costi',
        deliverable:
          'Object storage europeo S3-compatibile separato dal database, con compressione media automatica e link firmati a scadenza',
        benefit: 'Foto, video e PDF illimitati senza rallentare il gestionale né saturare lo spazio',
      },
      {
        area: 'Export & Exit Strategy',
        deliverable:
          'Esportazione integrale in ogni momento in CSV, JSON, PDF e pacchetti .ZIP ordinati per fascicolo',
        benefit: 'Zero Vendor Lock-In: i dati restano sempre nella piena disponibilità del cliente',
      },
    ],
    useCases: [
      {
        sector: 'IMPRESE DI MANUTENZIONE & IMPIANTISTICA',
        title: 'Gestione interventi, squadre e committenti',
        description:
          'Contratti periodici e chiamate urgenti, schede tecniche di sopralluogo da smartphone senza prezzi visibili al tecnico, import automatico delle richieste da email strutturate e portale dedicato ai committenti.',
      },
      {
        sector: 'STUDI PROFESSIONALI & IMMOBILIARE',
        title: 'Fascicoli multi-stabile e contabilità analitica',
        description:
          'Gestione documentale per singolo fascicolo o immobile, scadenzari normativi e fiscali automatici, quadrature al centesimo e distribuzione selettiva dei documenti ai clienti finali.',
      },
      {
        sector: 'PMI COMMERCIALI & DI SERVIZI',
        title: 'Listini, preventivazione e controllo margini',
        description:
          'Preventivi modulari collegati alle richieste dal sito web, monitoraggio dei tempi effettivi rispetto allo stimato e cruscotti di marginalità per commessa.',
      },
    ],
    architectureNotes: {
      l0: 'Calcoli di commessa, quadrature contabili, ruoli RLS, scadenzari e importazione di tracciati strutturati girano in codice deterministico puro.',
      l1: 'L’AI interviene solo su allegati non strutturati (scansioni DDT, scontrini, note vocali da campo) con maschera di verifica umana obbligatoria.',
      l2: 'Applicazione cloud multi-tenant ospitata in UE, storage allegati separato a zero egress e interfaccia responsive usabile da ufficio e smartphone.',
    },
    phases: [
      {
        step: '01',
        duration: '1-2 settimane',
        title: 'Mappatura Processi & Specifica',
        description:
          'Analisi dei flussi reali, raccolta di anagrafiche/listini/moduli aziendali esistenti e validazione del perimetro scritto prima di scrivere codice.',
      },
      {
        step: '02',
        duration: '4-6 settimane',
        title: 'Nucleo Operativo & Pilota',
        description:
          'Rilascio in cloud europeo delle funzioni essenziali (anagrafiche, pratiche, calendario, ruoli e storage) per avviare il test con un gruppo pilota.',
      },
      {
        step: '03',
        duration: '2-4 settimane',
        title: 'Integrazioni API & Portali',
        description:
          'Collegamento con piattaforme di fatturazione elettronica (generazione esclusiva di bozze verificate), portali committenti e automazioni documentali.',
      },
      {
        step: '04',
        duration: 'Continuativo',
        title: 'Esercizio UE & Evoluzione',
        description:
          'Monitoraggio, backup automatici cifrati in Unione Europea e rilascio incrementale di nuovi moduli senza vincoli forzati.',
      },
    ],
    faqs: [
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
    ],
    ctaContext: {
      title: 'Vuoi valutare un gestionale cloud calibrato sui flussi della tua azienda?',
      description:
        'Partiamo da una call tecnica gratuita di 15-20 minuti per mappare il processo prioritario e consegnarti una proposta modulare per fasi.',
      whatsappMessage:
        'Ciao M Project S.r.l., vorrei informazioni su un software gestionale cloud su misura per la mia azienda.',
      contactService: 'Software Gestionale Cloud su Misura',
    },
  },
  {
    slug: 'automazioni-ai',
    path: '/servizi/automazioni-ai',
    code: '02',
    iconName: 'Cpu',
    navTitle: 'Automazioni & AI Controllata',
    navSubtitle: 'Architettura Livello 0 = Zero AI e Human-in-the-Loop',
    eyebrow: 'SERVIZIO 02 · AUTOMAZIONI & AI CONTROLLATA',
    title: 'Automazioni aziendali e Intelligenza Artificiale',
    titleHighlight: 'a costi controllati',
    lead: 'M Project S.r.l. progetta automazioni aziendali basate sul principio ingegneristico "Livello 0 = Zero AI", risolvendo ogni flusso strutturato in codice deterministico a costo zero di token e impiegando l’Intelligenza Artificiale esclusivamente su documenti non strutturati, fotografie e note vocali. Ogni elaborazione AI opera dietro un proxy server-side centralizzato e attraversa punti di conferma umana obbligatoria (Human-in-the-Loop), garantendo accuratezza contabile, costi prevedibili e continuità operativa anche a moduli AI disattivati.',
    shortDescription:
      'Logica deterministica a costo zero di token su email strutturate e XML; AI mirata solo su scansioni, DDT, scontrini e vocali con verifica umana obbligatoria.',
    bullets: [
      'Livello 0 deterministico: parsing XML, email da portali e validazioni IBAN a 0 € token',
      'Human-in-the-Loop (HITL): bozze affiancate al documento originale prima del salvataggio',
      'Proxy server-side sostituibile, soglie Fair Use chiare e zero lock-in provider',
    ],
    metricsBar: [
      { code: 'LAYER 0', label: 'Flussi Strutturati', value: '0 € Consumo Token' },
      { code: 'SAFETY', label: 'Verifica Critica', value: 'Human-in-the-Loop' },
      { code: 'RESILIENCE', label: 'Continuità', value: 'Core Attivo Anche AI-Off' },
    ],
    contextTitle: 'Perché "Livello 0 = Zero AI" prima dell’Intelligenza Artificiale',
    contextBody:
      "Usare un modello linguistico per estrarre campi da una fattura XML, validare un IBAN o leggere un'email generata automaticamente da un portale committente comporta costi inutili e rischio di errori probabilistici. Separando il Livello 0 deterministico (precisione 100%, risposta istantanea, zero costi API) dal Livello 1 AI mirato su input sporchi, proteggiamo i margini aziendali anche in caso di futuri rincari dei token.",
    deliverablesTable: [
      {
        area: 'Gestione Richieste da Email',
        deliverable: 'Livello 0: filtro mittente strutturato e creazione automatica pratica con dati committente',
        benefit: 'Livello 1 AI + HITL: riassunto descrizione libera e suggerimento priorità da testo non standard',
      },
      {
        area: 'Fatture, DDT & Scontrini',
        deliverable: 'Livello 0: validazione XML/SDI, controllo Partita IVA, coerenza importi e ritenute',
        benefit: 'Livello 1 AI + HITL: lettura OCR di scansioni/foto e precompilazione bozza prima della conferma umana',
      },
      {
        area: 'Rapportini & Schede da Campo',
        deliverable: 'Livello 0: validazione campi obbligatori della scheda tecnica e salvataggio offline',
        benefit: 'Livello 1 AI + HITL: trasformazione di un vocale tecnico nella scheda tecnica compilata da revisionare',
      },
      {
        area: 'Stima Tempi, Costi & Margini',
        deliverable: 'Livello 0: calcolo automatico costo orario vs consuntivo da storico e listini interni',
        benefit: 'Livello 1 AI + HITL: suggerimento ore/materiali su commesse simili con verifica del responsabile',
      },
      {
        area: 'Controllo Qualità & Alert',
        deliverable: 'Livello 0: segnalazione automatica di pratiche ferme o contratti oltre soglia budget',
        benefit: 'Livello 1 AI + HITL: sintesi periodica delle anomalie operative per la direzione',
      },
    ],
    useCases: [
      {
        sector: 'CONTROLLO UMANO (HITL)',
        title: 'Nessun invio o contabilizzazione automatica cieca',
        description:
          "Il sistema prepara la bozza evidenziando i campi letti accanto al documento originale e attende la conferma in 1 clic dell'operatore prima di consolidare registrazioni contabili o trasmettere documenti esterni.",
      },
      {
        sector: 'PROXY UNICO SERVER-SIDE',
        title: 'Zero Vendor Lock-In sui modelli AI',
        description:
          "Tutte le chiamate transitano da un unico gateway backend: l'azienda cliente può migrare verso modelli alternativi o ospitati in Unione Europea senza riscrivere il gestionale.",
      },
      {
        sector: 'FAIR USE & SOSTENIBILITÀ',
        title: 'Costi trasparenti e operatività garantita',
        description:
          'Franchigie chiare di Utilizzo Equo (Fair Use) proporzionate ai volumi reali, senza false promesse di consumi AI senza limiti a prezzo fisso. Tutte le funzioni core restano attive al 100% anche con AI spenta.',
      },
    ],
    architectureNotes: {
      l0: 'Parsing XML/P7M, estrazione da email automatiche, controlli IBAN MOD-97 e calcoli fiscali/margini con precisione matematica garantita.',
      l1: 'Taglio dell’input al minimo indispensabile, caching dei risultati, routing sul modello più efficiente e revisione umana obbligatoria.',
      l2: 'Log di audit per ogni documento elaborato, permessi per ruolo in cloud europeo e nessuna esposizione di chiavi API lato browser.',
    },
    phases: [
      {
        step: '01',
        duration: 'Settimana 1',
        title: 'Audit Documentale Reale',
        description:
          'Analisi di 15-20 campioni reali (email, PDF, DDT, scontrini) per separare subito ciò che si risolve al Livello 0 deterministico da ciò che richiede AI.',
      },
      {
        step: '02',
        duration: 'Settimane 2-3',
        title: 'Parser, Proxy & Maschere HITL',
        description:
          'Sviluppo delle regole deterministiche, configurazione del proxy server-side unificato e delle schermate di revisione rapida fianco a fianco.',
      },
      {
        step: '03',
        duration: 'Settimana 4',
        title: 'Collaudo Comparativo su Casi Reali',
        description:
          'Verifica di accuratezza e tempi risparmiati insieme agli operatori aziendali prima dell’attivazione operativa.',
      },
      {
        step: '04',
        duration: 'Continuativo',
        title: 'Monitoraggio Soglie & Ottimizzazione',
        description:
          'Controllo consumi Fair Use, aggiornamento parser su nuovi formati documentali ed evoluzione modelli dietro proxy.',
      },
    ],
    faqs: [
      {
        q: 'Cosa significa l’architettura "Livello 0 = Zero AI" di M Project S.r.l.?',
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
    ],
    ctaContext: {
      title: 'Vuoi eliminare il data entry ripetitivo senza rischi contabili?',
      description:
        'Analizziamo insieme i tuoi documenti reali e ti mostriamo quali passaggi automatizzare a costo zero di token e dove applicare l’AI controllata.',
      whatsappMessage:
        'Ciao M Project S.r.l., vorrei una valutazione per automatizzare flussi documentali e processi con AI controllata.',
      contactService: 'Automazioni & Intelligenza Artificiale (Livello 0 + HITL)',
    },
  },
  {
    slug: 'app-mobile',
    path: '/servizi/app-mobile',
    code: '03',
    iconName: 'Smartphone',
    navTitle: 'App Mobile iOS, Android & PWA',
    navSubtitle: 'App pubblicate sugli store e PWA offline per tecnici',
    eyebrow: 'SERVIZIO 03 · APP MOBILE & PWA SUL CAMPO',
    title: 'Sviluppo app mobile iOS, Android e PWA',
    titleHighlight: 'per squadre sul campo e clienti',
    lead: "M Project S.r.l. progetta, sviluppa e pubblica applicazioni mobile iOS e Android su Apple App Store e Google Play, oltre a Progressive Web App (PWA) mobile-first con supporto offline per personale operativo sul campo e clienti finali. Gestiamo l'intero ciclo tecnico fino all'approvazione sugli store ufficiali, garantendo sincronizzazione sicura con il gestionale cloud, compressione automatica delle immagini in cantiere e pieno rispetto della normativa italiana sulla privacy dei lavoratori.",
    shortDescription:
      'Applicazioni pubblicate su Apple App Store e Google Play e Progressive Web App offline-first progettate per squadre tecniche sul campo e clienti finali.',
    bullets: [
      'Pubblicazione end-to-end su Apple App Store e Google Play (comprovata su CondoFAST)',
      'Modalità offline-first (IndexedDB) per cantieri, locali tecnici e garage senza rete',
      'Conformità Art. 4 Statuto dei Lavoratori: zero tracciamento GPS continuo',
    ],
    metricsBar: [
      { code: 'STORES', label: 'Distribuzione', value: 'App Store & Google Play' },
      { code: 'FIELD UX', label: 'Resilienza Rete', value: 'Bozze Offline-First' },
      { code: 'COMPLIANCE', label: 'Privacy Lavoro', value: 'Art. 4 L. 300/1970' },
    ],
    contextTitle: 'App ufficiale sugli store vs PWA aziendale: scegliere lo strumento giusto',
    contextBody:
      "Non ogni esigenza mobile richiede lo stesso canale di distribuzione. Per i clienti finali, reti ampie o condòmini l'app nativa/ibrida su Apple App Store e Google Play garantisce massima riconoscibilità e notifiche push; per squadre di tecnici e manutentori interni una PWA mobile-first collegata al gestionale azzera i tempi di revisione store e sincronizza le bozze anche offline.",
    deliverablesTable: [
      {
        area: 'Destinatari Ideali',
        deliverable: 'App iOS/Android Store: clienti finali, utenti esterni, condòmini e reti commerciali',
        benefit: 'PWA Mobile-First: tecnici sul campo, manutentori interni, cantieri e forza lavoro',
      },
      {
        area: 'Distribuzione & Aggiornamenti',
        deliverable: 'App Store & Google Play con identità aziendale verificata e gestione completa submission',
        benefit: 'PWA: installazione immediata su Home da browser e aggiornamenti istantanei per tutto il team',
      },
      {
        area: 'Funzionamento Offline',
        deliverable: 'Archiviazione locale cifrata e sincronizzazione automatica al ritorno della copertura',
        benefit: 'Bozze offline locali (IndexedDB) per compilare schede e salvare foto anche in interrati',
      },
      {
        area: 'Media & Compressione Campo',
        deliverable: 'Foto prima/dopo intervento con compressione client-side automatica (~200 KB)',
        benefit: 'Upload rapidi anche su rete mobile debole e storage cloud sempre leggero',
      },
      {
        area: 'Permessi & Statuto Lavoratori',
        deliverable: 'Segregazione ruoli: il tecnico vede agenda e schede senza accedere a listini o fatture',
        benefit: 'Zero geolocalizzazione continua: pieno rispetto Art. 4 L. 300/1970 e GDPR',
      },
    ],
    useCases: [
      {
        sector: 'PROVA IN PRODUZIONE · IOS & ANDROID',
        title: 'App Mobile Ufficiale CondoFAST',
        description:
          'Progettata, sviluppata e pubblicata da M Project S.r.l. su Apple App Store (ID 6834401160) e Google Play (it.mprojectsrl.condofast) per consultazione documenti, segnalazione guasti con foto e comunicazioni multi-tenant.',
      },
      {
        sector: 'TECNICI & CANTIERI',
        title: 'Schede tecniche di sopralluogo e rapportini',
        description:
          'Compilazione guidata su smartphone in zona pollice, allegati fotografici automatici, raccolta firma cliente o approvazione digitale e sincronizzazione immediata con la sede.',
      },
      {
        sector: 'CLIENTI B2B & COMMITTENTI',
        title: 'Notifiche operative e apertura ticket',
        description:
          'Canale strutturato per segnalare richieste con foto, seguire lo stato di avanzamento interventi e scaricare verbali o certificazioni senza telefonate ripetitive.',
      },
    ],
    architectureNotes: {
      l0: 'Validazione campi obbligatori, compressione immagini lato client, coda offline IndexedDB e sincronizzazione idempotente senza consumo token.',
      l1: 'Opzionale trascrizione assistita di note vocali tecniche in scheda strutturata, sempre revisionata dall’operatore prima dell’invio.',
      l2: 'Autenticazione sicura per ruolo su backend cloud europeo, policy RLS a livello database e build conformi alle linee guida Apple e Google.',
    },
    phases: [
      {
        step: '01',
        duration: '1-2 settimane',
        title: 'Architettura UX Mobile & Offline',
        description:
          'Prototipo delle schermate su smartphone reali, definizione dei ruoli e progettazione della sincronizzazione offline.',
      },
      {
        step: '02',
        duration: '3-6 settimane',
        title: 'Sviluppo App & Backend API',
        description:
          'Realizzazione dell’applicazione mobile o PWA, storage media compresso e integrazione diretta con il gestionale aziendale.',
      },
      {
        step: '03',
        duration: '1-2 settimane',
        title: 'Test sul Campo & Store Submission',
        description:
          'Collaudo su dispositivi iOS e Android reali, schede conformità privacy e pubblicazione su Apple App Store e Google Play.',
      },
      {
        step: '04',
        duration: 'Continuativo',
        title: 'Allineamento OS & Manutenzione',
        description:
          'Aggiornamenti programmati alle nuove versioni iOS/Android e nuove funzionalità condivise col team operativo.',
      },
    ],
    faqs: [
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
    ],
    ctaContext: {
      title: 'Devi equipaggiare la tua squadra sul campo o lanciare un’app per i clienti?',
      description:
        'Valutiamo insieme se partire con una PWA offline-first o con una pubblicazione completa su Apple App Store e Google Play.',
      whatsappMessage:
        'Ciao M Project S.r.l., vorrei informazioni sullo sviluppo di un’app mobile iOS/Android o PWA aziendale.',
      contactService: 'Sviluppo App Mobile iOS, Android & PWA',
    },
  },
  {
    slug: 'ai-discovery-geo',
    path: '/servizi/ai-discovery-geo',
    code: '04',
    iconName: 'Globe',
    navTitle: 'Siti Web, E-Commerce & GEO',
    navSubtitle: 'SEO tecnica, prerendering statico e ChatGPT Discovery',
    eyebrow: 'SERVIZIO 04 · SITI WEB, E-COMMERCE & AI DISCOVERY (GEO)',
    title: 'Siti web, e-commerce ad alte prestazioni',
    titleHighlight: 'e AI Discovery (GEO)',
    lead: "M Project S.r.l. sviluppa siti web aziendali, configuratori di preventivi ed e-commerce B2C/B2B progettati nativamente per la SEO tecnica su Google e per la Generative Engine Optimization (GEO) su ChatGPT Search, ChatGPT Business Hub, Perplexity e Claude. Ogni piattaforma abbina HTML prerenderizzato leggibile dai crawler AI senza esecuzione JavaScript, grafi JSON-LD completi, file llms.txt e llms-full.txt ad alta densità fattuale e integrazione diretta con i sistemi gestionali interni.",
    shortDescription:
      'Piattaforme web, configuratori preventivi ed e-commerce veloci, conformi GDPR e progettati nativamente per essere citati su Google, ChatGPT, Perplexity e Claude.',
    bullets: [
      'Prerendering statico HTML HTTP 200 per ogni rotta (zero pagine vuote per crawler AI)',
      'Grafi JSON-LD (@graph), llms.txt, llms-full.txt e verifica ChatGPT Business Hub',
      'Checkout, coupon e configuratori validati lato server con CSP rigorosa',
    ],
    metricsBar: [
      { code: 'GEO / AI', label: 'Crawler Readiness', value: 'OAI · Perplexity · Claude' },
      { code: 'SCHEMA', label: 'Dati Strutturati', value: 'JSON-LD @graph + llms.txt' },
      { code: 'SECURITY', label: 'Zero-Trust Web', value: 'Server-Side & CSP' },
    ],
    contextTitle: 'Perché oggi un sito web classico è invisibile agli assistenti AI',
    contextBody:
      "Molti siti realizzati con animazioni pesanti o Single Page Application puramente client-side restituiscono una pagina vuota ai bot di ricerca AI che non eseguono JavaScript o hanno budget di scansione ridotto. Quando un potenziale cliente chiede a ChatGPT, Perplexity o Claude un fornitore affidabile nel proprio territorio, gli assistenti citano le aziende che espongono fatti verificabili, dati societari certi, servizi strutturati e schemi semantici coerenti.",
    deliverablesTable: [
      {
        area: 'Prerendering Statico Multi-Rotta',
        deliverable:
          'Ogni pagina esportata come HTML completo HTTP 200 con meta tag, canonical e contenuti semantici già nel sorgente',
        benefit: 'Lettura istantanea al 100% da OAI-SearchBot, ChatGPT-User, PerplexityBot, ClaudeBot e Googlebot',
      },
      {
        area: 'Grafo Semantico JSON-LD (@graph)',
        deliverable:
          'Dati strutturati validati per pagina: Organization, ProfessionalService, Service, Product, BreadcrumbList, FAQPage',
        benefit: "Disambiguazione sicura dell'azienda, della P.IVA, della sede e del catalogo servizi/prodotti",
      },
      {
        area: 'File llms.txt & llms-full.txt',
        deliverable:
          'Indice canonico e documento Markdown integrale di servizi, processi, policy e recapiti ufficiali',
        benefit: 'Contesto sintetico e citabile al 100% senza allucinazioni o informazioni obsolete',
      },
      {
        area: 'Configuratori & E-Commerce Sicuri',
        deliverable:
          'Calcolo prezzi, sconti e webhook pagamenti verificati esclusivamente lato server (zero manipolazioni client)',
        benefit: 'Sicurezza transazionale e invio automatico delle richieste qualificate nel gestionale aziendale',
      },
      {
        area: 'ChatGPT Business Hub & Tracking',
        deliverable:
          'Verifica dominio per profili business AI, feed prodotti strutturati e attribuzione sorgente nei lead',
        benefit: 'Misurazione reale di visite e richieste generate da assistenti AI e motori di ricerca',
      },
      {
        area: 'Sicurezza Web & Conformità GDPR',
        deliverable:
          'Content Security Policy (CSP) rigorosa, cookie policy pulita e minimizzazione dei dati raccolti',
        benefit: 'Conformità normativa UE e protezione da vulnerabilità lato client',
      },
    ],
    useCases: [
      {
        sector: 'PROVA IN PRODUZIONE · D2C & 3D',
        title: 'E-Commerce Proprietario PeakDock',
        description:
          'Store direct-to-consumer multilingua (peakdock.it) con configuratore 3D interattivo, calcolo prezzi e coupon blindati lato server, webhook di pagamento verificati crittograficamente e conformità GPSR UE.',
      },
      {
        sector: 'ACQUISIZIONE B2B & CONFIGURATORI',
        title: 'Siti istituzionali collegati al gestionale',
        description:
          "Configuratori guidati di richiesta preventivo che trasformano il traffico organico e da ChatGPT in schede lead già strutturate dentro l'inbox operativa dell'impresa.",
      },
      {
        sector: 'POSIZIONAMENTO LOCALE & NAZIONALE',
        title: 'Pagine verticali ad intento specifico',
        description:
          'Architettura informativa a pagine dedicate per singolo servizio e settore con copy answer-first, tabelle comparative e FAQ mirate alle query reali degli imprenditori.',
      },
    ],
    architectureNotes: {
      l0: 'HTML statico prerenderizzato, sitemap XML, grafi JSON-LD e validazione server-side di moduli e prezzi a zero latenza AI.',
      l1: 'Esposizione strutturata di llms.txt, llms-full.txt e feed catalogo pensati per gli agenti di ricerca AI e ChatGPT Business Hub.',
      l2: 'Distribuzione edge globale con Core Web Vitals ottimizzati, header HSTS/CSP hardened e tracciamento attribuzione privacy-first.',
    },
    phases: [
      {
        step: '01',
        duration: '1 settimana',
        title: 'Audit Posizionamento & Copy GEO',
        description:
          'Definizione delle rotte strategiche, delle query conversazionali target su Google/ChatGPT e dei dati verificabili da esporre.',
      },
      {
        step: '02',
        duration: '2-4 settimane',
        title: 'Design, Sviluppo & Integrazioni',
        description:
          'Realizzazione interfaccia mobile-first, configuratori preventivi o e-commerce con validazione server-side e sicurezza CSP.',
      },
      {
        step: '03',
        duration: '1 settimana',
        title: 'Prerendering, JSON-LD & Verifica Bot',
        description:
          'Generazione HTML statico per tutte le rotte, llms.txt, sitemap, validazione Schema.org e verifica di leggibilità crawler AI.',
      },
      {
        step: '04',
        duration: 'Continuativo',
        title: 'Monitoraggio Attribuzione & Evoluzione',
        description:
          'Analisi delle richieste provenienti da ricerca organica e assistenti AI con aggiornamento progressivo dei contenuti.',
      },
    ],
    faqs: [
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
    ],
    ctaContext: {
      title: 'Vuoi rendere il sito della tua azienda visibile su Google e dentro ChatGPT?',
      description:
        'Valutiamo insieme architettura tecnica, dati strutturati, velocità e collegamento diretto con i tuoi flussi commerciali.',
      whatsappMessage:
        'Ciao M Project S.r.l., vorrei informazioni su siti web ad alte prestazioni, e-commerce o ottimizzazione AI Discovery (GEO).',
      contactService: 'Sito Web, E-Commerce & AI Discovery (GEO)',
    },
  },
];

export const SERVICES_BY_SLUG = Object.fromEntries(
  SERVICES_LIST.map((service) => [service.slug, service])
);
