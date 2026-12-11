import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight, ExternalLink } from 'lucide-react';
import { CONTACT_INFO } from '../lib/contactConfig';
import { PRODUCT_LEGAL_LINKS } from '../lib/legalLinks';

export default function TermsAndConditions() {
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
              Termini e Condizioni
            </li>
          </ol>
        </nav>

        <article className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-10 lg:p-12">
          <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#16375A] mb-2">
            Condizioni Generali d&apos;Uso
          </p>
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#0F172A] mb-3">
            Termini e Condizioni
          </h1>
          <p className="text-sm text-[#64748B] mb-8">
            Le presenti Condizioni Generali disciplinano l&apos;accesso e l&apos;utilizzo del sito
            istituzionale <strong>mprojectsrl.it</strong> gestito da M PROJECT S.R.L.
          </p>

          <div className="space-y-6 text-[#475569] leading-relaxed text-sm sm:text-base">
            <section>
              <h2 className="text-xl font-semibold text-[#0F172A] mt-8 mb-3">
                1. Identificazione del Gestore e Ambito di Applicazione
              </h2>
              <p className="mb-4">
                Il sito web <strong>mprojectsrl.it</strong> è di proprietà ed è gestito da:
              </p>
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
              <p className="mt-4">
                Accedendo e navigando sul sito, l&apos;utente accetta le presenti condizioni. La
                fornitura di servizi di sviluppo software su misura o l&apos;acquisto e la licenza
                dei prodotti proprietari sono regolati da specifici contratti scritti o dalle
                condizioni dedicate pubblicate sui rispettivi domini di prodotto.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-[#0F172A] mt-8 mb-3">
                2. Proprietà Intellettuale
              </h2>
              <p>
                Tutti i contenuti presenti sul sito (testi, marchi, segni distintivi inclusi M
                Project, CondoFAST e PeakDock, elementi grafici, loghi, codice sorgente, layout e
                documentazione) sono di proprietà esclusiva di M PROJECT S.R.L. o dei rispettivi
                aventi diritto e sono protetti dalla normativa nazionale ed europea sul diritto
                d&apos;autore e sulla proprietà industriale. Ne è vietata qualsiasi riproduzione,
                modifica, distribuzione o utilizzo commerciale senza espresso consenso scritto del
                titolare.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-[#0F172A] mt-8 mb-3">
                3. Utilizzo Lecito del Sito
              </h2>
              <p>
                L&apos;utente si impegna a utilizzare il sito esclusivamente per scopi leciti e nel
                rispetto delle norme vigenti. È espressamente vietato:
              </p>
              <ul className="list-disc pl-6 space-y-2 mt-3">
                <li>
                  impiegare il sito con modalità idonee a comprometterne la sicurezza, la
                  disponibilità o le prestazioni infrastrutturali;
                </li>
                <li>
                  inviare comunicazioni commerciali non richieste (spam), contenuti illeciti o
                  richieste automatizzate tramite il modulo di contatto;
                </li>
                <li>
                  eseguire attività di estrazione sistematica o copia massiva dei contenuti del sito
                  in violazione dei diritti di proprietà intellettuale di M PROJECT S.R.L.
                </li>
              </ul>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-[#0F172A] mt-8 mb-3">
                4. Limitazione di Responsabilità
              </h2>
              <p>
                M PROJECT S.R.L. cura con attenzione l&apos;aggiornamento e l&apos;accuratezza delle
                informazioni pubblicate sul sito, che hanno carattere meramente informativo e non
                costituiscono offerta vincolante al pubblico. Nei limiti consentiti dalla legge, M
                PROJECT S.R.L. non è responsabile per eventuali interruzioni temporanee del servizio
                o per danni indiretti derivanti dall&apos;accesso o dall&apos;impossibilità di
                accesso al sito.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-[#0F172A] mt-8 mb-3">
                5. Collegamenti a Siti di Terze Parti
              </h2>
              <p>
                Il sito può contenere collegamenti verso siti web o servizi gestiti da terze parti
                (es. store applicativi o canali di messaggistica). M PROJECT S.R.L. non esercita
                controllo su tali siti esterni e non assume alcuna responsabilità in merito ai loro
                contenuti, disponibilità o informative sul trattamento dei dati.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-[#0F172A] mt-8 mb-3">
                6. Clausola di Condizione Infrastrutturale (CondoFAST)
              </h2>
              <p>
                I piani in abbonamento &ldquo;Cloud Integrato&rdquo; per il software gestionale{' '}
                <strong>CondoFAST</strong> (agevolati a partire da 19,90 €/mese) sono erogati a
                condizione che l&apos;amministratore attivi i servizi di compliance e infrastruttura
                digitale (&ldquo;Bundle Compliance Base&rdquo; o &ldquo;Bundle Premium App&rdquo;) su
                ciascun condominio gestito all&apos;interno della piattaforma. In caso di mancata
                adozione dell&apos;infrastruttura sui condomìni, lo Studio sarà tenuto alla
                sottoscrizione della Licenza Standard a prezzo pieno o alla disattivazione del
                servizio, secondo quanto disciplinato nei{' '}
                <a
                  href={PRODUCT_LEGAL_LINKS.condofast.terms}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#16375A] font-medium underline underline-offset-2 hover:text-[#0E243D]"
                >
                  Termini di Servizio di CondoFAST
                </a>
                .
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-[#0F172A] mt-8 mb-3">
                7. Condizioni Contrattuali dei Prodotti del Gruppo
              </h2>
              <p className="mb-4">
                Per la disciplina contrattuale completa relativa ai singoli brand proprietari di M
                Project S.r.l., fare riferimento alla documentazione ufficiale dedicata:
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="rounded-xl border border-slate-200 bg-[#FAFAFB] p-5">
                  <h3 className="text-sm font-semibold text-[#0F172A] mb-3">
                    CondoFAST (condofast.it)
                  </h3>
                  <ul className="space-y-2 text-sm">
                    <li>
                      <a
                        href={PRODUCT_LEGAL_LINKS.condofast.terms}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-[#16375A] hover:underline"
                      >
                        Termini di Servizio
                        <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                      </a>
                    </li>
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
                        href={PRODUCT_LEGAL_LINKS.condofast.pricing}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-[#16375A] hover:underline"
                      >
                        Piani e Listino CondoFAST
                        <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                      </a>
                    </li>
                  </ul>
                </div>

                <div className="rounded-xl border border-slate-200 bg-[#FAFAFB] p-5">
                  <h3 className="text-sm font-semibold text-[#0F172A] mb-3">
                    PeakDock (peakdock.it)
                  </h3>
                  <ul className="space-y-2 text-sm">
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
                    <li>
                      <a
                        href={PRODUCT_LEGAL_LINKS.peakdock.privacy}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-[#16375A] hover:underline"
                      >
                        Informativa Privacy e Cookie
                        <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                      </a>
                    </li>
                  </ul>
                </div>
              </div>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-[#0F172A] mt-8 mb-3">
                8. Trattamento dei Dati Personali e Cookie
              </h2>
              <p>
                Le modalità di trattamento dei dati personali e l&apos;utilizzo degli strumenti
                tecnici del sito sono descritti nella{' '}
                <Link
                  to={PRODUCT_LEGAL_LINKS.mproject.privacy}
                  className="text-[#16375A] font-medium underline underline-offset-2 hover:text-[#0E243D]"
                >
                  Privacy Policy
                </Link>{' '}
                e nella{' '}
                <Link
                  to={PRODUCT_LEGAL_LINKS.mproject.cookies}
                  className="text-[#16375A] font-medium underline underline-offset-2 hover:text-[#0E243D]"
                >
                  Cookie Policy
                </Link>
                .
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-[#0F172A] mt-8 mb-3">
                9. Legge Applicabile e Foro Competente
              </h2>
              <p>
                I presenti Termini e Condizioni sono regolati dalla legge italiana. Per qualsiasi
                controversia derivante dall&apos;interpretazione o dall&apos;utilizzo del sito sarà
                competente in via esclusiva il <strong>Foro di Como</strong>, fatte salve eventuali
                norme inderogabili di legge a tutela dei consumatori ove applicabili.
              </p>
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
