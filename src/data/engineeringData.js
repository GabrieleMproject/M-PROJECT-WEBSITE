export const ARCHITECTURE_LAYERS = [
  {
    id: 'L0',
    code: 'LAYER 0',
    shortLabel: 'Zero-Token',
    tag: 'LAYER 0 · CORE DETERMINISTICO',
    title: 'Logica aziendale a 0 € di token AI',
    description:
      'Fatture XML/P7M, parser di email automatiche strutturate, calcoli fiscali/contabili, validazione IBAN MOD-97 e controlli di coerenza girano in codice deterministico puro.',
    metrics: ['0 € token su flussi certi', 'Operativo al 100% anche AI-off'],
  },
  {
    id: 'L1',
    code: 'LAYER 1',
    shortLabel: 'AI + HITL',
    tag: 'LAYER 1 · PROXY AI & VERIFICA UMANA',
    title: 'Proxy unico server-side & Human-in-the-Loop',
    description:
      'Un solo gateway backend anti lock-in elabora solo documenti non strutturati (scansioni, foto DDT/scontrini, vocali) e prepara bozze da confermare manualmente prima di salvare.',
    metrics: ['Zero Vendor Lock-In LLM', 'Conferma umana pre-commit'],
  },
  {
    id: 'L2',
    code: 'LAYER 2',
    shortLabel: 'Cloud UE',
    tag: 'LAYER 2 · CLOUD UE, RLS & MOBILE',
    title: 'Multi-tenant GDPR & App sul campo',
    description:
      'Database PostgreSQL in Unione Europea con isolamento Row Level Security (RLS), storage S3 europeo a zero egress, DPA Art. 28 GDPR, PWA offline e App iOS/Android.',
    metrics: ['Hosting UE · DPA Art. 28', 'App Store & Google Play'],
  },
];

export const COMPARISON_ROWS = [
  {
    criterion: 'Logica di base & costi API',
    standard: 'AI usata anche per compiti semplici, con costi variabili e imprevedibili nel tempo.',
    mproject: 'Livello 0 = Zero AI: parsing, calcoli e validazioni deterministiche a costo zero di token.',
  },
  {
    criterion: 'Affidabilità contabile & fiscale',
    standard: 'Output probabilistici salvati o inviati automaticamente senza cancelli di sicurezza.',
    mproject: 'Human-in-the-Loop (HITL) obbligatorio su bozze contabili, fatture e comunicazioni esterne.',
  },
  {
    criterion: 'Proprietà dati & Exit Strategy',
    standard: 'Dati bloccati in formati proprietari e dipendenza rigida da un singolo fornitore.',
    mproject: 'Zero Vendor Lock-In: database SQL standard, proxy AI sostituibile ed export integrale CSV/JSON/ZIP.',
  },
  {
    criterion: 'Archiviazione foto, PDF e allegati',
    standard: 'Spazi disco condivisi ristretti o costi di banda cloud fuori controllo al crescere dei file.',
    mproject: 'Database relazionale separato da Object Storage europeo S3-compatibile a zero egress fee.',
  },
  {
    criterion: 'Sicurezza multi-tenant & GDPR',
    standard: 'Configurazioni opache o server extra-UE senza isolamento granulare per ruolo.',
    mproject: 'Row Level Security (RLS) a livello database, data center in Unione Europea e DPA Art. 28 GDPR.',
  },
];

export const PROCESS_STEPS = [
  {
    step: '01',
    duration: '1-2 settimane',
    title: 'Analisi Operativa & Specifica',
    description:
      'Mappatura dei flussi reali con i referenti operativi, analisi campioni documentali, definizione ruoli e perimetro modulare scritto.',
  },
  {
    step: '02',
    duration: '3-5 settimane',
    title: 'Nucleo Operativo & Pilota',
    description:
      'Rilascio del gestionale o della piattaforma su ambiente cloud europeo per avviare il collaudo su un primo reparto o flusso pilota.',
  },
  {
    step: '03',
    duration: '2-4 settimane',
    title: 'Automazioni, App & API',
    description:
      'Attivazione parser deterministici Livello 0, moduli AI con controllo umano, portali committenti o applicazioni mobile iOS/Android/PWA.',
  },
  {
    step: '04',
    duration: 'Continuativo',
    title: 'Go-Live UE & Evoluzione',
    description:
      'Avvio in produzione, formazione sintetica del team, backup automatici cifrati e manutenzione evolutiva trasparente senza vincoli forzati.',
  },
];

export const SECTOR_USE_CASES = [
  {
    code: 'SETTORE 01',
    sector: 'Imprese di manutenzione, impiantistica e servizi sul campo',
    summary:
      'Agenda operativa multi-tecnico, schede tecniche di sopralluogo da smartphone anche offline, portali committenti con storico interventi e foto, import automatico richieste da email strutturate e bozze fatturazione.',
  },
  {
    code: 'SETTORE 02',
    sector: 'Studi professionali e amministrazioni immobiliari',
    summary:
      'Piattaforme cloud multi-stabile e multi-utente per contabilità analitica, scadenzari normativi, archiviazione documentale per singolo fascicolo e comunicazione strutturata via app mobile.',
  },
  {
    code: 'SETTORE 03',
    sector: 'PMI commerciali, manifatturiere e di filiera',
    summary:
      'Configuratori guidati di richiesta preventivo collegati all’ufficio vendite, estrazione assistita di DDT e ricevute, controllo margini operativi e piattaforme web ottimizzate per Google e ChatGPT.',
  },
];

export const METODO_PILLARS = [
  {
    code: '01',
    title: 'Principio "Livello 0 = Zero AI" (Zero-Token First)',
    description:
      'Tutto ciò che può essere calcolato, validato o estratto da formati deterministici (fatture XML, email automatiche strutturate, quadrature contabili, IBAN, ritenute fiscali, query di database) viene scritto in codice tradizionale deterministico a costo zero di token e precisione matematica garantita.',
  },
  {
    code: '02',
    title: 'Human-in-the-Loop (HITL) sui flussi critici',
    description:
      "Nei flussi amministrativi, fiscali ed operativi, l'automazione AI prepara bozze strutturate affiancate al documento originale; l'approvazione definitiva verso contabilità, fatturazione elettronica (SDI) o clienti esterni resta sempre in mano all'operatore umano.",
  },
  {
    code: '03',
    title: 'Proxy Unificato & Zero Vendor Lock-In',
    description:
      'Le chiamate AI transitano attraverso un proxy server-side unico anziché dal client, consentendo di sostituire provider o passare a modelli open-weight europei senza riscrivere il software. Le funzioni gestionali core restano operative anche ad AI disattivata e i dati sono sempre esportabili in formati aperti.',
  },
  {
    code: '04',
    title: 'Sicurezza Multi-Tenant, Storage Anti-Egress & GDPR',
    description:
      'Isolamento rigoroso tra aziende/tenant tramite Row Level Security (RLS) a livello di motore database, separazione degli allegati pesanti su object storage europeo S3-compatibile a zero costi di egress, crittografia, backup automatici e Data Processing Agreement (Art. 28 GDPR).',
  },
  {
    code: '05',
    title: 'Controllo Qualità Automatico Pre-Rilascio',
    description:
      'Le logiche contabili, fiscali e di sicurezza accessi vengono presidiate da suite di test automatici, analisi statica del codice e verifiche su ambienti di anteprima prima di ogni aggiornamento in produzione.',
  },
];

export const HOME_FAQS = [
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
    a: 'Applichiamo il principio "Livello 0 = Zero AI": tutto ciò che è strutturato o matematico viene eseguito da codice deterministico senza consumo di token. L’AI interviene solo dove serve su testi o scansioni non strutturate tramite proxy sostituibile, con conferma umana obbligatoria (Human-in-the-Loop) e soglie di Utilizzo Equo (Fair Use) trasparenti.',
  },
  {
    q: "Come si richiede un'analisi di fattibilità o una proposta progettuale?",
    a: 'È sufficiente prenotare una call conoscitiva di 15-20 minuti tramite il modulo nella pagina Contatti, scrivendo a info@mprojectsrl.it oppure su WhatsApp al +39 393 304 9952. Entro pochi giorni lavorativi forniamo una proposta tecnica modulare suddivisa per fasi e rilasci realistici.',
  },
];

export const METODO_FAQS = [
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
];

export const CONDOFAST_MODULES = [
  {
    module: 'Contabilità Ordinaria & Straordinaria',
    features:
      'Rendiconto a norma art. 1130-bis c.c., piani di riparto millesimali, fondo speciale e lavori straordinari art. 1135 c.c.',
    quality: 'Quadrature aritmetiche deterministiche al centesimo (Livello 0 = Zero AI)',
  },
  {
    module: 'Adempimenti Fiscali & Bonifici',
    features:
      "Calcolo ritenute d'acconto 4% e modelli F24, riconciliazione estratti conto e bonifici parlanti, certificazioni Bonus Casa.",
    quality: 'Validazione formale IBAN MOD-97 e controlli pre-registrazione con conferma umana',
  },
  {
    module: 'Estrazione AI con Controllo Umano',
    features: 'Lettura assistita di fatture PDF, F24, estratti conto e certificati tecnici.',
    quality: "Anteprima fianco a fianco con conferma obbligatoria dell'amministratore prima di contabilizzare",
  },
  {
    module: 'Sicurezza RAS & Fascicolo GDPR',
    features:
      'Registro Anagrafe Sicurezza (RAS) con semaforo scadenze normative e generatore Fascicolo GDPR dello stabile.',
    quality: 'Architettura UE multi-tenant con DPA Art. 28 GDPR e conservazione ordinata per stabile',
  },
  {
    module: 'Archivio & Passaggi di Consegne',
    features: 'Pacchetto documentale completo esportabile in archivio .ZIP per adempimenti ex art. 1129 c.c.',
    quality: 'Zero Vendor Lock-In: piena portabilità dei documenti e dei registri dello stabile',
  },
  {
    module: 'App Mobile Ufficiale iOS & Android',
    features: 'Consultazione documenti dello stabile, bacheca avvisi e invio segnalazioni guasti con fotografie.',
    quality: 'Pubblicata ufficialmente su Apple App Store (ID 6834401160) e Google Play',
  },
];

export const CONDOFAST_FAQS = [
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
];

export const CONTACT_FAQS = [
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
];

export const CONTACT_SERVICES = [
  'Software Gestionale Cloud su Misura',
  'Automazioni & Intelligenza Artificiale (Livello 0 + HITL)',
  'Sviluppo App Mobile iOS, Android & PWA',
  'Sito Web, E-Commerce & AI Discovery (GEO)',
  'CondoFAST — Demo / Informazioni',
  'Altro / Consulenza Tecnica',
];
