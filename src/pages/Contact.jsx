import React, { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { useGoogleReCaptcha } from 'react-google-recaptcha-v3';
import {
  Building2,
  CheckCircle2,
  ChevronRight,
  Mail,
  MapPin,
  Phone,
} from 'lucide-react';
import WhatsAppIcon from '../components/WhatsAppIcon';
import FaqAccordion from '../components/FaqAccordion';
import { CONTACT_INFO, buildWhatsAppUrl } from '../lib/contactConfig';
import { getAttribution } from '../lib/attribution';
import { CONTACT_FAQS, CONTACT_SERVICES } from '../data/engineeringData';

const HAS_RECAPTCHA = Boolean(import.meta.env.VITE_RECAPTCHA_SITE_KEY);

function ContactFormInner({ executeRecaptcha, initialService }) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    service: initialService || '',
    message: '',
  });
  const [status, setStatus] = useState('idle');
  const [errorMessage, setErrorMessage] = useState('');

  useEffect(() => {
    if (initialService && CONTACT_SERVICES.includes(initialService)) {
      setFormData((prev) => ({ ...prev, service: initialService }));
    }
  }, [initialService]);

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('loading');
    setErrorMessage('');

    try {
      let token = '';
      if (executeRecaptcha) {
        try {
          token = await executeRecaptcha('contact_submit');
        } catch (recaptchaErr) {
          console.warn('reCAPTCHA non disponibile:', recaptchaErr);
        }
      }

      const attribution = getAttribution();

      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ ...formData, attribution, recaptchaToken: token }),
      });

      let data = {};
      const contentType = response.headers.get('content-type');
      if (contentType && contentType.includes('application/json')) {
        data = await response.json();
      }

      if (!response.ok) {
        throw new Error(
          data.error || "Si è verificato un errore sul server durante l'invio. Riprova più tardi."
        );
      }

      setStatus('success');
      setFormData({ name: '', email: '', phone: '', subject: '', service: '', message: '' });
    } catch (error) {
      setStatus('error');
      setErrorMessage(error.message || 'Errore di connessione. Controlla la tua rete e riprova.');
    }
  };

  return (
    <div className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 lg:p-10">
      <div className="mb-6 pb-5 border-b border-slate-100">
        <p className="font-mono text-xs font-semibold uppercase tracking-[0.12em] text-[#0369A1] mb-1">
          MODULO RICHIESTA TECNICA
        </p>
        <h2 className="text-xl sm:text-2xl font-bold text-[#0F172A]">
          Descrivi il progetto o il flusso da digitalizzare
        </h2>
      </div>

      {status === 'success' ? (
        <div className="text-center py-10 space-y-4">
          <div className="w-14 h-14 bg-emerald-50 border border-emerald-200 text-emerald-700 rounded-xl flex items-center justify-center mx-auto">
            <CheckCircle2 className="w-7 h-7" />
          </div>
          <h3 className="text-2xl font-bold text-[#0F172A]">Richiesta inviata correttamente</h3>
          <p className="text-sm sm:text-base text-[#475569] max-w-md mx-auto leading-relaxed">
            Grazie per aver contattato M Project S.r.l. Il nostro team tecnico risponderà al più presto per fissare la call conoscitiva.
          </p>
          <button
            type="button"
            onClick={() => setStatus('idle')}
            className="mt-2 inline-flex items-center justify-center bg-[#16375A] hover:bg-[#1E4976] text-white font-semibold px-6 py-3 rounded-lg transition-colors text-sm"
          >
            Invia un’altra richiesta
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="name" className="block text-sm font-semibold text-[#0F172A] mb-1.5">
                Nome e Azienda *
              </label>
              <input
                type="text"
                id="name"
                name="name"
                required
                value={formData.name}
                onChange={handleChange}
                placeholder="Nome, Cognome e Ragione Sociale"
                className="w-full px-4 py-3 rounded-lg border border-slate-300 bg-white text-[#0F172A] text-sm focus:border-[#2563EB] focus:ring-2 focus:ring-[#2563EB]/20 outline-none transition-all"
              />
            </div>
            <div>
              <label htmlFor="email" className="block text-sm font-semibold text-[#0F172A] mb-1.5">
                Email Aziendale *
              </label>
              <input
                type="email"
                id="email"
                name="email"
                required
                value={formData.email}
                onChange={handleChange}
                placeholder="nome@azienda.it"
                className="w-full px-4 py-3 rounded-lg border border-slate-300 bg-white text-[#0F172A] text-sm focus:border-[#2563EB] focus:ring-2 focus:ring-[#2563EB]/20 outline-none transition-all"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="phone" className="block text-sm font-semibold text-[#0F172A] mb-1.5">
                Telefono / WhatsApp (opzionale)
              </label>
              <input
                type="tel"
                id="phone"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                placeholder="+39 333 123 4567"
                className="w-full px-4 py-3 rounded-lg border border-slate-300 bg-white text-[#0F172A] text-sm focus:border-[#2563EB] focus:ring-2 focus:ring-[#2563EB]/20 outline-none transition-all"
              />
            </div>
            <div>
              <label htmlFor="service" className="block text-sm font-semibold text-[#0F172A] mb-1.5">
                Ambito di Interesse
              </label>
              <select
                id="service"
                name="service"
                value={formData.service}
                onChange={handleChange}
                className="w-full px-4 py-3 rounded-lg border border-slate-300 bg-white text-[#0F172A] text-sm focus:border-[#2563EB] focus:ring-2 focus:ring-[#2563EB]/20 outline-none transition-all"
              >
                <option value="">Seleziona un ambito...</option>
                {CONTACT_SERVICES.map((srv) => (
                  <option key={srv} value={srv}>
                    {srv}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label htmlFor="subject" className="block text-sm font-semibold text-[#0F172A] mb-1.5">
              Oggetto
            </label>
            <input
              type="text"
              id="subject"
              name="subject"
              value={formData.subject}
              onChange={handleChange}
              placeholder="Es. Gestionale interventi tecnici, Automazione DDT, Demo CondoFAST"
              className="w-full px-4 py-3 rounded-lg border border-slate-300 bg-white text-[#0F172A] text-sm focus:border-[#2563EB] focus:ring-2 focus:ring-[#2563EB]/20 outline-none transition-all"
            />
          </div>

          <div>
            <label htmlFor="message" className="block text-sm font-semibold text-[#0F172A] mb-1.5">
              Dettagli del Progetto *
            </label>
            <textarea
              id="message"
              name="message"
              required
              rows="5"
              value={formData.message}
              onChange={handleChange}
              placeholder="Indica processo prioritario, numero indicativo di utenti/ruoli e software già in uso..."
              className="w-full px-4 py-3 rounded-lg border border-slate-300 bg-white text-[#0F172A] text-sm focus:border-[#2563EB] focus:ring-2 focus:ring-[#2563EB]/20 outline-none transition-all resize-y"
            />
          </div>

          <div className="flex items-start gap-2.5 pt-1">
            <input
              id="privacy"
              type="checkbox"
              required
              className="mt-1 h-4 w-4 rounded border-slate-300 text-[#16375A] focus:ring-[#2563EB]"
            />
            <label htmlFor="privacy" className="text-xs sm:text-sm text-[#475569] leading-relaxed">
              Ho letto e accetto la{' '}
              <Link to="/privacy-policy" className="text-[#16375A] font-semibold underline">
                Privacy Policy
              </Link>{' '}
              e acconsento al trattamento dei dati per la gestione della mia richiesta.
            </label>
          </div>

          {status === 'error' && (
            <div
              role="alert"
              className="p-4 rounded-lg bg-red-50 border border-red-200 text-[#B91C1C] text-sm"
            >
              {errorMessage}
            </div>
          )}

          <button
            type="submit"
            disabled={status === 'loading'}
            className="w-full bg-[#16375A] hover:bg-[#1E4976] disabled:bg-slate-400 text-white font-semibold py-3.5 px-6 rounded-lg transition-colors text-base"
          >
            {status === 'loading' ? 'Invio in corso...' : 'Invia Richiesta di Analisi'}
          </button>

          {HAS_RECAPTCHA && (
            <p className="text-[11px] text-[#64748B] text-center leading-relaxed">
              Questo modulo è protetto da reCAPTCHA e si applicano le{' '}
              <a
                href="https://policies.google.com/privacy"
                target="_blank"
                rel="noopener noreferrer"
                className="underline hover:text-[#16375A]"
              >
                Norme sulla privacy
              </a>{' '}
              e i{' '}
              <a
                href="https://policies.google.com/terms"
                target="_blank"
                rel="noopener noreferrer"
                className="underline hover:text-[#16375A]"
              >
                Termini di servizio
              </a>{' '}
              di Google.
            </p>
          )}
        </form>
      )}
    </div>
  );
}

function RecaptchaContactForm({ initialService }) {
  const { executeRecaptcha } = useGoogleReCaptcha();
  return <ContactFormInner executeRecaptcha={executeRecaptcha} initialService={initialService} />;
}

export default function Contact() {
  const [searchParams] = useSearchParams();
  const initialService = searchParams.get('servizio') || '';

  return (
    <main id="main-content" className="flex-grow pt-16 lg:pt-[72px]">
      {/* Header */}
      <section className="bg-swiss-grid border-b border-slate-200 py-14 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav aria-label="Breadcrumb" className="mb-5">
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
                Contatti
              </li>
            </ol>
          </nav>

          <div className="max-w-3xl space-y-4">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.12em] text-[#0369A1]">
              ANALISI TECNICA &amp; DEMO · COMO, LOMBARDIA &amp; ITALIA
            </p>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#0F172A] leading-[1.1]">
              Contatta M Project S.r.l.{' '}
              <span className="text-[#16375A]">per un’analisi tecnica o una demo.</span>
            </h1>
            <p className="text-base sm:text-lg text-[#475569] leading-relaxed">
              Rispondiamo direttamente alle richieste di PMI, imprese di servizi, studi professionali e amministratori di condominio. Operiamo in presenza tra Como, Lecco e Lombardia e da remoto in tutta Italia e nell’Unione Europea.
            </p>
          </div>
        </div>
      </section>

      <div className="py-14 lg:py-20 space-y-20">
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left Info & Direct Channels */}
            <div className="lg:col-span-5 space-y-5">
              {/* Direct Channels Dark Card */}
              <div className="bg-[#0B1D33] bg-navy-grid border border-[#24558A] text-white rounded-xl p-6 sm:p-7 space-y-5">
                <div className="space-y-1.5">
                  <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[#38BDF8]">
                    CANALE RAPIDO
                  </p>
                  <h2 className="text-xl font-bold">Parla subito con il team tecnico</h2>
                  <p className="text-sm text-slate-300 leading-relaxed">
                    Prima call conoscitiva gratuita di 15-20 minuti per verificare la fattibilità del progetto.
                  </p>
                </div>

                <div className="flex flex-col gap-2.5">
                  <a
                    href={buildWhatsAppUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2.5 bg-[#16A34A] hover:bg-[#15803D] text-white font-semibold px-5 py-3.5 rounded-lg transition-colors text-sm sm:text-base"
                  >
                    <WhatsAppIcon className="w-5 h-5" />
                    <span>Scrivici su WhatsApp</span>
                  </a>
                  <a
                    href={CONTACT_INFO.phoneHref}
                    className="inline-flex items-center justify-center gap-2 bg-[#0F2744] hover:bg-[#16375A] border border-[#24558A] text-white font-semibold px-5 py-3 rounded-lg transition-colors text-sm"
                  >
                    <Phone className="w-4 h-4 text-[#38BDF8]" />
                    <span>Chiama {CONTACT_INFO.phoneDisplay}</span>
                  </a>
                </div>
              </div>

              {/* Official Company Data */}
              <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-4">
                <h2 className="font-mono text-xs font-semibold uppercase tracking-[0.12em] text-[#0369A1]">
                  DATI SOCIETARI UFFICIALI
                </h2>
                <div className="space-y-3.5 text-sm text-[#475569]">
                  <div className="flex items-start gap-3">
                    <Building2 className="w-4 h-4 text-[#16375A] shrink-0 mt-1" />
                    <div>
                      <p className="font-bold text-[#0F172A]">{CONTACT_INFO.companyName}</p>
                      <p className="font-mono text-xs text-[#64748B]">
                        P.IVA {CONTACT_INFO.vatEu} · REA {CONTACT_INFO.rea}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <MapPin className="w-4 h-4 text-[#16375A] shrink-0 mt-1" />
                    <div>
                      <p className="font-semibold text-[#0F172A]">Sede Legale</p>
                      <p>
                        {CONTACT_INFO.addressLine1}, {CONTACT_INFO.addressLine2}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Mail className="w-4 h-4 text-[#16375A] shrink-0 mt-1" />
                    <div>
                      <p className="font-semibold text-[#0F172A]">Email &amp; PEC</p>
                      <a
                        href={`mailto:${CONTACT_INFO.email}`}
                        className="text-[#16375A] font-semibold hover:underline block"
                      >
                        {CONTACT_INFO.email}
                      </a>
                      <span className="font-mono text-xs text-[#64748B]">
                        PEC: {CONTACT_INFO.pec}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Pre-Call Checklist */}
              <div className="bg-slate-50 border border-slate-200 rounded-xl p-6 space-y-3">
                <h2 className="font-mono text-xs font-semibold uppercase tracking-[0.12em] text-[#16375A]">
                  COSA CONDIVIDERE PER VELOCIZZARE LA VALUTAZIONE
                </h2>
                <ul className="space-y-2 text-sm text-[#475569]">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#0284C7] shrink-0 mt-0.5" />
                    <span>
                      <strong>Processo prioritario:</strong> dove si concentra oggi il lavoro manuale o il doppio inserimento.
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#0284C7] shrink-0 mt-0.5" />
                    <span>
                      <strong>Ruoli e utenti:</strong> ufficio, tecnici sul campo, committenti o clienti esterni.
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#0284C7] shrink-0 mt-0.5" />
                    <span>
                      <strong>Sistemi già in uso:</strong> fatturazione elettronica, export Excel/CSV o flussi email esistenti.
                    </span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Right Form */}
            <div className="lg:col-span-7">
              {HAS_RECAPTCHA && typeof window !== 'undefined' ? (
                <RecaptchaContactForm initialService={initialService} />
              ) : (
                <ContactFormInner executeRecaptcha={null} initialService={initialService} />
              )}
            </div>
          </div>
        </section>

        <FaqAccordion
          items={CONTACT_FAQS}
          eyebrow="DOMANDE SULLA CONSULENZA"
          title="Come funziona il primo confronto tecnico"
        />
      </div>
    </main>
  );
}
