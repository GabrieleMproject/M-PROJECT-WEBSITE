import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight, ExternalLink, ShieldCheck, SlidersHorizontal } from 'lucide-react';
import { CONTACT_INFO } from '../lib/contactConfig';
import { PRODUCT_LEGAL_LINKS, openCookiePreferences } from '../lib/legalLinks';

export default function CookiePolicy() {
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
              Cookie Policy
            </li>
          </ol>
        </nav>

        <article className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-10 lg:p-12">
          <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#16375A] mb-2">
            Informativa Estesa sui Cookie · Garante Privacy
          </p>
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#0F172A] mb-3">
            Cookie Policy
          </h1>
          <p className="text-sm text-[#64748B] mb-8">
            Redatta ai sensi dell&apos;art. 122 del D.Lgs. 196/2003, del Regolamento (UE) 2016/679
            (GDPR) e delle Linee Guida del Garante per la protezione dei dati personali del 10
            giugno 2021.
          </p>

          <div className="rounded-xl border border-slate-200 bg-[#FAFAFB] p-5 mb-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-start gap-3">
              <span className="inline-flex items-center justify-center w-9 h-9 rounded-lg bg-[#EEF3F8] text-[#16375A] shrink-0 mt-0.5">
                <ShieldCheck className="w-4 h-4" aria-hidden="true" />
              </span>
              <div>
                <p className="text-sm font-semibold text-[#0F172A]">
                  Sito configurato in modalità Zero-Tracker
                </p>
                <p className="text-xs sm:text-sm text-[#475569] mt-0.5">
                  Utilizziamo solo strumenti tecnici strettamente necessari. Nessun cookie di
                  profilazione, marketing o analytics comportamentale di terze parti.
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={openCookiePreferences}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#16375A] hover:bg-[#0E243D] text-white text-xs sm:text-sm font-medium px-4 py-2.5 transition-colors shrink-0 cursor-pointer"
            >
              <SlidersHorizontal className="w-3.5 h-3.5" aria-hidden="true" />
              Gestisci preferenze cookie
            </button>
          </div>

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
                2. Cosa sono i Cookie e gli Archivi Locali
              </h2>
              <p>
                I cookie sono brevi file di testo che i siti visitati inviano al browser
                dell&apos;utente, dove vengono memorizzati per essere poi ritrasmessi alle visite
                successive. Analogamente, i browser moderni mettono a disposizione archivi locali
                HTML5 (<code>localStorage</code> e <code>sessionStorage</code>) utilizzati per
                memorizzare impostazioni tecniche di interfaccia o stato della sessione.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-[#0F172A] mt-8 mb-3">
                3. Assenza di Cookie di Profilazione, Pubblicità e Font Esterni
              </h2>
              <p>
                Il sito istituzionale <strong>mprojectsrl.it</strong> adotta un&apos;architettura{' '}
                <strong>Zero-Tracker</strong> progettata per minimizzare i dati trattati:
              </p>
              <ul className="list-disc pl-6 space-y-2 mt-3">
                <li>
                  <strong>Nessun cookie di profilazione o marketing:</strong> non installiamo cookie
                  pubblicitari, sistemi di retargeting o pixel di tracciamento social.
                </li>
                <li>
                  <strong>Nessun analytics comportamentale di terze parti:</strong> non carichiamo
                  script esterni di analisi comportamentale che tracciano la navigazione tra siti
                  diversi.
                </li>
                <li>
                  <strong>Nessun server esterno di web font:</strong> la tipografia del sito utilizza
                  esclusivamente font di sistema locali, evitando trasferimenti automatici di
                  indirizzi IP verso server di terze parti.
                </li>
              </ul>
              <p className="mt-3">
                In conformità alle Linee Guida del Garante Privacy del 10 giugno 2021, per gli
                strumenti esclusivamente tecnici non è richiesto il consenso preventivo
                dell&apos;utente, fermo restando l&apos;obbligo di informativa trasparente e
                accessibile.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-[#0F172A] mt-8 mb-3">
                4. Strumenti Tecnici e Archivi Locali Utilizzati
              </h2>
              <p className="mb-4">
                Di seguito l&apos;elenco completo delle chiavi tecniche di prima parte memorizzate
                nel browser durante la consultazione di <strong>mprojectsrl.it</strong>:
              </p>

              <div className="overflow-x-auto rounded-xl border border-slate-200">
                <table className="w-full text-left border-collapse text-xs sm:text-sm">
                  <thead>
                    <tr className="bg-[#FAFAFB] border-b border-slate-200 text-[#0F172A]">
                      <th scope="col" className="py-3 px-4 font-semibold">
                        Nome chiave
                      </th>
                      <th scope="col" className="py-3 px-4 font-semibold">
                        Tipologia
                      </th>
                      <th scope="col" className="py-3 px-4 font-semibold">
                        Titolare
                      </th>
                      <th scope="col" className="py-3 px-4 font-semibold">
                        Finalità e durata
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200 bg-white">
                    <tr>
                      <td className="py-3 px-4 font-medium text-[#0F172A] whitespace-nowrap">
                        <code>mproject_cookie_prefs_v2</code>
                      </td>
                      <td className="py-3 px-4">Tecnico (localStorage)</td>
                      <td className="py-3 px-4">M Project S.r.l. (Prima parte)</td>
                      <td className="py-3 px-4">
                        Registra la presa visione dell&apos;informativa e la scelta sui cookie
                        tecnici per evitare la riproposizione del banner a ogni visita. Durata:
                        persistente fino a cancellazione manuale dai dati del browser.
                      </td>
                    </tr>
                    <tr>
                      <td className="py-3 px-4 font-medium text-[#0F172A] whitespace-nowrap">
                        <code>mproject_attribution_v1</code>
                      </td>
                      <td className="py-3 px-4">Tecnico di sessione (sessionStorage)</td>
                      <td className="py-3 px-4">M Project S.r.l. (Prima parte)</td>
                      <td className="py-3 px-4">
                        Memorizza localmente nella sola scheda corrente il canale di ingresso (es.
                        pagina di arrivo o parametro URL esplicito) per contestualizzare un
                        eventuale invio volontario del modulo contatti. Nessun tracciamento
                        cross-site. Durata: cancellazione automatica alla chiusura della scheda.
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-[#0F172A] mt-8 mb-3">
                5. Sicurezza Anti-Spam sul Modulo Contatti (Google reCAPTCHA v3)
              </h2>
              <p>
                Per prevenire abusi automatizzati e invii di spam attraverso il modulo presente
                nella pagina Contatti, il sito può attivare il servizio di protezione tecnica{' '}
                <strong>Google reCAPTCHA v3</strong> (fornito da Google Ireland Limited / Google
                LLC). Tale strumento opera esclusivamente per finalità di sicurezza del modulo e
                distinzione tra utenti reali e bot automatizzati, sulla base del legittimo interesse
                del Titolare (Art. 6, par. 1, lett. f GDPR). Quando attivo, il trattamento tecnico
                svolto da Google è disciplinato dalle{' '}
                <a
                  href="https://policies.google.com/privacy"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#16375A] font-medium underline underline-offset-2 hover:text-[#0E243D]"
                >
                  Norme sulla privacy di Google
                </a>{' '}
                e dai{' '}
                <a
                  href="https://policies.google.com/terms"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#16375A] font-medium underline underline-offset-2 hover:text-[#0E243D]"
                >
                  Termini di servizio di Google
                </a>
                .
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-[#0F172A] mt-8 mb-3">
                6. Gestione delle Preferenze e Impostazioni del Browser
              </h2>
              <p>
                Puoi riaprire in qualunque momento il pannello informativo sulle preferenze cookie
                utilizzando il pulsante dedicato presente in questa pagina o il collegamento{' '}
                <strong>Preferenze Cookie</strong> nel footer del sito.
              </p>
              <div className="mt-4 mb-4">
                <button
                  type="button"
                  onClick={openCookiePreferences}
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-[#FAFAFB] hover:bg-slate-100 text-[#0F172A] text-sm font-medium px-4 py-2.5 transition-colors cursor-pointer"
                >
                  <SlidersHorizontal className="w-4 h-4 text-[#16375A]" aria-hidden="true" />
                  Apri Preferenze Cookie
                </button>
              </div>
              <p>
                È inoltre possibile gestire o rimuovere cookie e dati dei siti direttamente dalle
                impostazioni del proprio browser. La disabilitazione completa dello storage locale
                potrebbe impedire il salvataggio delle preferenze del banner o il corretto invio del
                modulo contatti:
              </p>
              <ul className="list-disc pl-6 space-y-1.5 mt-3">
                <li>
                  <a
                    href="https://support.google.com/chrome/answer/95647"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#16375A] font-medium hover:underline"
                  >
                    Google Chrome
                  </a>
                </li>
                <li>
                  <a
                    href="https://support.apple.com/it-it/guide/safari/sfri11471/mac"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#16375A] font-medium hover:underline"
                  >
                    Apple Safari
                  </a>
                </li>
                <li>
                  <a
                    href="https://support.mozilla.org/it/kb/protezione-antitracciamento-avanzata-firefox-desktop"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#16375A] font-medium hover:underline"
                  >
                    Mozilla Firefox
                  </a>
                </li>
                <li>
                  <a
                    href="https://support.microsoft.com/it-it/microsoft-edge/eliminare-i-cookie-in-microsoft-edge-63947406-40ac-c3b8-57b9-2a946a29ae09"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#16375A] font-medium hover:underline"
                  >
                    Microsoft Edge
                  </a>
                </li>
              </ul>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-[#0F172A] mt-8 mb-3">
                7. Informative Cookie e Privacy dei Prodotti del Gruppo
              </h2>
              <p className="mb-4">
                Ciascun prodotto proprietario di M Project S.r.l. ospitato su dominio dedicato
                dispone della propria informativa specifica:
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="rounded-xl border border-slate-200 bg-[#FAFAFB] p-5">
                  <h3 className="text-sm font-semibold text-[#0F172A] mb-3">CondoFAST</h3>
                  <ul className="space-y-2 text-sm">
                    {PRODUCT_LEGAL_LINKS.condofast.cookiePolicy && (
                      <li>
                        <a
                          href={PRODUCT_LEGAL_LINKS.condofast.cookiePolicy}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-[#16375A] hover:underline"
                        >
                          Cookie Policy (Web App condofast.app)
                          <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                        </a>
                      </li>
                    )}
                    <li>
                      <a
                        href={PRODUCT_LEGAL_LINKS.condofast.privacy}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-[#16375A] hover:underline"
                      >
                        Privacy Policy (condofast.it)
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
                  </ul>
                </div>

                <div className="rounded-xl border border-slate-200 bg-[#FAFAFB] p-5">
                  <h3 className="text-sm font-semibold text-[#0F172A] mb-3">PeakDock</h3>
                  <ul className="space-y-2 text-sm">
                    <li>
                      <a
                        href={PRODUCT_LEGAL_LINKS.peakdock.privacy}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-[#16375A] hover:underline"
                      >
                        Informativa Privacy e Cookie (peakdock.it)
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
                        href={PRODUCT_LEGAL_LINKS.peakdock.gpsr}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-[#16375A] hover:underline"
                      >
                        Sicurezza Prodotti (GPSR)
                        <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                      </a>
                    </li>
                  </ul>
                </div>
              </div>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-[#0F172A] mt-8 mb-3">
                8. Ulteriori Informazioni e Diritti dell&apos;Interessato
              </h2>
              <p>
                Per tutti i dettagli sul trattamento dei dati personali, sui tempi di conservazione,
                sull&apos;esercizio dei diritti previsti dagli artt. 15–22 GDPR e sul diritto di
                reclamo al{' '}
                <a
                  href="https://www.garanteprivacy.it"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#16375A] font-medium hover:underline"
                >
                  Garante per la protezione dei dati personali
                </a>
                , consulta la nostra{' '}
                <Link
                  to={PRODUCT_LEGAL_LINKS.mproject.privacy}
                  className="text-[#16375A] font-medium underline underline-offset-2 hover:text-[#0E243D]"
                >
                  Privacy Policy
                </Link>
                .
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
