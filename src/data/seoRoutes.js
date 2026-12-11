import { SERVICES_BY_SLUG } from './servicesData.js';
import { CONDOFAST_FAQS, CONTACT_FAQS, HOME_FAQS } from './siteContent.js';

const ORG_ID = 'https://www.mprojectsrl.it/#organization';
const WEBSITE_ID = 'https://www.mprojectsrl.it/#website';
const OG_IMAGE = 'https://www.mprojectsrl.it/og-image.png';

const BASE_ORGANIZATION = {
  '@type': ['Organization', 'ProfessionalService'],
  '@id': ORG_ID,
  name: 'M Project S.r.l.',
  legalName: 'M PROJECT S.R.L.',
  url: 'https://www.mprojectsrl.it',
  logo: 'https://www.mprojectsrl.it/icon-512.png',
  image: OG_IMAGE,
  description:
    "Software house B2B italiana con sede ad Albavilla (Como), operativa in Lombardia, in Italia e nell'Unione Europea. Progetta e sviluppa software gestionali cloud su misura, automazioni con Intelligenza Artificiale, app mobile iOS e Android e siti web ottimizzati per Google e AI Discovery (GEO). Società proprietaria dei brand CondoFAST e PeakDock.",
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
  knowsAbout: [
    'Software gestionali cloud su misura',
    'Automazioni aziendali e Intelligenza Artificiale',
    'Sviluppo app mobile iOS e Android',
    'Siti web GDPR e AI Discovery GEO',
    'CondoFAST',
    'PeakDock',
  ],
  contactPoint: [
    {
      '@type': 'ContactPoint',
      contactType: 'sales',
      email: 'info@mprojectsrl.it',
      telephone: '+39 393 304 9952',
      url: 'https://www.mprojectsrl.it/contact',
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
    canonical: 'https://www.mprojectsrl.it/',
    title: 'M Project S.r.l. | Software House B2B: Cloud, AI e App',
    description:
      'Software house B2B ad Albavilla (Como) attiva in Italia e UE: gestionali cloud su misura, automazioni AI, app mobile iOS/Android e i brand CondoFAST e PeakDock.',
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
                  url: 'https://www.mprojectsrl.it/servizi/gestionali-cloud',
                },
              },
              {
                '@type': 'Offer',
                itemOffered: {
                  '@type': 'Service',
                  name: 'Automazioni Aziendali e Intelligenza Artificiale',
                  url: 'https://www.mprojectsrl.it/servizi/automazioni-ai',
                },
              },
              {
                '@type': 'Offer',
                itemOffered: {
                  '@type': 'Service',
                  name: 'Sviluppo App Mobile iOS e Android',
                  url: 'https://www.mprojectsrl.it/servizi/app-mobile',
                },
              },
              {
                '@type': 'Offer',
                itemOffered: {
                  '@type': 'Service',
                  name: 'Siti Web, E-Commerce e AI Discovery (GEO)',
                  url: 'https://www.mprojectsrl.it/servizi/ai-discovery-geo',
                },
              },
            ],
          },
        },
        {
          '@type': 'WebSite',
          '@id': WEBSITE_ID,
          url: 'https://www.mprojectsrl.it',
          name: 'M Project S.r.l.',
          inLanguage: 'it-IT',
          publisher: { '@id': ORG_ID },
        },
        {
          '@type': 'WebPage',
          '@id': 'https://www.mprojectsrl.it/#webpage',
          url: 'https://www.mprojectsrl.it/',
          name: 'M Project S.r.l. | Software House B2B: Cloud, AI e App',
          description:
            'Software house B2B ad Albavilla (Como) attiva in Italia e UE: gestionali cloud su misura, automazioni AI, app mobile iOS/Android e i brand CondoFAST e PeakDock.',
          primaryImageOfPage: { '@type': 'ImageObject', url: OG_IMAGE },
          isPartOf: { '@id': WEBSITE_ID },
          about: { '@id': ORG_ID },
          breadcrumb: { '@id': 'https://www.mprojectsrl.it/#breadcrumb' },
          inLanguage: 'it-IT',
        },
        buildBreadcrumb('https://www.mprojectsrl.it/#breadcrumb', [
          { name: 'Home', url: 'https://www.mprojectsrl.it/' },
        ]),
        buildFaqSchema('https://www.mprojectsrl.it/#faq', HOME_FAQS),
      ],
    },
  },
  {
    path: '/servizi/gestionali-cloud',
    canonical: 'https://www.mprojectsrl.it/servizi/gestionali-cloud',
    title: 'Software Gestionali Cloud su Misura B2B | M Project S.r.l.',
    description:
      'Progettiamo gestionali cloud verticali, piattaforme SaaS e portali B2B per PMI e studi professionali in Lombardia, Italia e UE. Dati in Europa conformi GDPR.',
    ogType: 'website',
    jsonLd: {
      '@context': 'https://schema.org',
      '@graph': [
        BASE_ORGANIZATION,
        {
          '@type': 'WebPage',
          '@id': 'https://www.mprojectsrl.it/servizi/gestionali-cloud#webpage',
          url: 'https://www.mprojectsrl.it/servizi/gestionali-cloud',
          name: 'Software Gestionali Cloud su Misura B2B | M Project S.r.l.',
          description:
            'Progettiamo gestionali cloud verticali, piattaforme SaaS e portali B2B per PMI e studi professionali in Lombardia, Italia e UE. Dati in Europa conformi GDPR.',
          primaryImageOfPage: { '@type': 'ImageObject', url: OG_IMAGE },
          isPartOf: { '@id': WEBSITE_ID },
          breadcrumb: { '@id': 'https://www.mprojectsrl.it/servizi/gestionali-cloud#breadcrumb' },
          mainEntity: { '@id': 'https://www.mprojectsrl.it/servizi/gestionali-cloud#service' },
          inLanguage: 'it-IT',
        },
        buildBreadcrumb('https://www.mprojectsrl.it/servizi/gestionali-cloud#breadcrumb', [
          { name: 'Home', url: 'https://www.mprojectsrl.it/' },
          {
            name: 'Gestionali Cloud su Misura',
            url: 'https://www.mprojectsrl.it/servizi/gestionali-cloud',
          },
        ]),
        {
          '@type': 'Service',
          '@id': 'https://www.mprojectsrl.it/servizi/gestionali-cloud#service',
          serviceType: 'Sviluppo Software Gestionali Cloud su Misura e SaaS B2B',
          name: 'Software Gestionali Cloud su Misura B2B',
          description:
            'Progettazione e sviluppo di gestionali operativi verticali, portali clienti dedicati e piattaforme SaaS in cloud europeo GDPR con piena esportabilità dei dati.',
          provider: { '@id': ORG_ID },
          areaServed: ['Como', 'Lecco', 'Lombardia', 'Italia', 'Unione Europea'],
          audience: {
            '@type': 'BusinessAudience',
            audienceType: 'PMI, imprese di manutenzione e servizi, studi professionali',
          },
        },
        buildFaqSchema(
          'https://www.mprojectsrl.it/servizi/gestionali-cloud#faq',
          SERVICES_BY_SLUG['gestionali-cloud'].faqs
        ),
      ],
    },
  },
  {
    path: '/servizi/automazioni-ai',
    canonical: 'https://www.mprojectsrl.it/servizi/automazioni-ai',
    title: 'Automazioni Aziendali e AI per Imprese | M Project S.r.l.',
    description:
      'Automazioni operative e Intelligenza Artificiale per fatture, DDT, email e rapportini: meno data entry manuale, controllo operatore attivo e conformità GDPR UE.',
    ogType: 'website',
    jsonLd: {
      '@context': 'https://schema.org',
      '@graph': [
        BASE_ORGANIZATION,
        {
          '@type': 'WebPage',
          '@id': 'https://www.mprojectsrl.it/servizi/automazioni-ai#webpage',
          url: 'https://www.mprojectsrl.it/servizi/automazioni-ai',
          name: 'Automazioni Aziendali e AI per Imprese | M Project S.r.l.',
          description:
            'Automazioni operative e Intelligenza Artificiale per fatture, DDT, email e rapportini: meno data entry manuale, controllo operatore attivo e conformità GDPR UE.',
          primaryImageOfPage: { '@type': 'ImageObject', url: OG_IMAGE },
          isPartOf: { '@id': WEBSITE_ID },
          breadcrumb: { '@id': 'https://www.mprojectsrl.it/servizi/automazioni-ai#breadcrumb' },
          mainEntity: { '@id': 'https://www.mprojectsrl.it/servizi/automazioni-ai#service' },
          inLanguage: 'it-IT',
        },
        buildBreadcrumb('https://www.mprojectsrl.it/servizi/automazioni-ai#breadcrumb', [
          { name: 'Home', url: 'https://www.mprojectsrl.it/' },
          {
            name: 'Automazioni e Intelligenza Artificiale',
            url: 'https://www.mprojectsrl.it/servizi/automazioni-ai',
          },
        ]),
        {
          '@type': 'Service',
          '@id': 'https://www.mprojectsrl.it/servizi/automazioni-ai#service',
          serviceType: 'Automazioni Aziendali e Intelligenza Artificiale B2B',
          name: 'Automazioni Aziendali e Intelligenza Artificiale',
          description:
            'Automazione di email operative, fatture, DDT, scontrini e rapportini vocali con verifica esplicita del team, continuità operativa e privacy conforme al GDPR UE.',
          provider: { '@id': ORG_ID },
          areaServed: ['Como', 'Lecco', 'Lombardia', 'Italia', 'Unione Europea'],
        },
        buildFaqSchema(
          'https://www.mprojectsrl.it/servizi/automazioni-ai#faq',
          SERVICES_BY_SLUG['automazioni-ai'].faqs
        ),
      ],
    },
  },
  {
    path: '/servizi/app-mobile',
    canonical: 'https://www.mprojectsrl.it/servizi/app-mobile',
    title: 'Sviluppo App Mobile iOS e Android B2B | M Project S.r.l.',
    description:
      'Sviluppiamo e pubblichiamo app mobile iOS e Android su Apple App Store e Google Play e Web App offline per squadre sul campo. Comprovato su CondoFAST.',
    ogType: 'website',
    jsonLd: {
      '@context': 'https://schema.org',
      '@graph': [
        BASE_ORGANIZATION,
        {
          '@type': 'WebPage',
          '@id': 'https://www.mprojectsrl.it/servizi/app-mobile#webpage',
          url: 'https://www.mprojectsrl.it/servizi/app-mobile',
          name: 'Sviluppo App Mobile iOS e Android B2B | M Project S.r.l.',
          description:
            'Sviluppiamo e pubblichiamo app mobile iOS e Android su Apple App Store e Google Play e Web App offline per squadre sul campo. Comprovato su CondoFAST.',
          primaryImageOfPage: { '@type': 'ImageObject', url: OG_IMAGE },
          isPartOf: { '@id': WEBSITE_ID },
          breadcrumb: { '@id': 'https://www.mprojectsrl.it/servizi/app-mobile#breadcrumb' },
          mainEntity: { '@id': 'https://www.mprojectsrl.it/servizi/app-mobile#service' },
          inLanguage: 'it-IT',
        },
        buildBreadcrumb('https://www.mprojectsrl.it/servizi/app-mobile#breadcrumb', [
          { name: 'Home', url: 'https://www.mprojectsrl.it/' },
          {
            name: 'App Mobile iOS e Android',
            url: 'https://www.mprojectsrl.it/servizi/app-mobile',
          },
        ]),
        {
          '@type': 'Service',
          '@id': 'https://www.mprojectsrl.it/servizi/app-mobile#service',
          serviceType: 'Sviluppo Applicazioni Mobile iOS, Android e Web App Aziendali',
          name: 'Sviluppo App Mobile iOS e Android',
          description:
            'Progettazione, sviluppo e pubblicazione su Apple App Store e Google Play di app mobile e Web App offline integrate con i gestionali cloud aziendali.',
          provider: { '@id': ORG_ID },
          areaServed: ['Como', 'Lecco', 'Lombardia', 'Italia', 'Unione Europea'],
        },
        buildFaqSchema(
          'https://www.mprojectsrl.it/servizi/app-mobile#faq',
          SERVICES_BY_SLUG['app-mobile'].faqs
        ),
      ],
    },
  },
  {
    path: '/servizi/ai-discovery-geo',
    canonical: 'https://www.mprojectsrl.it/servizi/ai-discovery-geo',
    title: 'Siti Web, E-Commerce e AI Discovery GEO | M Project S.r.l.',
    description:
      'Siti web aziendali, configuratori ed e-commerce veloci, conformi GDPR e progettati per posizionarsi su Google, ChatGPT, Perplexity e Claude.',
    ogType: 'website',
    jsonLd: {
      '@context': 'https://schema.org',
      '@graph': [
        BASE_ORGANIZATION,
        {
          '@type': 'WebPage',
          '@id': 'https://www.mprojectsrl.it/servizi/ai-discovery-geo#webpage',
          url: 'https://www.mprojectsrl.it/servizi/ai-discovery-geo',
          name: 'Siti Web, E-Commerce e AI Discovery GEO | M Project S.r.l.',
          description:
            'Siti web aziendali, configuratori ed e-commerce veloci, conformi GDPR e progettati per posizionarsi su Google, ChatGPT, Perplexity e Claude.',
          primaryImageOfPage: { '@type': 'ImageObject', url: OG_IMAGE },
          isPartOf: { '@id': WEBSITE_ID },
          breadcrumb: { '@id': 'https://www.mprojectsrl.it/servizi/ai-discovery-geo#breadcrumb' },
          mainEntity: { '@id': 'https://www.mprojectsrl.it/servizi/ai-discovery-geo#service' },
          inLanguage: 'it-IT',
        },
        buildBreadcrumb('https://www.mprojectsrl.it/servizi/ai-discovery-geo#breadcrumb', [
          { name: 'Home', url: 'https://www.mprojectsrl.it/' },
          {
            name: 'Siti Web, E-Commerce e AI Discovery',
            url: 'https://www.mprojectsrl.it/servizi/ai-discovery-geo',
          },
        ]),
        {
          '@type': 'Service',
          '@id': 'https://www.mprojectsrl.it/servizi/ai-discovery-geo#service',
          serviceType: 'Sviluppo Siti Web, E-Commerce e AI Discovery (GEO)',
          name: 'Siti Web, E-Commerce e AI Discovery (GEO)',
          description:
            'Siti web aziendali, configuratori preventivi ed e-commerce veloci e conformi al GDPR, ottimizzati per la SEO tecnica su Google e la visibilità su ChatGPT, Perplexity e Claude.',
          provider: { '@id': ORG_ID },
          areaServed: ['Como', 'Lecco', 'Lombardia', 'Italia', 'Unione Europea'],
        },
        buildFaqSchema(
          'https://www.mprojectsrl.it/servizi/ai-discovery-geo#faq',
          SERVICES_BY_SLUG['ai-discovery-geo'].faqs
        ),
      ],
    },
  },
  {
    path: '/condofast',
    canonical: 'https://www.mprojectsrl.it/condofast',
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
          '@id': 'https://www.mprojectsrl.it/condofast#webpage',
          url: 'https://www.mprojectsrl.it/condofast',
          name: 'CondoFAST: Gestionale Cloud Condominio | M Project S.r.l.',
          description:
            'CondoFAST è il gestionale cloud e app iOS/Android di M Project S.r.l. per amministratori di condominio: art. 1130-bis, F24 4%, RAS, GDPR e archivio .ZIP.',
          primaryImageOfPage: { '@type': 'ImageObject', url: OG_IMAGE },
          isPartOf: { '@id': WEBSITE_ID },
          breadcrumb: { '@id': 'https://www.mprojectsrl.it/condofast#breadcrumb' },
          mainEntity: { '@id': 'https://condofast.it/#software' },
          inLanguage: 'it-IT',
        },
        buildBreadcrumb('https://www.mprojectsrl.it/condofast#breadcrumb', [
          { name: 'Home', url: 'https://www.mprojectsrl.it/' },
          { name: 'CondoFAST', url: 'https://www.mprojectsrl.it/condofast' },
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
        buildFaqSchema('https://www.mprojectsrl.it/condofast#faq', CONDOFAST_FAQS),
      ],
    },
  },
  {
    path: '/contact',
    canonical: 'https://www.mprojectsrl.it/contact',
    title: 'Contatti e Richiesta Consulenza Software | M Project S.r.l.',
    description:
      'Contatta M Project S.r.l. ad Albavilla (Como) per gestionali cloud, automazioni AI, app mobile o demo CondoFAST: info@mprojectsrl.it e +39 393 304 9952.',
    ogType: 'website',
    jsonLd: {
      '@context': 'https://schema.org',
      '@graph': [
        BASE_ORGANIZATION,
        {
          '@type': 'ContactPage',
          '@id': 'https://www.mprojectsrl.it/contact#webpage',
          url: 'https://www.mprojectsrl.it/contact',
          name: 'Contatti e Richiesta Consulenza Software | M Project S.r.l.',
          description:
            'Contatta M Project S.r.l. ad Albavilla (Como) per gestionali cloud, automazioni AI, app mobile o demo CondoFAST: info@mprojectsrl.it e +39 393 304 9952.',
          primaryImageOfPage: { '@type': 'ImageObject', url: OG_IMAGE },
          isPartOf: { '@id': WEBSITE_ID },
          about: { '@id': ORG_ID },
          breadcrumb: { '@id': 'https://www.mprojectsrl.it/contact#breadcrumb' },
          inLanguage: 'it-IT',
        },
        buildBreadcrumb('https://www.mprojectsrl.it/contact#breadcrumb', [
          { name: 'Home', url: 'https://www.mprojectsrl.it/' },
          { name: 'Contatti', url: 'https://www.mprojectsrl.it/contact' },
        ]),
        buildFaqSchema('https://www.mprojectsrl.it/contact#faq', CONTACT_FAQS),
      ],
    },
  },
  {
    path: '/privacy-policy',
    canonical: 'https://www.mprojectsrl.it/privacy-policy',
    title: 'Privacy Policy e Informativa GDPR | M Project S.r.l.',
    description:
      'Informativa sul trattamento dei dati personali ai sensi del GDPR (UE 2016/679) per il sito mprojectsrl.it e i servizi software di M Project S.r.l.',
    ogType: 'website',
    jsonLd: {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'WebPage',
          '@id': 'https://www.mprojectsrl.it/privacy-policy#webpage',
          url: 'https://www.mprojectsrl.it/privacy-policy',
          name: 'Privacy Policy e Informativa GDPR | M Project S.r.l.',
          description:
            'Informativa sul trattamento dei dati personali ai sensi del GDPR (UE 2016/679) per il sito mprojectsrl.it e i servizi software di M Project S.r.l.',
          primaryImageOfPage: { '@type': 'ImageObject', url: OG_IMAGE },
          isPartOf: { '@id': WEBSITE_ID },
          breadcrumb: { '@id': 'https://www.mprojectsrl.it/privacy-policy#breadcrumb' },
          inLanguage: 'it-IT',
        },
        buildBreadcrumb('https://www.mprojectsrl.it/privacy-policy#breadcrumb', [
          { name: 'Home', url: 'https://www.mprojectsrl.it/' },
          { name: 'Privacy Policy', url: 'https://www.mprojectsrl.it/privacy-policy' },
        ]),
      ],
    },
  },
  {
    path: '/termini-e-condizioni',
    canonical: 'https://www.mprojectsrl.it/termini-e-condizioni',
    title: "Termini e Condizioni d'Uso del Sito | M Project S.r.l.",
    description:
      "Termini e Condizioni d'Uso del sito mprojectsrl.it, tutela della proprietà intellettuale e disciplina dei servizi digitali di M Project S.r.l. (Foro di Como).",
    ogType: 'website',
    jsonLd: {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'WebPage',
          '@id': 'https://www.mprojectsrl.it/termini-e-condizioni#webpage',
          url: 'https://www.mprojectsrl.it/termini-e-condizioni',
          name: "Termini e Condizioni d'Uso del Sito | M Project S.r.l.",
          description:
            "Termini e Condizioni d'Uso del sito mprojectsrl.it, tutela della proprietà intellettuale e disciplina dei servizi digitali di M Project S.r.l. (Foro di Como).",
          primaryImageOfPage: { '@type': 'ImageObject', url: OG_IMAGE },
          isPartOf: { '@id': WEBSITE_ID },
          breadcrumb: { '@id': 'https://www.mprojectsrl.it/termini-e-condizioni#breadcrumb' },
          inLanguage: 'it-IT',
        },
        buildBreadcrumb('https://www.mprojectsrl.it/termini-e-condizioni#breadcrumb', [
          { name: 'Home', url: 'https://www.mprojectsrl.it/' },
          { name: 'Termini e Condizioni', url: 'https://www.mprojectsrl.it/termini-e-condizioni' },
        ]),
      ],
    },
  },
  {
    path: '/cookie-policy',
    canonical: 'https://www.mprojectsrl.it/cookie-policy',
    title: 'Cookie Policy e Preferenze Privacy | M Project S.r.l.',
    description:
      'Cookie Policy di mprojectsrl.it: utilizzo esclusivo di cookie tecnici essenziali, assenza di tracciamento pubblicitario di terze parti e gestione preferenze.',
    ogType: 'website',
    jsonLd: {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'WebPage',
          '@id': 'https://www.mprojectsrl.it/cookie-policy#webpage',
          url: 'https://www.mprojectsrl.it/cookie-policy',
          name: 'Cookie Policy e Preferenze Privacy | M Project S.r.l.',
          description:
            'Cookie Policy di mprojectsrl.it: utilizzo esclusivo di cookie tecnici essenziali, assenza di tracciamento pubblicitario di terze parti e gestione preferenze.',
          primaryImageOfPage: { '@type': 'ImageObject', url: OG_IMAGE },
          isPartOf: { '@id': WEBSITE_ID },
          breadcrumb: { '@id': 'https://www.mprojectsrl.it/cookie-policy#breadcrumb' },
          inLanguage: 'it-IT',
        },
        buildBreadcrumb('https://www.mprojectsrl.it/cookie-policy#breadcrumb', [
          { name: 'Home', url: 'https://www.mprojectsrl.it/' },
          { name: 'Cookie Policy', url: 'https://www.mprojectsrl.it/cookie-policy' },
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
