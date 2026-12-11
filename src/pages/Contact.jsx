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
import BrandVisual from '../components/BrandVisual';
import WhatsAppIcon from '../components/WhatsAppIcon';
import FaqAccordion from '../components/FaqAccordion';
import { CONTACT_INFO, buildWhatsAppUrl } from '../lib/contactConfig';
import { getAttribution } from '../lib/attribution';
import { PRODUCT_LEGAL_LINKS } from '../lib/legalLinks';
import { CONTACT_FAQS, CONTACT_SERVICES } from '../data/siteContent';

const HAS_RECAPTCHA = Boolean(import.meta.env.VITE_RECAPTCHA_SITE_KEY);
const MAX_PREFILL_SUBJECT = 140;
const MAX_PREFILL_MESSAGE = 1200;

const SERVICE_ALIASES = {
  'gestionali-cloud': 'Software Gestionale Cloud su Misura',
  'automazioni-ai': 'Automazioni & Intelligenza Artificiale',
  'app-mobile': 'Sviluppo App Mobile iOS & Android',
  'ai-discovery-geo': 'Siti Web, E-Commerce & AI Discovery',
  condofast: 'CondoFAST — Demo / Informazioni',
};

function sanitizeQueryParam(value, maxLength, allowNewlines = false) {
  if (typeof value !== 'string') return '';
  const cleaned = allowNewlines
    ? value.replace(/[^\S\n\r]+/g, ' ').replace(/\r\n?/g, '\n')
    : value.replace(/\s+/g, ' ');
  return cleaned.trim().slice(0, maxLength);
}

function resolveInitialService(rawService) {
  const cleaned = sanitizeQueryParam(rawService, 120);
  if (!cleaned) return '';
  const exact = CONTACT_SERVICES.find(
    (srv) => srv.toLowerCase() === cleaned.toLowerCase()
  );
  if (exact) return exact;
  return SERVICE_ALIASES[cleaned.toLowerCase()] || '';
}

function ContactFormInner({
  executeRecaptcha,
  initialService,
  initialSubject,
  initialMessage,
}) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: initialSubject || '',
    service: initialService || '',
    message: initialMessage || '',
  });
  const [status, setStatus] = useState('idle');
  const [errorMessage, setErrorMessage] = useState('');

  useEffect(() => {
    setFormData((prev) => ({
      ...prev,
      service: initialService || prev.service,
      subject: initialSubject || prev.subject,
      message: initialMessage || prev.message,
    }));
  }, [initialService, initialSubject, initialMessage]);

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

  const fieldClass =
    'w-full px-4 py-3 rounded-xl border border-[#DCE4EE] bg-[#FAFAFB] focus:bg-white text-[#0F172A] text-sm placeholder:text-slate-400 focus:border-[#16375A] focus:ring-2 focus:ring-[#16375A]/15 outline-none transition-all';

  return (
    <div className="bg-white border border-[#E6EAF0] rounded-3xl p-7 sm:p-10 shadow-[0_20px_60px_-34px_rgba(22,55,90,0.14)]">
      <div className="mb-7 pb-6 border-b border-[#E6EAF0] space-y-1.5">
        <p className="text-xs font-medium uppercase tracking-[0.14em] text-[#16375A]/75">
          Scrivici
        </p>
        <h2 className="text-xl sm:text-2xl font-semibold tracking-[-0.02em] text-[#0F172A]">
          Raccontaci il tuo progetto
        </h2>
      </div>

      {status === 'success' ? (
        <div className="text-center py-12 space-y-4">
          <div className="w-14 h-14 bg-emerald-50 border border-emerald-200 text-emerald-700 rounded-full flex items-center justify-center mx-auto">
            <CheckCircle2 className="w-7 h-7" strokeWidth={1.75} />
          </div>
          <h3 className="text-2xl font-semibold text-[#0F172A]">Richiesta inviata</h3>
          <p className="text-sm sm:text-base text-[#475569] max-w-md mx-auto leading-relaxed">
            Grazie per aver contattato M Project S.r.l. Ti ricontatteremo al più presto per fissare il primo confronto conoscitivo.
          </p>
          <button
            type="button"
            onClick={() => setStatus('idle')}
            className="mt-2 inline-flex items-center justify-center bg-[#16375A] hover:bg-[#112C4A] text-white font-medium px-6 py-3 rounded-full transition-colors text-sm cursor-pointer"
          >
            Invia un’altra richiesta
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-[#0F172A] mb-1.5">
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
                className={fieldClass}
              />
            </div>
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-[#0F172A] mb-1.5">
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
                className={fieldClass}
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="phone" className="block text-sm font-medium text-[#0F172A] mb-1.5">
                Telefono / WhatsApp (opzionale)
              </label>
              <input
                type="tel"
                id="phone"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                placeholder="+39 333 123 4567"
                className={fieldClass}
              />
            </div>
            <div>
              <label htmlFor="service" className="block text-sm font-medium text-[#0F172A] mb-1.5">
                Ambito di Interesse
              </label>
              <select
                id="service"
                name="service"
                value={formData.service}
                onChange={handleChange}
                className={fieldClass}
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
            <label htmlFor="subject" className="block text-sm font-medium text-[#0F172A] mb-1.5">
              Oggetto
            </label>
            <input
              type="text"
              id="subject"
              name="subject"
              value={formData.subject}
              onChange={handleChange}
              placeholder="Es. Gestionale cloud, automazione documenti, app mobile, demo CondoFAST"
              className={fieldClass}
            />
          </div>

          <div>
            <label htmlFor="message" className="block text-sm font-medium text-[#0F172A] mb-1.5">
              Dettagli del Progetto *
            </label>
            <textarea
              id="message"
              name="message"
              required
              rows="5"
              value={formData.message}
              onChange={handleChange}
              placeholder="Raccontaci brevemente obiettivi, team coinvolto ed eventuali strumenti già in uso..."
              className={`${fieldClass} resize-y`}
            />
          </div>

          <div className="flex items-start gap-2.5 pt-1">
            <input
              id="privacy"
              type="checkbox"
              required
              className="mt-1 h-4 w-4 rounded border-slate-300 text-[#16375A] focus:ring-[#16375A]"
            />
            <label htmlFor="privacy" className="text-xs sm:text-sm text-[#475569] leading-relaxed">
              Ho letto la{' '}
              <Link
                to={PRODUCT_LEGAL_LINKS.mproject.privacy}
                className="text-[#16375A] font-medium underline underline-offset-2"
              >
                Privacy Policy
              </Link>{' '}
              e prendo atto del trattamento dei dati ai fini della gestione della mia richiesta.
            </label>
          </div>

          {status === 'error' && (
            <div
              role="alert"
              className="p-4 rounded-xl bg-red-50 border border-red-200 text-[#B91C1C] text-sm"
            >
              {errorMessage}
            </div>
          )}

          <button
            type="submit"
            disabled={status === 'loading'}
            className="w-full bg-[#16375A] hover:bg-[#112C4A] disabled:bg-slate-400 text-white font-medium py-3.5 px-6 rounded-full transition-colors text-base cursor-pointer"
          >
            {status === 'loading' ? 'Invio in corso...' : 'Invia Richiesta'}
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

function RecaptchaContactForm({ initialService, initialSubject, initialMessage }) {
  const { executeRecaptcha } = useGoogleReCaptcha();
  return (
    <ContactFormInner
      executeRecaptcha={executeRecaptcha}
      initialService={initialService}
      initialSubject={initialSubject}
      initialMessage={initialMessage}
    />
  );
}

export default function Contact() {
  const [searchParams] = useSearchParams();
  const initialService = resolveInitialService(searchParams.get('servizio'));
  const initialSubject = sanitizeQueryParam(searchParams.get('oggetto'), MAX_PREFILL_SUBJECT);
  const initialMessage = sanitizeQueryParam(
    searchParams.get('messaggio'),
    MAX_PREFILL_MESSAGE,
    true
  );

  return (
    <main id="main-content" className="flex-grow pt-16 lg:pt-[76px]">
      {/* Minimalist Header */}
      <section className="relative overflow-hidden surface-hero-glow border-b border-[#E6EAF0] py-16 sm:py-20 lg:py-24">
        <BrandVisual
          variant="backdrop"
          className="absolute inset-0 w-full h-full opacity-80"
        />

        <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
          <nav aria-label="Breadcrumb" className="mb-7">
            <ol className="flex items-center gap-1.5 text-xs text-[#64748B]">
              <li>
                <Link to="/" className="hover:text-[#16375A] transition-colors">
                  Home
                </Link>
              </li>
              <li aria-hidden="true">
                <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
              </li>
              <li aria-current="page" className="text-[#16375A] font-medium">
                Contatti
              </li>
            </ol>
          </nav>

          <div className="max-w-3xl space-y-4">
            <p className="text-xs font-medium uppercase tracking-[0.14em] text-[#16375A]/75">
              Contatti · Como, Lombardia, Italia &amp; UE
            </p>
            <h1 className="text-3xl sm:text-5xl font-semibold tracking-[-0.035em] text-[#0F172A] leading-[1.08] text-balance">
              Parliamo del tuo progetto{' '}
              <span className="text-[#16375A]">o di una demo dedicata.</span>
            </h1>
            <p className="text-base sm:text-lg text-[#475569] leading-[1.7]">
              Rispondiamo direttamente a PMI, imprese di servizi, studi professionali e amministratori di condominio. Operiamo in presenza tra Como, Lecco e Lombardia e da remoto in tutta Italia e nell’Unione Europea.
            </p>
          </div>
        </div>
      </section>

      <div className="py-16 lg:py-24 space-y-24">
        <section className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            {/* Left Direct Channels & Company Details */}
            <div className="lg:col-span-5 space-y-6">
              <div className="relative overflow-hidden surface-dark-brand text-white rounded-3xl p-7 sm:p-8 space-y-6">
                <BrandVisual
                  variant="watermark"
                  className="absolute -right-16 -bottom-16 w-[320px] h-auto opacity-55"
                />
                <div className="relative z-10 space-y-2">
                  <p className="text-xs font-medium uppercase tracking-[0.14em] text-slate-300">
                    Canale diretto
                  </p>
                  <h2 className="text-xl sm:text-2xl font-semibold tracking-[-0.02em]">
                    Un primo confronto senza impegno
                  </h2>
                  <p className="text-sm text-slate-300 leading-relaxed">
                    Call conoscitiva gratuita di 15-20 minuti per inquadrare priorità, tempi e fattibilità.
                  </p>
                </div>

                <div className="relative z-10 flex flex-col gap-3">
                  <a
                    href={buildWhatsAppUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2.5 bg-[#16A34A] hover:bg-[#15803D] text-white font-medium px-6 py-3.5 rounded-full transition-colors text-sm sm:text-base"
                  >
                    <WhatsAppIcon className="w-4 h-4" />
                    <span>Scrivici su WhatsApp</span>
                  </a>
                  <a
                    href={CONTACT_INFO.phoneHref}
                    className="inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white/15 border border-white/20 text-white font-medium px-6 py-3.5 rounded-full transition-colors text-sm"
                  >
                    <Phone className="w-4 h-4 text-slate-300" strokeWidth={1.75} />
                    <span>{CONTACT_INFO.phoneDisplay}</span>
                  </a>
                </div>
              </div>

              <div className="bg-white border border-[#E6EAF0] rounded-3xl p-7 space-y-5">
                <h2 className="text-xs font-medium uppercase tracking-[0.14em] text-[#16375A]/75">
                  Dati societari ufficiali
                </h2>
                <div className="space-y-4 text-sm text-[#475569]">
                  <div className="flex items-start gap-3">
                    <Building2 className="w-4 h-4 text-[#16375A] shrink-0 mt-1" strokeWidth={1.75} />
                    <div>
                      <p className="font-semibold text-[#0F172A]">
                        {CONTACT_INFO.companyName} — {CONTACT_INFO.legalFormNote}
                      </p>
                      <p className="text-xs text-[#64748B] mt-1 leading-relaxed">
                        C.F. e N. Iscr. {CONTACT_INFO.businessRegister}: {CONTACT_INFO.vat} · P.IVA:{' '}
                        {CONTACT_INFO.vatEu} · REA: {CONTACT_INFO.rea}
                      </p>
                      <p className="text-xs text-[#64748B] mt-0.5 leading-relaxed">
                        Capitale Sociale: {CONTACT_INFO.shareCapital}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <MapPin className="w-4 h-4 text-[#16375A] shrink-0 mt-1" strokeWidth={1.75} />
                    <div>
                      <p className="font-medium text-[#0F172A]">Sede Legale</p>
                      <p>
                        {CONTACT_INFO.addressLine1}, {CONTACT_INFO.addressLine2}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Mail className="w-4 h-4 text-[#16375A] shrink-0 mt-1" strokeWidth={1.75} />
                    <div>
                      <p className="font-medium text-[#0F172A]">Email e PEC</p>
                      <a
                        href={`mailto:${CONTACT_INFO.email}`}
                        className="text-[#16375A] font-medium hover:underline block"
                      >
                        {CONTACT_INFO.email}
                      </a>
                      <span className="text-xs text-[#64748B]">PEC: {CONTACT_INFO.pec}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Form */}
            <div className="lg:col-span-7">
              {HAS_RECAPTCHA && typeof window !== 'undefined' ? (
                <RecaptchaContactForm
                  initialService={initialService}
                  initialSubject={initialSubject}
                  initialMessage={initialMessage}
                />
              ) : (
                <ContactFormInner
                  executeRecaptcha={null}
                  initialService={initialService}
                  initialSubject={initialSubject}
                  initialMessage={initialMessage}
                />
              )}
            </div>
          </div>
        </section>

        <FaqAccordion
          items={CONTACT_FAQS}
          eyebrow="Domande frequenti"
          title="Come funziona il primo confronto"
        />
      </div>
    </main>
  );
}
