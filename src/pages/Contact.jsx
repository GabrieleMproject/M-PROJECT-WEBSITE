import React, { useState } from 'react';
import { useGoogleReCaptcha } from 'react-google-recaptcha-v3';
import { Mail, Phone, MapPin, Building2 } from 'lucide-react';
import WhatsAppIcon from '../components/WhatsAppIcon';
import { CONTACT_INFO, buildWhatsAppUrl } from '../lib/contactConfig';
import { getAttribution } from '../lib/attribution';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    service: '',
    message: '',
  });
  const [status, setStatus] = useState('idle'); // idle, loading, success, error
  const [errorMessage, setErrorMessage] = useState('');
  const { executeRecaptcha } = useGoogleReCaptcha();

  const services = [
    'Software Gestionale Cloud su Misura',
    'Automazione & Intelligenza Artificiale (AI)',
    'CondoFAST — Demo / Informazioni',
    'Sviluppo App Mobile iOS / Android',
    'Realizzazione Sito Web / E-Commerce',
    'Altro / Richiesta Generica',
  ];

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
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
      } else {
        const text = await response.text();
        console.error('Server non-JSON response:', text);
      }

      if (!response.ok) {
        throw new Error(data.error || "Si è verificato un errore sul server durante l'invio. Riprova più tardi.");
      }

      setStatus('success');
      setFormData({ name: '', email: '', phone: '', subject: '', service: '', message: '' });
    } catch (error) {
      console.error(error);
      setStatus('error');
      setErrorMessage(error.message || 'Errore di connessione. Controlla la tua rete e riprova.');
    }
  };

  return (
    <main className="flex-grow pt-32 pb-20 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center space-y-4 mb-14">
          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight text-gray-900 leading-tight">
            Mettiamoci in <span className="text-blue-600">Contatto</span>.
          </h1>
          <p className="text-lg md:text-xl text-gray-600 font-light max-w-2xl mx-auto leading-relaxed">
            Hai un progetto software in mente o vuoi digitalizzare la tua azienda? Scrivici subito su WhatsApp, chiamaci o compila il modulo qui sotto.
          </p>
        </div>

        <div className="grid md:grid-cols-5 gap-10 items-start">
          {/* Info Side */}
          <div className="md:col-span-2 space-y-6">
            {/* Fast Contact Card */}
            <div className="bg-gradient-to-br from-slate-900 to-blue-950 text-white rounded-3xl p-8 shadow-xl space-y-5">
              <div>
                <p className="text-xs font-bold uppercase tracking-widest text-blue-300 mb-1">Canale Diretto</p>
                <h2 className="text-2xl font-bold">Risposta rapida</h2>
                <p className="text-sm text-blue-100/85 mt-1">
                  Preferisci un contatto immediato senza compilare il form?
                </p>
              </div>
              <div className="flex flex-col gap-3">
                <a
                  href={buildWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2.5 bg-[#16A34A] hover:bg-[#15803D] text-white font-semibold px-5 py-3.5 rounded-xl transition-colors shadow-md"
                >
                  <WhatsAppIcon className="w-5 h-5" />
                  <span>Scrivici su WhatsApp</span>
                </a>
                <a
                  href={CONTACT_INFO.phoneHref}
                  className="inline-flex items-center justify-center gap-2.5 bg-white/10 hover:bg-white/20 border border-white/20 text-white font-semibold px-5 py-3.5 rounded-xl transition-colors"
                >
                  <Phone className="w-4 h-4" />
                  <span>Chiama {CONTACT_INFO.phoneDisplay}</span>
                </a>
              </div>
            </div>

            {/* Company Info Card */}
            <div className="bg-white/80 backdrop-blur-md border border-gray-200/80 shadow-lg rounded-3xl p-8 space-y-6">
              <h3 className="text-xl font-bold text-gray-900">Dati Ufficiali</h3>
              <div className="space-y-5">
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-blue-600 mt-0.5 shrink-0" />
                  <div>
                    <h4 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-1">Sede Legale</h4>
                    <p className="text-gray-700 font-medium">
                      {CONTACT_INFO.addressLine1}<br />
                      {CONTACT_INFO.addressLine2}
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Building2 className="w-5 h-5 text-blue-600 mt-0.5 shrink-0" />
                  <div>
                    <h4 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-1">Dati Societari</h4>
                    <p className="text-gray-700 font-medium">P.IVA: {CONTACT_INFO.vatEu}</p>
                    <p className="text-gray-600 text-sm">REA: {CONTACT_INFO.rea}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Mail className="w-5 h-5 text-blue-600 mt-0.5 shrink-0" />
                  <div>
                    <h4 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-1">Recapiti Email</h4>
                    <p className="text-gray-700 font-medium">
                      Email:{' '}
                      <a href={`mailto:${CONTACT_INFO.email}`} className="text-blue-600 hover:underline">
                        {CONTACT_INFO.email}
                      </a>
                    </p>
                    <p className="text-gray-600 text-sm">PEC: {CONTACT_INFO.pec}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Form Side */}
          <div className="md:col-span-3">
            <div className="bg-white/85 backdrop-blur-md border border-gray-200/80 shadow-2xl rounded-3xl p-8 md:p-11 relative overflow-hidden">
              {status === 'success' ? (
                <div className="text-center py-14">
                  <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
                    <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <h3 className="text-3xl font-bold text-gray-900 mb-4">Messaggio inviato!</h3>
                  <p className="text-lg text-gray-600 font-light mb-8">
                    Grazie per averci contattato. Abbiamo ricevuto la tua richiesta e ti risponderemo al più presto.
                  </p>
                  <button
                    onClick={() => setStatus('idle')}
                    className="px-8 py-3 bg-blue-600 text-white font-medium rounded-full hover:bg-blue-700 transition-colors shadow-lg"
                  >
                    Invia un altro messaggio
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  {status === 'error' && (
                    <div className="p-4 bg-red-50 text-red-600 rounded-xl border border-red-100 text-sm font-medium">
                      {errorMessage}
                    </div>
                  )}

                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label htmlFor="name" className="text-sm font-medium text-gray-700">Nome e Cognome *</label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        required
                        autoComplete="name"
                        value={formData.name}
                        onChange={handleChange}
                        className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all outline-none"
                        placeholder="Mario Rossi"
                      />
                    </div>
                    <div className="space-y-2">
                      <label htmlFor="email" className="text-sm font-medium text-gray-700">Email *</label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        required
                        autoComplete="email"
                        value={formData.email}
                        onChange={handleChange}
                        className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all outline-none"
                        placeholder="mario@azienda.it"
                      />
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label htmlFor="phone" className="text-sm font-medium text-gray-700">Telefono / WhatsApp (opzionale)</label>
                      <input
                        type="tel"
                        id="phone"
                        name="phone"
                        autoComplete="tel"
                        value={formData.phone}
                        onChange={handleChange}
                        className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all outline-none"
                        placeholder="+39 333 123 4567"
                      />
                    </div>
                    <div className="space-y-2">
                      <label htmlFor="service" className="text-sm font-medium text-gray-700">Servizio di interesse</label>
                      <select
                        id="service"
                        name="service"
                        value={formData.service}
                        onChange={handleChange}
                        className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all outline-none cursor-pointer"
                      >
                        <option value="" disabled>Seleziona un&apos;area...</option>
                        {services.map((srv) => (
                          <option key={srv} value={srv}>{srv}</option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label htmlFor="subject" className="text-sm font-medium text-gray-700">Oggetto</label>
                    <input
                      type="text"
                      id="subject"
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all outline-none"
                      placeholder="Richiesta informazioni o preventivo..."
                    />
                  </div>

                  <div className="space-y-2">
                    <label htmlFor="message" className="text-sm font-medium text-gray-700">Messaggio *</label>
                    <textarea
                      id="message"
                      name="message"
                      required
                      rows={5}
                      value={formData.message}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all outline-none resize-none"
                      placeholder="Descrivi brevemente il tuo progetto, il settore o la tua richiesta..."
                    />
                  </div>

                  <div className="flex items-start gap-3">
                    <input
                      type="checkbox"
                      id="privacy"
                      required
                      className="mt-1 w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500 cursor-pointer"
                    />
                    <label htmlFor="privacy" className="text-sm text-gray-500 leading-relaxed cursor-pointer">
                      Dichiaro di aver letto la{' '}
                      <a href="/privacy-policy" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">
                        Privacy Policy
                      </a>{' '}
                      e acconsento al trattamento dei miei dati personali per la gestione della richiesta. *
                    </label>
                  </div>

                  <button
                    type="submit"
                    disabled={status === 'loading'}
                    className="w-full py-4 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-xl transition-all shadow-lg hover:shadow-blue-500/30 disabled:opacity-70 flex justify-center items-center gap-2"
                  >
                    {status === 'loading' ? (
                      <>
                        <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                        </svg>
                        Invio in corso...
                      </>
                    ) : (
                      'Invia Richiesta'
                    )}
                  </button>
                  <p className="text-xs text-center text-gray-400 mt-4 leading-relaxed">
                    Questo sito è protetto da reCAPTCHA e si applicano la{' '}
                    <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer" className="text-blue-500 hover:underline">
                      Privacy Policy
                    </a>{' '}
                    e i{' '}
                    <a href="https://policies.google.com/terms" target="_blank" rel="noopener noreferrer" className="text-blue-500 hover:underline">
                      Termini di Servizio
                    </a>{' '}
                    di Google.
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
