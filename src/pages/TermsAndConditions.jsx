import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';

export default function TermsAndConditions() {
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
              Termini e Condizioni
            </li>
          </ol>
        </nav>

        <article className="bg-white border border-slate-200 rounded-xl p-6 sm:p-10 lg:p-12">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.12em] text-[#0369A1] mb-2">
            CONDIZIONI GENERALI D’USO
          </p>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#0F172A] mb-8">
            Termini e Condizioni
          </h1>

          <div className="space-y-6 text-[#475569] leading-relaxed text-sm sm:text-base">
            <p>
              Le presenti Condizioni d’Uso disciplinano l’accesso e l’utilizzo del sito web di M PROJECT S.R.L. Accedendo al sito, l’utente accetta i termini qui riportati.
            </p>

            <h2 className="text-xl font-bold text-[#0F172A] mt-8 mb-3">1. Proprietà Intellettuale</h2>
            <p>
              Tutti i contenuti presenti sul sito (testi, grafiche, loghi, software, ecc.) sono di proprietà esclusiva di M PROJECT S.R.L. o dei rispettivi licenzianti e sono protetti dalle leggi vigenti sul diritto d’autore e sulla proprietà intellettuale. Ne è vietata la riproduzione, totale o parziale, senza il nostro esplicito consenso scritto.
            </p>

            <h2 className="text-xl font-bold text-[#0F172A] mt-8 mb-3">2. Utilizzo del Sito</h2>
            <p>L’utente si impegna a utilizzare il sito esclusivamente per scopi leciti. È severamente vietato:</p>
            <ul className="list-disc pl-6 space-y-2">
              <li>
                Usare il sito in modo che causi, o possa causare, danni al sito stesso o una limitazione dell’accesso.
              </li>
              <li>
                Inviare comunicazioni commerciali non richieste (spam) attraverso i nostri form di contatto.
              </li>
              <li>
                Raccogliere dati in modo sistematico (scraping, data mining) senza il nostro consenso.
              </li>
            </ul>

            <h2 className="text-xl font-bold text-[#0F172A] mt-8 mb-3">
              3. Limitazione di Responsabilità
            </h2>
            <p>
              M PROJECT S.R.L. si impegna a mantenere le informazioni sul sito accurate e aggiornate, ma non fornisce alcuna garanzia, esplicita o implicita, sulla loro completezza o precisione. Non saremo responsabili per eventuali danni diretti o indiretti derivanti dall’utilizzo del sito.
            </p>

            <h2 className="text-xl font-bold text-[#0F172A] mt-8 mb-3">4. Siti di Terze Parti</h2>
            <p>
              Il nostro sito potrebbe contenere link a siti web di terzi. M PROJECT S.R.L. non ha alcun controllo su tali siti e non si assume alcuna responsabilità per i loro contenuti o per le rispettive policy sulla privacy.
            </p>

            <h2 className="text-xl font-bold text-[#0F172A] mt-8 mb-3">
              5. Clausola di Condizione Infrastrutturale (CondoFAST)
            </h2>
            <p>
              I piani in abbonamento “Cloud Integrato” per il software CondoFAST (agevolati a partire da 19,90€/mese) sono erogati a condizione che l’amministratore attivi i servizi di compliance e infrastruttura digitale (“Bundle Compliance Base” o “Bundle Premium App”) su ciascun condominio gestito all’interno della piattaforma. In caso di mancata adozione dell’infrastruttura sui condomìni, lo Studio sarà tenuto alla sottoscrizione della Licenza Standard a prezzo pieno o alla disattivazione del servizio.
            </p>

            <h2 className="text-xl font-bold text-[#0F172A] mt-8 mb-3">
              6. Legge Applicabile e Foro Competente
            </h2>
            <p>
              I presenti Termini e Condizioni sono regolati dalla legge italiana. Per qualsiasi controversia derivante dall’utilizzo del sito sarà competente in via esclusiva il Foro di Como.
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
