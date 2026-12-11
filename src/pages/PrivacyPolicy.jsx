import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight, ExternalLink } from 'lucide-react';
import { CONTACT_INFO } from '../lib/contactConfig';
import { PRODUCT_LEGAL_LINKS, openCookiePreferences } from '../lib/legalLinks';

export default function PrivacyPolicy() {
  return (
    <main id="main-content" className="flex-grow pt-28 lg:pt-32 pb-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <nav aria-label="Breadcrumb" className="mb-6">
          <ol className="flex items-center gap-1.5 text-xs text-[#64748B]">
            <li>
              <Link to="/" className="hover:text-[#16375A] transition-colors">
                Home
              </Link>
            </li>
            <li aria-hidden="true">
              <ChevronRight className="w-3.5 h-3.5" />
            </li>
            <li aria-current="page" className="text-[#16375A] font-medium">
              Privacy Policy
            </li>
          </ol>
        </nav>

        <article className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-10 lg:p-12">
          <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#16375A] mb-2">
            Informativa ai sensi dell&apos;Art. 13 · Regolamento (UE) 2016/679 (GDPR)
          </p>
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#0F172A] mb-3">
            Privacy Policy
          </h1>
          <p className="text-sm text-[#64748B] mb-8">
            La presente informativa descrive le modalità di trattamento dei dati personali degli
            utenti che consultano il sito web <strong>mprojectsrl.it</strong> o contattano M Project
            S.r.l. attraverso i canali indicati.
          </p>

          <div className="space-y-6 text-[#475569] leading-relaxed text-sm sm:text-base">
            <section>
              <h2 className="text-xl font-semibold text-[#0F172A] mt-8 mb-3">
                1. Titolare del Trattamento
              </h2>
              <div className="rounded-xl border border-slate-200 bg-[#FAFAFB] p-5 text-sm space-y-1">
                <p className="font-semibold text-[#0F172A]">
                  {CONTACT_INFO.companyName} — Società con socio unico
                </p>
                <p>
                  Sede Legale: {CONTACT_INFO.addressLine1}, {CONTACT_INFO.addressLine2}
                </p>
                <p>
                  Registro delle Imprese di Como-Lecco · C.F. e N. Iscr.: {CONTACT_INFO.vat} ·
                  P.IVA: {CONTACT_INFO.vatEu} · REA: {CONTACT_INFO.rea}
                </p>
                <p>Capitale Sociale: € 2.500,00 i.v.</p>
                <p>Telefono / WhatsApp: {CONTACT_INFO.phoneDisplay}</p>
                <p>
                  Email:{' '}
                  <a
                    href={`mailto:${CONTACT_INFO.email}`}
                    className="text-[#16375A] font-medium hover:underline"
                  >
                    {CONTACT_INFO.email}
                  </a>{' '}
                  · PEC:{' '}
                  <a
                    href={`mailto:${CONTACT_INFO.pec}`}
                    className="text-[#16375A] font-medium hover:underline"
                  >
                    {CONTACT_INFO.pec}
                  </a>
                </p>
              </div>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-[#0F172A] mt-8 mb-3">
                2. Tipologie di Dati Trattati, Finalità e Basi Giuridiche
              </h2>
              <p className="mb-3">
                I dati personali sono trattati esclusivamente per finalità determinate, esplicite e
                legittime, nel rispetto dei principi di minimizzazione e trasparenza:
              </p>
              <ul className="list-disc pl-6 space-y-3">
                <li>
                  <strong>Dati di navigazione e sicurezza tecnica:</strong> i sistemi informatici
                  preposti al funzionamento del sito acquisiscono dati la cui trasmissione è
                  implicita nell&apos;uso dei protocolli Internet (indirizzi IP, log di accesso,
                  intestazioni HTTP, limitazione delle richieste per prevenzione abusi).{' '}
                  <em>Base giuridica:</em> legittimo interesse del Titolare alla sicurezza,
                  stabilità e protezione dell&apos;infrastruttura (Art. 6, par. 1, lett. f GDPR).
                </li>
                <li>
                  <strong>Modulo di contatto del sito:</strong> nome, indirizzo email, eventuale
                  numero di telefono, servizio di interesse, oggetto, contenuto del messaggio e
                  contesto tecnico di provenienza della sessione. Tali dati sono trattati
                  esclusivamente per rispondere alla richiesta di informazioni, consulenza o
                  preventivo. <em>Base giuridica:</em> esecuzione di misure precontrattuali adottate
                  su richiesta dell&apos;interessato (Art. 6, par. 1, lett. b GDPR).
                </li>
                <li>
                  <strong>Contatto diretto via WhatsApp, telefono, email o PEC:</strong> i recapiti
                  e le informazioni comunicati spontaneamente dall&apos;utente mediante telefonata,
                  posta elettronica o chat WhatsApp sono utilizzati unicamente per gestire la
                  conversazione e fornire riscontro. <em>Base giuridica:</em> esecuzione di misure
                  precontrattuali o contrattuali (Art. 6, par. 1, lett. b GDPR). Per l&apos;uso di
                  WhatsApp si applicano altresì i termini e la privacy policy di WhatsApp Ireland
                  Limited.
                </li>
                <li>
                  <strong>Protezione anti-spam del modulo contatti (Google reCAPTCHA v3):</strong>{' '}
                  ove abilitata, verifica in modo automatizzato l&apos;autenticità dell&apos;invio
                  per prevenire spam e accessi abusivi. <em>Base giuridica:</em> legittimo interesse
                  del Titolare alla sicurezza dei servizi web (Art. 6, par. 1, lett. f GDPR).
                </li>
                <li>
                  <strong>Obblighi di legge e tutela dei diritti:</strong> adempimento di obblighi
                  normativi, fiscali o ordini delle autorità (Art. 6, par. 1, lett. c GDPR) e tutela
                  del Titolare in sede giudiziaria (Art. 6, par. 1, lett. f GDPR).
                </li>
              </ul>
              <p className="mt-3">
                Il conferimento dei dati nei moduli di contatto è facoltativo, ma il mancato
                inserimento dei campi essenziali (nome, email e messaggio) rende impossibile
                rispondere alla richiesta.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-[#0F172A] mt-8 mb-3">
                3. Approccio Zero-Tracker e Cookie
              </h2>
              <p>
                Il sito <strong>mprojectsrl.it</strong> utilizza esclusivamente strumenti tecnici di
                prima parte strettamente necessari e non carica cookie di profilazione, pixel
                pubblicitari, analytics comportamentali di terze parti o font da server esterni. Per
                i dettagli completi consulta la{' '}
                <Link
                  to={PRODUCT_LEGAL_LINKS.mproject.cookies}
                  className="text-[#16375A] font-medium underline underline-offset-2 hover:text-[#0E243D]"
                >
                  Cookie Policy
                </Link>{' '}
                oppure{' '}
                <button
                  type="button"
                  onClick={openCookiePreferences}
                  className="text-[#16375A] font-medium underline underline-offset-2 hover:text-[#0E243D] cursor-pointer"
                >
                  apri le preferenze cookie
                </button>
                .
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-[#0F172A] mt-8 mb-3">
                4. Periodo di Conservazione dei Dati
              </h2>
              <ul className="list-disc pl-6 space-y-2">
                <li>
                  <strong>Dati tecnici di navigazione e sicurezza:</strong> conservati per il tempo
                  strettamente necessario alla gestione tecnica e alla sicurezza dei sistemi (di
                  norma fino a 30 giorni, salvo accertamento di eventuali illeciti informatici).
                </li>
                <li>
                  <strong>Richieste di contatto e preventivi:</strong> conservati per il tempo
                  necessario a evadere la richiesta e fino a un massimo di 24 mesi dall&apos;ultima
                  comunicazione, salvo l&apos;instaurazione di un rapporto contrattuale.
                </li>
                <li>
                  <strong>Dati amministrativi, contabili e contrattuali:</strong> in caso di
                  incarico, conservati per 10 anni dalla cessazione del rapporto in adempimento
                  degli obblighi civilistici e fiscali vigenti (art. 2220 c.c.).
                </li>
              </ul>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-[#0F172A] mt-8 mb-3">
                5. Destinatari, Responsabili del Trattamento e Trasferimenti
              </h2>
              <p>
                I dati personali non sono diffusi né ceduti o venduti a terzi per finalità
                commerciali. Possono essere trattati da fornitori tecnologici e consulenti designati
                quali Responsabili del Trattamento ai sensi dell&apos;Art. 28 GDPR o autonomi
                titolari limitatamente ai servizi tecnici indispensabili:
              </p>
              <ul className="list-disc pl-6 space-y-2 mt-3">
                <li>
                  <strong>Vercel Inc.:</strong> infrastruttura di hosting web e distribuzione dei
                  contenuti con nodi nell&apos;Unione Europea.
                </li>
                <li>
                  <strong>Resend Inc.:</strong> servizio di recapito email transazionale per le
                  richieste inviate dal modulo contatti.
                </li>
                <li>
                  <strong>Google Ireland Limited / Google LLC:</strong> esclusivamente per il
                  servizio anti-spam reCAPTCHA v3 sul modulo contatti, quando abilitato.
                </li>
                <li>
                  <strong>Consulenti legali, contabili e fiscali:</strong> nei soli casi previsti
                  dalla gestione contrattuale o da obblighi di legge.
                </li>
              </ul>
              <p className="mt-3">
                Qualora un fornitore tecnico comporti un trasferimento di dati al di fuori dello
                Spazio Economico Europeo (SEE), il trasferimento avviene esclusivamente nel rispetto
                del Capo V del GDPR, mediante decisioni di adeguatezza della Commissione Europea
                (incluso l&apos;EU-US Data Privacy Framework) o Clausole Contrattuali Standard
                (SCC).
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-[#0F172A] mt-8 mb-3">
                6. DPA (Data Processing Agreement — Art. 28 GDPR) per CondoFAST
              </h2>
              <p>
                Nel caso di adozione del gestionale <strong>CondoFAST</strong> da parte dello Studio
                di amministrazione condominiale (Titolare del trattamento),{' '}
                <strong>M PROJECT S.R.L.</strong> opera in qualità di Responsabile del Trattamento
                (Data Processor) ai sensi dell&apos;Art. 28 GDPR. Si specifica che M Project S.r.l.
                opera quale Responsabile anche per il trattamento dei dati dei condòmini tramite
                l&apos;App Condòmini e il servizio di Voto Live qualora l&apos;amministratore attivi
                lo specifico &ldquo;Bundle Premium App&rdquo; per i propri stabili. Il testo
                integrale dell&apos;accordo è consultabile nella pagina{' '}
                <a
                  href={PRODUCT_LEGAL_LINKS.condofast.dpa}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#16375A] font-medium underline underline-offset-2 hover:text-[#0E243D]"
                >
                  Data Processing Agreement (DPA) CondoFAST
                </a>
                .
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-[#0F172A] mt-8 mb-3">
                7. Diritti dell&apos;Interessato (Artt. 15–22 GDPR) e Reclamo al Garante
              </h2>
              <p>
                In ogni momento l&apos;interessato può esercitare i diritti riconosciuti dagli artt.
                15–22 del GDPR:
              </p>
              <ul className="list-disc pl-6 space-y-1.5 mt-3">
                <li>diritto di accesso ai propri dati personali e alle informazioni sul trattamento (Art. 15);</li>
                <li>diritto di rettifica dei dati inesatti o integrazione dei dati incompleti (Art. 16);</li>
                <li>diritto alla cancellazione dei dati nei casi previsti dalla legge (Art. 17);</li>
                <li>diritto di limitazione del trattamento (Art. 18);</li>
                <li>diritto alla portabilità dei dati in formato strutturato (Art. 20);</li>
                <li>diritto di opposizione al trattamento fondato su legittimo interesse (Art. 21);</li>
                <li>diritto di revocare l&apos;eventuale consenso prestato, senza pregiudicare la liceità del trattamento basata sul consenso prima della revoca.</li>
              </ul>
              <p className="mt-3">
                Le richieste possono essere inviate a{' '}
                <a
                  href={`mailto:${CONTACT_INFO.email}`}
                  className="text-[#16375A] font-medium hover:underline"
                >
                  {CONTACT_INFO.email}
                </a>{' '}
                oppure tramite PEC a{' '}
                <a
                  href={`mailto:${CONTACT_INFO.pec}`}
                  className="text-[#16375A] font-medium hover:underline"
                >
                  {CONTACT_INFO.pec}
                </a>
                ; il Titolare fornisce riscontro senza ingiustificato ritardo e comunque entro 30
                giorni ai sensi dell&apos;Art. 12 GDPR.
              </p>
              <p className="mt-3">
                <strong>Diritto di reclamo (Art. 77 GDPR):</strong> qualora l&apos;interessato
                ritenga che il trattamento dei propri dati personali avvenga in violazione del
                Regolamento, ha il diritto di proporre reclamo al{' '}
                <strong>Garante per la protezione dei dati personali</strong> (
                <a
                  href="https://www.garanteprivacy.it"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#16375A] font-medium hover:underline"
                >
                  www.garanteprivacy.it
                </a>
                , Piazza Venezia 11, 00187 Roma) o di adire le opportune sedi giudiziarie.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-[#0F172A] mt-8 mb-3">
                8. Documentazione Legale e Privacy dei Prodotti del Gruppo
              </h2>
              <p className="mb-4">
                Per i prodotti proprietari sviluppati e gestiti da M Project S.r.l., la
                documentazione legale, privacy e di conformità dedicata è disponibile ai seguenti
                indirizzi ufficiali:
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="rounded-xl border border-slate-200 bg-[#FAFAFB] p-5">
                  <h3 className="text-sm font-semibold text-[#0F172A] mb-3">
                    CondoFAST (Software Gestionale)
                  </h3>
                  <ul className="space-y-2 text-sm">
                    <li>
                      <a
                        href={PRODUCT_LEGAL_LINKS.condofast.privacy}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-[#16375A] hover:underline"
                      >
                        Privacy Policy CondoFAST
                        <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                      </a>
                    </li>
                    {PRODUCT_LEGAL_LINKS.condofast.cookiePolicy && (
                      <li>
                        <a
                          href={PRODUCT_LEGAL_LINKS.condofast.cookiePolicy}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-[#16375A] hover:underline"
                        >
                          Cookie Policy Web App CondoFAST
                          <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                        </a>
                      </li>
                    )}
                    <li>
                      <a
                        href={PRODUCT_LEGAL_LINKS.condofast.dpa}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-[#16375A] hover:underline"
                      >
                        Accordo DPA (Art. 28 GDPR)
                        <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                      </a>
                    </li>
                    <li>
                      <a
                        href={PRODUCT_LEGAL_LINKS.condofast.security}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-[#16375A] hover:underline"
                      >
                        Sicurezza e Protezione Dati
                        <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                      </a>
                    </li>
                    <li>
                      <a
                        href={PRODUCT_LEGAL_LINKS.condofast.aiCompliance}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-[#16375A] hover:underline"
                      >
                        Conformità AI Act
                        <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                      </a>
                    </li>
                    <li>
                      <a
                        href={PRODUCT_LEGAL_LINKS.condofast.terms}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-[#16375A] hover:underline"
                      >
                        Termini di Servizio CondoFAST
                        <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                      </a>
                    </li>
                  </ul>
                </div>

                <div className="rounded-xl border border-slate-200 bg-[#FAFAFB] p-5">
                  <h3 className="text-sm font-semibold text-[#0F172A] mb-3">
                    PeakDock (E-Commerce)
                  </h3>
                  <ul className="space-y-2 text-sm">
                    <li>
                      <a
                        href={PRODUCT_LEGAL_LINKS.peakdock.privacy}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-[#16375A] hover:underline"
                      >
                        Informativa Privacy e Cookie PeakDock
                        <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                      </a>
                    </li>
                    <li>
                      <a
                        href={PRODUCT_LEGAL_LINKS.peakdock.terms}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-[#16375A] hover:underline"
                      >
                        Termini e Condizioni di Vendita
                        <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                      </a>
                    </li>
                    <li>
                      <a
                        href={PRODUCT_LEGAL_LINKS.peakdock.returns}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-[#16375A] hover:underline"
                      >
                        Diritto di Recesso e Politica Resi
                        <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                      </a>
                    </li>
                    <li>
                      <a
                        href={PRODUCT_LEGAL_LINKS.peakdock.gpsr}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-[#16375A] hover:underline"
                      >
                        Sicurezza Prodotti (GPSR UE 2023/988)
                        <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                      </a>
                    </li>
                  </ul>
                </div>
              </div>
            </section>

            <p className="mt-8 pt-6 border-t border-slate-100 text-xs text-[#64748B]">
              Ultimo aggiornamento: 11 dicembre 2026
            </p>
          </div>
        </article>
      </div>
    </main>
  );
}
