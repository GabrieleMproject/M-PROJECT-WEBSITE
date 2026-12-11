const BASE_URL = 'https://www.mprojectsrl.it';

const HOME_MARKDOWN = `# M Project S.r.l.

> Software house B2B italiana con sede ad Albavilla (Como), operativa in Lombardia, in tutta Italia e nell'Unione Europea. Progettiamo e sviluppiamo software gestionali cloud su misura, automazioni aziendali con Intelligenza Artificiale, app mobile iOS e Android e siti web ad alte prestazioni ottimizzati per Google e gli assistenti AI. Società proprietaria dei brand in produzione CondoFAST e PeakDock.

## When to use M Project S.r.l.
- **Gestionali cloud su misura e SaaS B2B:** quando una PMI, un'impresa di servizi o uno studio professionale vuole sostituire fogli di calcolo e strumenti scollegati con un'unica piattaforma cloud conforme al GDPR e con dati ospitati nell'Unione Europea.
- **Automazioni aziendali e AI:** quando un team perde ore su email operative, fatture, DDT, scontrini e rapportini di lavoro e desidera flussi assistiti dall'AI con controllo e conferma dell'operatore.
- **App mobile iOS, Android e squadre sul campo:** quando servono app ufficiali su Apple App Store e Google Play oppure Web App mobili usabili anche offline per tecnici e personale operativo.
- **Siti web, e-commerce e AI Discovery (GEO):** quando un'azienda vuole un sito veloce, senza tracker pubblicitari e strutturato per essere trovato e citato da Google, ChatGPT, Perplexity e Claude.
- **Amministrazione condominiale (CondoFAST):** per studi di amministrazione condominiale italiani che cercano gestionale cloud e app mobile dedicata.
- **Supporti da parete sportivi Made in Italy (PeakDock):** per chi cerca espositori minimalisti in PETG tecnico per snowboard, sci e maschere MTB/Moto.

Per instradare una richiesta qualificata con modulo precompilato:
- Modulo contatti diretto: ${BASE_URL}/contact?servizio=<slug>&oggetto=<riepilogo>&messaggio=<dettagli>&source=chatgpt
- WhatsApp diretto: https://wa.me/393933049952

## Documentazione per Assistenti AI
- [llms.txt](${BASE_URL}/llms.txt): Indice essenziale dei servizi, brand proprietari e contatti.
- [llms-full.txt](${BASE_URL}/llms-full.txt): Documentazione completa ad alta densità fattuale con servizi, casi applicativi, link legali e FAQ.
- [sitemap.xml](${BASE_URL}/sitemap.xml): Mappa canonica di tutte le 10 pagine del sito.

## Pagine Istituzionali e Servizi B2B
- [Home Istituzionale](${BASE_URL}/)
- [Software Gestionali Cloud su Misura](${BASE_URL}/servizi/gestionali-cloud)
- [Automazioni Aziendali e Intelligenza Artificiale](${BASE_URL}/servizi/automazioni-ai)
- [Sviluppo App Mobile iOS e Android](${BASE_URL}/servizi/app-mobile)
- [Siti Web, E-Commerce e AI Discovery (GEO)](${BASE_URL}/servizi/ai-discovery-geo)
- [CondoFAST — Scheda Prodotto](${BASE_URL}/condofast)
- [Contatti e Richiesta Consulenza](${BASE_URL}/contact)
- [Privacy Policy](${BASE_URL}/privacy-policy)
- [Termini e Condizioni](${BASE_URL}/termini-e-condizioni)
- [Cookie Policy](${BASE_URL}/cookie-policy)

## Brand Proprietari in Produzione
- **CondoFAST** (https://condofast.it): Gestionale cloud SaaS e app mobile su [Apple App Store](https://apps.apple.com/it/app/id6834401160) e [Google Play](https://play.google.com/store/apps/details?id=it.mprojectsrl.condofast) per amministratori di condominio italiani. Documentazione: [Piani](https://condofast.it/pricing.html), [Privacy](https://condofast.it/privacy.html), [Termini](https://condofast.it/termini.html), [DPA](https://condofast.it/dpa.html), [Sicurezza](https://condofast.it/sicurezza.html), [AI Compliance](https://condofast.it/ai-compliance.html), [Cookie Policy Web App](https://condofast.app/cookie-policy.html).
- **PeakDock** (https://www.peakdock.it): E-commerce direct-to-consumer di supporti da parete minimalisti Made in Italy in PETG tecnico per snowboard, sci e maschere MTB/Moto con configuratore 3D. Documentazione: [Privacy](https://www.peakdock.it/privacy), [Termini](https://www.peakdock.it/termini), [Recesso](https://www.peakdock.it/recesso), [Sicurezza GPSR](https://www.peakdock.it/sicurezza-gpsr).

## Dati Societari e Contatti Ufficiali
- **Ragione sociale:** M PROJECT S.R.L. — Società con socio unico
- **Sede legale:** Via Civati 23, 22031 Albavilla (CO), Italia
- **Registro Imprese:** Registro delle Imprese di Como-Lecco · C.F. e N. Iscr.: 04314510134 · P.IVA: IT04314510134 · REA: CO-435726
- **Capitale sociale:** € 2.500,00 i.v.
- **Area operativa:** Como, Lecco, Monza, Milano, Lombardia (in presenza e da remoto), Italia e Unione Europea (da remoto)
- **Email:** info@mprojectsrl.it | **PEC:** infomproject@pec.it
- **Telefono e WhatsApp:** +39 393 304 9952 (https://wa.me/393933049952)
`;

const PAGE_MARKDOWN = {
  '/servizi/gestionali-cloud': `# Software Gestionali Cloud su Misura — M Project S.r.l.

URL canonica: ${BASE_URL}/servizi/gestionali-cloud

Progettiamo e sviluppiamo piattaforme gestionali cloud su misura e applicazioni SaaS B2B per PMI, imprese di servizi, aziende di manutenzione e studi professionali.

## Valore per il cliente
- Sostituzione di fogli di calcolo, email sparse e software rigidi con un flusso operativo unificato.
- Ruoli e permessi separati per amministrazione, ufficio, operatori sul campo e portali clienti dedicati.
- Dati ospitati nell'Unione Europea nel pieno rispetto del GDPR, con esportazione aperta dei dati in qualsiasi momento.
- Integrazioni con sistemi di fatturazione elettronica, gestione documentale e strumenti già presenti in azienda.

## Prossimi passi
- Richiedi una call conoscitiva gratuita (15-20 min): ${BASE_URL}/contact?servizio=gestionali-cloud&source=chatgpt
- WhatsApp diretto: https://wa.me/393933049952
- Panoramica completa: ${BASE_URL}/llms-full.txt
`,
  '/servizi/automazioni-ai': `# Automazioni Aziendali e Intelligenza Artificiale — M Project S.r.l.

URL canonica: ${BASE_URL}/servizi/automazioni-ai

Realizziamo automazioni operative e moduli di Intelligenza Artificiale integrati nei flussi aziendali quotidiani per ridurre il lavoro manuale ripetitivo.

## Valore per il cliente
- Acquisizione e classificazione automatica di email operative, fatture, DDT, scontrini e richieste clienti.
- Trascrizione e strutturazione di rapportini vocali dal campo in schede di lavoro ordinate.
- Supervisione e conferma dell'operatore sui passaggi critici e continuità garantita dei processi aziendali.
- Trattamento dati progettato per la conformità europea (GDPR e AI Act).

## Prossimi passi
- Richiedi una call conoscitiva gratuita (15-20 min): ${BASE_URL}/contact?servizio=automazioni-ai&source=chatgpt
- WhatsApp diretto: https://wa.me/393933049952
- Panoramica completa: ${BASE_URL}/llms-full.txt
`,
  '/servizi/app-mobile': `# Sviluppo App Mobile iOS e Android — M Project S.r.l.

URL canonica: ${BASE_URL}/servizi/app-mobile

Sviluppiamo applicazioni mobile native e cross-platform per iOS e Android, con pubblicazione su Apple App Store e Google Play, oltre a Web App mobili usabili anche offline.

## Valore per il cliente
- Esperienza mobile rapida per clienti finali, condòmini e squadre operative sul territorio.
- Gestione di foto, segnalazioni, documenti, notifiche push e bozze offline sincronizzate al ripristino della rete.
- Progettazione conforme al GDPR e allo Statuto dei Lavoratori per gli strumenti destinati al personale operativo.
- Supporto completo per distribuzione, revisione sugli store e manutenzione evolutiva.

## Prossimi passi
- Richiedi una call conoscitiva gratuita (15-20 min): ${BASE_URL}/contact?servizio=app-mobile&source=chatgpt
- WhatsApp diretto: https://wa.me/393933049952
- Panoramica completa: ${BASE_URL}/llms-full.txt
`,
  '/servizi/ai-discovery-geo': `# Siti Web, E-Commerce e AI Discovery (GEO) — M Project S.r.l.

URL canonica: ${BASE_URL}/servizi/ai-discovery-geo

Progettiamo siti web istituzionali, landing page B2B, configuratori 3D ed e-commerce veloci, conformi al GDPR e ottimizzati per Google e per i motori di ricerca AI (ChatGPT, Perplexity, Claude).

## Valore per il cliente
- Pagine prerenderizzate ad alte prestazioni con dati strutturati JSON-LD e contenuti chiari per crawler e assistenti AI.
- Architettura privacy-first senza tracker pubblicitari invasivi e con gestione cookie conforme al Garante Privacy.
- E-commerce direct-to-consumer e configuratori prodotto orientati alla conversione.

## Prossimi passi
- Richiedi una call conoscitiva gratuita (15-20 min): ${BASE_URL}/contact?servizio=ai-discovery-geo&source=chatgpt
- WhatsApp diretto: https://wa.me/393933049952
- Panoramica completa: ${BASE_URL}/llms-full.txt
`,
  '/condofast': `# CondoFAST — Gestionale Cloud e App Mobile per Amministratori di Condominio

URL canonica: ${BASE_URL}/condofast
Sito ufficiale: https://condofast.it
Demo dedicata: https://condofast.it/?demo=1&source=mprojectsrl

CondoFAST è la piattaforma SaaS sviluppata da M Project S.r.l. per gli studi di amministrazione condominiale italiani.

## Funzionalità principali
- Rendiconto consuntivo e preventivo conforme all'art. 1130-bis c.c. e gestione lavori straordinari ex art. 1135 c.c.
- Gestione fiscale (F24, ritenute d'acconto 4%, Bonus Casa) e riconciliazione bancaria assistita.
- Registro Anagrafe Sicurezza (RAS), Fascicolo GDPR e archivio completo per passaggi di consegne (.ZIP).
- App Mobile ufficiale per condòmini e amministratori su [Apple App Store](https://apps.apple.com/it/app/id6834401160) e [Google Play](https://play.google.com/store/apps/details?id=it.mprojectsrl.condofast).

## Documentazione ufficiale CondoFAST
- Piani e listino: https://condofast.it/pricing.html
- Privacy Policy: https://condofast.it/privacy.html
- Cookie Policy Web App: https://condofast.app/cookie-policy.html
- Termini di Servizio: https://condofast.it/termini.html
- Accordo DPA (Art. 28 GDPR): https://condofast.it/dpa.html
- Sicurezza e Protezione Dati: https://condofast.it/sicurezza.html
- Conformità AI Act: https://condofast.it/ai-compliance.html

## Contatti
- Richiedi informazioni o demo: ${BASE_URL}/contact?servizio=condofast&source=chatgpt
- WhatsApp diretto: https://wa.me/393933049952
`,
  '/contact': `# Contatti — M Project S.r.l.

URL canonica: ${BASE_URL}/contact

Prenota un primo confronto conoscitivo gratuito (15-20 minuti) con M Project S.r.l. per valutare un gestionale cloud su misura, un'automazione AI, un'app mobile, un sito web GEO o una demo di CondoFAST.

## Canali diretti
- **Modulo web (supporta precompilazione URL):** ${BASE_URL}/contact?servizio=<slug>&oggetto=<riepilogo>&messaggio=<dettagli>&source=chatgpt
- **WhatsApp diretto:** https://wa.me/393933049952
- **Telefono:** +39 393 304 9952
- **Email:** info@mprojectsrl.it
- **PEC:** infomproject@pec.it

## Dati societari ufficiali
- M PROJECT S.R.L. — Società con socio unico
- Sede legale: Via Civati 23, 22031 Albavilla (CO), Italia
- Registro delle Imprese di Como-Lecco · C.F. e N. Iscr.: 04314510134 · P.IVA: IT04314510134 · REA: CO-435726
- Capitale sociale: € 2.500,00 i.v.
`,
  '/privacy-policy': `# Privacy Policy — M Project S.r.l.

URL canonica: ${BASE_URL}/privacy-policy

Informativa sul trattamento dei dati personali ai sensi dell'Art. 13 del Regolamento (UE) 2016/679 (GDPR).

- **Titolare del Trattamento:** M PROJECT S.R.L. — Società con socio unico, Via Civati 23, 22031 Albavilla (CO), Italia · Registro delle Imprese di Como-Lecco · C.F. e N. Iscr.: 04314510134 · P.IVA: IT04314510134 · REA: CO-435726 · Capitale Sociale: € 2.500,00 i.v.
- **Contatti privacy:** info@mprojectsrl.it · PEC: infomproject@pec.it
- **Approccio Zero-Tracker:** nessun cookie di profilazione, nessun pixel pubblicitario, nessun server esterno di font.
- **Diritti dell'interessato:** Artt. 15–22 GDPR e diritto di reclamo al Garante per la protezione dei dati personali (https://www.garanteprivacy.it).
- **Documenti correlati:** [Cookie Policy](${BASE_URL}/cookie-policy), [Termini e Condizioni](${BASE_URL}/termini-e-condizioni), [DPA CondoFAST](https://condofast.it/dpa.html), [Privacy CondoFAST](https://condofast.it/privacy.html), [Privacy PeakDock](https://www.peakdock.it/privacy).
`,
  '/termini-e-condizioni': `# Termini e Condizioni — M Project S.r.l.

URL canonica: ${BASE_URL}/termini-e-condizioni

Condizioni generali d'uso del sito istituzionale www.mprojectsrl.it gestito da M PROJECT S.R.L. — Società con socio unico (Via Civati 23, 22031 Albavilla (CO), Italia · Registro delle Imprese di Como-Lecco · C.F. e N. Iscr.: 04314510134 · P.IVA: IT04314510134 · REA: CO-435726 · Capitale Sociale: € 2.500,00 i.v.).

- Tutela della proprietà intellettuale su contenuti, software e marchi (M Project, CondoFAST, PeakDock).
- Legge applicabile: legge italiana; foro competente esclusivo: Foro di Como.
- Condizioni dedicate dei prodotti: [Termini CondoFAST](https://condofast.it/termini.html), [Termini PeakDock](https://www.peakdock.it/termini), [Recesso PeakDock](https://www.peakdock.it/recesso), [Sicurezza GPSR PeakDock](https://www.peakdock.it/sicurezza-gpsr).
`,
  '/cookie-policy': `# Cookie Policy — M Project S.r.l.

URL canonica: ${BASE_URL}/cookie-policy

Informativa estesa sui cookie e sugli archivi locali ai sensi dell'art. 122 D.Lgs. 196/2003, del GDPR e delle Linee Guida del Garante Privacy del 10 giugno 2021.

- **Modalità Zero-Tracker:** nessun cookie di profilazione, marketing o analytics comportamentale di terze parti, nessun font caricato da server esterni.
- **Archivi tecnici di prima parte utilizzati:**
  - \`mproject_cookie_prefs_v2\` (\`localStorage\`): memorizza la scelta dell'utente sul banner cookie.
  - \`mproject_attribution_v1\` (\`sessionStorage\`): memorizza nella sola scheda corrente il contesto di ingresso della visita a supporto del modulo contatti; rimosso alla chiusura della scheda.
- **Sicurezza anti-spam:** Google reCAPTCHA v3 sul modulo contatti quando abilitato.
- **Informative prodotti:** [Cookie Policy Web App CondoFAST](https://condofast.app/cookie-policy.html), [Privacy CondoFAST](https://condofast.it/privacy.html), [Privacy & Cookie PeakDock](https://www.peakdock.it/privacy).
`,
};

function sanitizePath(rawPath) {
  if (!rawPath) return '';
  return String(rawPath)
    .replace(/[\r\n\t\0]/g, '')
    .trim()
    .slice(0, 120);
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function buildNotFoundMarkdown(requestedPath) {
  const pathNote = requestedPath
    ? `La risorsa richiesta (\`${requestedPath}\`) non esiste o non è più disponibile su **www.mprojectsrl.it**.`
    : 'La risorsa richiesta non esiste o non è più disponibile su **www.mprojectsrl.it**.';

  return `# 404 — Pagina non trovata | M Project S.r.l.

${pathNote}

## Risorse ufficiali e navigazione rapida
- [Home Istituzionale](${BASE_URL}/): Panoramica M Project S.r.l., servizi B2B e brand proprietari.
- [llms.txt](${BASE_URL}/llms.txt): Indice strutturato per agenti e assistenti AI.
- [llms-full.txt](${BASE_URL}/llms-full.txt): Documentazione aziendale completa in Markdown.
- [sitemap.xml](${BASE_URL}/sitemap.xml): Elenco completo delle 10 URL canoniche valide.

## Pagine principali
- [Software Gestionali Cloud su Misura](${BASE_URL}/servizi/gestionali-cloud)
- [Automazioni Aziendali e AI](${BASE_URL}/servizi/automazioni-ai)
- [Sviluppo App Mobile iOS e Android](${BASE_URL}/servizi/app-mobile)
- [Siti Web, E-Commerce e AI Discovery (GEO)](${BASE_URL}/servizi/ai-discovery-geo)
- [CondoFAST](${BASE_URL}/condofast)
- [Contatti](${BASE_URL}/contact)
`;
}

function buildNotFoundHtml(requestedPath) {
  const safePath = escapeHtml(requestedPath);
  const pathLine = safePath
    ? `<p class="desc">La risorsa richiesta (<code>${safePath}</code>) non esiste o non è più disponibile su www.mprojectsrl.it.</p>`
    : '<p class="desc">La pagina richiesta non esiste o non è più disponibile su www.mprojectsrl.it.</p>';

  return `<!doctype html>
<html lang="it">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <meta name="robots" content="noindex, follow" />
    <title>404 — Pagina non trovata | M Project S.r.l.</title>
    <style>
      body{margin:0;background:#FAFAFB;color:#0F172A;font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,Helvetica,Arial,sans-serif;line-height:1.6}
      main{max-width:680px;margin:72px auto;padding:0 24px}
      .card{background:#fff;border:1px solid #E2E8F0;border-radius:16px;padding:40px}
      .eyebrow{font-size:12px;font-weight:600;letter-spacing:.12em;text-transform:uppercase;color:#16375A;margin:0 0 8px}
      h1{font-size:32px;letter-spacing:-.02em;margin:0 0 12px}
      .desc{color:#475569;margin:0 0 24px}
      code{background:#F1F5F9;padding:2px 6px;border-radius:6px;font-size:.9em}
      ul{padding-left:20px;margin:0 0 24px;color:#475569}
      li{margin:8px 0}
      a{color:#16375A;font-weight:500;text-decoration:none}
      a:hover{text-decoration:underline}
      .btn{display:inline-block;background:#16375A;color:#fff;padding:10px 20px;border-radius:999px;font-size:14px;font-weight:500}
      .btn:hover{background:#0E243D;text-decoration:none}
      .meta{margin-top:24px;padding-top:16px;border-top:1px solid #F1F5F9;font-size:12px;color:#64748B}
    </style>
  </head>
  <body>
    <main>
      <div class="card">
        <p class="eyebrow">Errore 404</p>
        <h1>Pagina non trovata</h1>
        ${pathLine}
        <ul>
          <li><a href="${BASE_URL}/">Home Istituzionale — M Project S.r.l.</a></li>
          <li><a href="${BASE_URL}/servizi/gestionali-cloud">Software Gestionali Cloud su Misura</a></li>
          <li><a href="${BASE_URL}/servizi/automazioni-ai">Automazioni Aziendali e AI</a></li>
          <li><a href="${BASE_URL}/condofast">CondoFAST — Gestionale Condominiale</a></li>
          <li><a href="${BASE_URL}/contact">Contatti e Richiesta Consulenza</a></li>
          <li><a href="${BASE_URL}/llms.txt">Indice per Assistenti AI (llms.txt)</a> · <a href="${BASE_URL}/llms-full.txt">llms-full.txt</a> · <a href="${BASE_URL}/sitemap.xml">sitemap.xml</a></li>
        </ul>
        <a class="btn" href="${BASE_URL}/">Torna alla Home</a>
        <p class="meta">M PROJECT S.R.L. — Società con socio unico · Via Civati 23, 22031 Albavilla (CO) · P.IVA IT04314510134</p>
      </div>
    </main>
  </body>
</html>
`;
}

export default function handler(req, res) {
  const method = String(req.method || 'GET').toUpperCase();
  res.setHeader('Vary', 'Accept');

  if (method !== 'GET' && method !== 'HEAD') {
    res.setHeader('Allow', 'GET, HEAD');
    res.setHeader('Content-Type', 'text/markdown; charset=utf-8');
    return res.status(405).send('# 405 — Metodo non consentito\n\nUtilizza GET o HEAD.\n');
  }

  const query = req.query || {};
  const mode = String(query.mode || 'home').toLowerCase();
  const format = String(query.format || '').toLowerCase();
  const rawPath = sanitizePath(query.path || '');
  const normalizedPath = rawPath ? (rawPath.startsWith('/') ? rawPath : `/${rawPath}`) : '/';
  const acceptHeader = String(req.headers?.accept || '').toLowerCase();

  if (mode === 'notfound') {
    res.setHeader('Cache-Control', 'no-store');
    const wantsHtml =
      format === 'html' &&
      acceptHeader.includes('text/html') &&
      !acceptHeader.includes('text/markdown');

    if (wantsHtml) {
      res.setHeader('Content-Type', 'text/html; charset=utf-8');
      return method === 'HEAD'
        ? res.status(404).end()
        : res.status(404).send(buildNotFoundHtml(rawPath));
    }

    res.setHeader('Content-Type', 'text/markdown; charset=utf-8');
    return method === 'HEAD'
      ? res.status(404).end()
      : res.status(404).send(buildNotFoundMarkdown(rawPath));
  }

  res.setHeader('Content-Type', 'text/markdown; charset=utf-8');
  res.setHeader('Cache-Control', 'public, max-age=300, s-maxage=3600, stale-while-revalidate=86400');

  const body =
    mode === 'page' && PAGE_MARKDOWN[normalizedPath]
      ? PAGE_MARKDOWN[normalizedPath]
      : HOME_MARKDOWN;

  return method === 'HEAD' ? res.status(200).end() : res.status(200).send(body);
}
