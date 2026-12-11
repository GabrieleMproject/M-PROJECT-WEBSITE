import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';

export default function PrivacyPolicy() {
  return (
    <main id="main-content" className="flex-grow pt-24 lg:pt-28 pb-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <nav aria-label="Breadcrumb" className="mb-6">
          <ol className="flex items-center gap-1.5 font-mono text-xs text-[#64748B]">
            <li>
              <Link to="/" className="hover:text-[#16375A] transition-colors">
                Home
              </Link>
            </li>
            <li aria-hidden="true">
              <ChevronRight className="w-3.5 h-3.5" />
            </li>
            <li aria-current="page" className="text-[#16375A] font-semibold">
              Privacy Policy
            </li>
          </ol>
        </nav>

        <article className="bg-white border border-slate-200 rounded-xl p-6 sm:p-10 lg:p-12">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.12em] text-[#0369A1] mb-2">
            CONFORMITÀ GDPR (UE 2016/679)
          </p>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#0F172A] mb-8">
            Privacy Policy
          </h1>

          <div className="space-y-6 text-[#475569] leading-relaxed text-sm sm:text-base">
            <p>
              Ai sensi del Regolamento (UE) 2016/679 (GDPR), questa pagina descrive le modalità di trattamento dei dati personali degli utenti che consultano il sito web di M PROJECT S.R.L.
            </p>

            <h2 className="text-xl font-bold text-[#0F172A] mt-8 mb-3">1. Titolare del Trattamento</h2>
            <p>
              Il Titolare del trattamento è <strong>M PROJECT S.R.L.</strong>
              <br />
              Sede Legale: Via Civati 23, 22031 Albavilla (CO)
              <br />
              P.IVA: IT04314510134 · REA: CO-435726
              <br />
              Email:{' '}
              <a href="mailto:info@mprojectsrl.it" className="text-[#16375A] font-semibold hover:underline">
                info@mprojectsrl.it
              </a>
              <br />
              PEC:{' '}
              <a href="mailto:infomproject@pec.it" className="text-[#16375A] font-semibold hover:underline">
                infomproject@pec.it
              </a>
            </p>

            <h2 className="text-xl font-bold text-[#0F172A] mt-8 mb-3">
              2. Tipologia di Dati Trattati e Finalità
            </h2>
            <ul className="list-disc pl-6 space-y-2">
              <li>
                <strong>Dati di navigazione:</strong> I sistemi informatici preposti al funzionamento del sito acquisiscono alcuni dati la cui trasmissione è implicita nell’uso dei protocolli di navigazione (es. indirizzi IP). Questi dati sono trattati in forma anonima a fini statistici.
              </li>
              <li>
                <strong>Dati forniti volontariamente dall’utente:</strong> Attraverso il form di “Contatto” raccogliamo Nome, Email e un eventuale messaggio. Questi dati vengono utilizzati esclusivamente per rispondere in modo mirato alla tua richiesta (Art. 6, co. 1, lett. b GDPR).
              </li>
            </ul>

            <h2 className="text-xl font-bold text-[#0F172A] mt-8 mb-3">3. Conservazione dei Dati</h2>
            <p>
              I dati personali raccolti per le richieste di contatto saranno conservati per il tempo strettamente necessario a gestire la richiesta medesima e per eventuali successivi adempimenti di legge o commerciali, qualora segua un rapporto contrattuale.
            </p>

            <h2 className="text-xl font-bold text-[#0F172A] mt-8 mb-3">
              4. DPA (Data Processing Agreement) per l’uso del software CondoFAST
            </h2>
            <p>
              Nel caso di adozione del gestionale CondoFAST da parte dello Studio (Titolare del trattamento), M PROJECT S.R.L. opera in qualità di Responsabile del Trattamento (Data Processor). Si specifica che M Project SRL opererà come responsabile anche per il trattamento dei dati dei condòmini tramite l’App Condòmini e il servizio di Voto Live qualora l’amministratore attivi lo specifico ‘Bundle Premium App’ per i propri stabili.
            </p>

            <h2 className="text-xl font-bold text-[#0F172A] mt-8 mb-3">
              5. Comunicazione a Terzi e Trasferimento
            </h2>
            <p>
              I tuoi dati non saranno diffusi né venduti a terzi. Potranno essere comunicati a soggetti esterni che operano per conto del Titolare (es. fornitori di servizi di hosting o email, come Vercel o Resend) designati come Responsabili del Trattamento. I server si trovano prevalentemente all’interno dell’Unione Europea.
            </p>

            <h2 className="text-xl font-bold text-[#0F172A] mt-8 mb-3">6. Diritti dell’Interessato</h2>
            <p>
              In ogni momento puoi esercitare i tuoi diritti (Art. 15-22 GDPR) tra cui il diritto di accedere ai tuoi dati, chiederne la rettifica, la cancellazione, la limitazione o opporti al loro trattamento. Per esercitare tali diritti puoi scrivere a <strong>info@mprojectsrl.it</strong>.
            </p>

            <p className="mt-8 pt-6 border-t border-slate-100 font-mono text-xs text-[#64748B]">
              Ultimo aggiornamento: 11/12/2026
            </p>
          </div>
        </article>
      </div>
    </main>
  );
}
