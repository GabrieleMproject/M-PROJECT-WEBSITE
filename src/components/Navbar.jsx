import React, { useEffect, useId, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  ArrowUpRight,
  ChevronDown,
  Cpu,
  Globe,
  Layers,
  Menu,
  Phone,
  Smartphone,
  X,
} from 'lucide-react';
import logo from '../assets/logo.svg';
import WhatsAppIcon from './WhatsAppIcon';
import { CONTACT_INFO, buildWhatsAppUrl } from '../lib/contactConfig';
import { PRODUCT_LEGAL_LINKS } from '../lib/legalLinks';
import { SERVICES_LIST } from '../data/servicesData';

const SERVICE_ICONS = {
  Layers,
  Cpu,
  Smartphone,
  Globe,
};

export default function Navbar() {
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const dropdownRef = useRef(null);
  const dropdownId = useId();
  const drawerId = useId();
  const location = useLocation();

  useEffect(() => {
    setServicesOpen(false);
    setMobileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setServicesOpen(false);
        setMobileOpen(false);
      }
    };
    const handlePointerDown = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setServicesOpen(false);
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    document.addEventListener('pointerdown', handlePointerDown);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('pointerdown', handlePointerDown);
    };
  }, []);

  useEffect(() => {
    if (typeof document === 'undefined') return undefined;
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const isServiceActive = location.pathname.startsWith('/servizi/');

  return (
    <>
      <header className="fixed top-0 inset-x-0 z-50 bg-white/90 backdrop-blur-md border-b border-[#E6EAF0]">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[60] focus:px-4 focus:py-2 focus:bg-[#16375A] focus:text-white focus:rounded-full focus:text-sm focus:font-medium"
        >
          Vai al contenuto principale
        </a>

        <nav
          aria-label="Navigazione principale"
          className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 h-16 lg:h-[76px] flex items-center justify-between gap-6"
        >
          <Link to="/" className="flex items-center shrink-0 hover:opacity-85 transition-opacity">
            <img
              src={logo}
              alt="M PROJECT S.R.L."
              width={158}
              height={32}
              className="h-7 lg:h-8 w-auto"
            />
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-8">
            <div className="relative" ref={dropdownRef}>
              <button
                type="button"
                aria-expanded={servicesOpen}
                aria-controls={dropdownId}
                onClick={() => setServicesOpen((prev) => !prev)}
                className={`inline-flex items-center gap-1.5 text-sm font-medium transition-colors py-2 cursor-pointer ${
                  isServiceActive || servicesOpen
                    ? 'text-[#16375A]'
                    : 'text-[#475569] hover:text-[#16375A]'
                }`}
              >
                <span>Servizi</span>
                <ChevronDown
                  className={`w-4 h-4 transition-transform duration-200 ${
                    servicesOpen ? 'rotate-180 text-[#16375A]' : 'text-slate-400'
                  }`}
                  strokeWidth={1.75}
                />
              </button>

              {servicesOpen && (
                <div
                  id={dropdownId}
                  className="absolute left-1/2 -translate-x-1/2 top-full mt-3 w-[440px] bg-white border border-[#E6EAF0] rounded-2xl shadow-[0_24px_60px_-24px_rgba(14,36,61,0.18)] p-2.5 grid gap-1"
                >
                  {SERVICES_LIST.map((service) => {
                    const Icon = SERVICE_ICONS[service.iconName] || Layers;
                    const active = location.pathname === service.path;
                    return (
                      <Link
                        key={service.slug}
                        to={service.path}
                        className={`flex items-start gap-3.5 p-3.5 rounded-xl transition-colors ${
                          active ? 'bg-[#EEF3F8]' : 'hover:bg-[#FAFAFB]'
                        }`}
                      >
                        <div className="w-9 h-9 rounded-xl bg-[#EEF3F8] text-[#16375A] flex items-center justify-center shrink-0 mt-0.5">
                          <Icon className="w-4 h-4" strokeWidth={1.75} />
                        </div>
                        <div className="min-w-0">
                          <div className="text-sm font-semibold text-[#0F172A]">
                            {service.navTitle}
                          </div>
                          <p className="text-xs text-[#64748B] mt-0.5 leading-relaxed">
                            {service.navSubtitle}
                          </p>
                        </div>
                      </Link>
                    );
                  })}
                </div>
              )}
            </div>

            <Link
              to="/condofast"
              className={`text-sm font-medium transition-colors ${
                location.pathname === '/condofast'
                  ? 'text-[#16375A]'
                  : 'text-[#475569] hover:text-[#16375A]'
              }`}
            >
              CondoFAST
            </Link>

            <a
              href={PRODUCT_LEGAL_LINKS.peakdock.site}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-sm font-medium text-[#475569] hover:text-[#16375A] transition-colors"
            >
              <span>PeakDock</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-slate-400" strokeWidth={1.75} />
            </a>
          </div>

          {/* Desktop CTAs */}
          <div className="hidden lg:flex items-center gap-3">
            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Scrivici su WhatsApp"
              className="inline-flex items-center gap-2 text-sm font-medium text-[#15803D] hover:bg-emerald-50 border border-emerald-200/80 px-4 py-2 rounded-full transition-colors"
            >
              <WhatsAppIcon className="w-4 h-4 shrink-0" />
              <span>WhatsApp</span>
            </a>
            <Link
              to="/contact"
              className="inline-flex items-center justify-center text-sm font-medium text-white bg-[#16375A] hover:bg-[#112C4A] px-5 py-2.5 rounded-full transition-colors"
            >
              Contatti
            </Link>
          </div>

          {/* Mobile Actions */}
          <div className="flex lg:hidden items-center gap-2">
            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Scrivici su WhatsApp"
              className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-emerald-50 border border-emerald-200/80 text-[#15803D] hover:bg-emerald-100 transition-colors"
            >
              <WhatsAppIcon className="w-4 h-4" />
            </a>
            <button
              type="button"
              aria-expanded={mobileOpen}
              aria-controls={drawerId}
              aria-label={mobileOpen ? 'Chiudi menu di navigazione' : 'Apri menu di navigazione'}
              onClick={() => setMobileOpen((prev) => !prev)}
              className="inline-flex items-center justify-center w-10 h-10 rounded-full border border-[#E6EAF0] bg-white text-[#16375A] hover:bg-[#FAFAFB] transition-colors"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile Drawer (kept outside header so backdrop-filter never breaks fixed positioning) */}
      {mobileOpen && (
        <div
          id={drawerId}
          role="dialog"
          aria-modal="true"
          aria-label="Menu di navigazione mobile"
          className="lg:hidden fixed inset-x-0 top-16 bottom-0 z-50 bg-white border-t border-[#E6EAF0] overflow-y-auto"
        >
          <div className="px-5 py-6 space-y-7 pb-12">
            <div>
              <p className="text-xs font-medium uppercase tracking-[0.12em] text-[#64748B] px-1 mb-3">
                Servizi
              </p>
              <div className="grid gap-2">
                {SERVICES_LIST.map((service) => {
                  const Icon = SERVICE_ICONS[service.iconName] || Layers;
                  return (
                    <Link
                      key={service.slug}
                      to={service.path}
                      className="flex items-center gap-3.5 p-3.5 rounded-2xl border border-[#E6EAF0] bg-[#FAFAFB] hover:bg-[#EEF3F8]/70 transition-colors"
                    >
                      <div className="w-9 h-9 rounded-xl bg-white border border-[#E6EAF0] text-[#16375A] flex items-center justify-center shrink-0">
                        <Icon className="w-4 h-4" strokeWidth={1.75} />
                      </div>
                      <div className="min-w-0">
                        <div className="text-sm font-semibold text-[#0F172A]">
                          {service.navTitle}
                        </div>
                        <div className="text-xs text-[#64748B]">{service.navSubtitle}</div>
                      </div>
                    </Link>
                  );
                })}
              </div>
            </div>

            <div className="border-t border-[#E6EAF0] pt-6 grid gap-1">
              <p className="text-xs font-medium uppercase tracking-[0.12em] text-[#64748B] px-1 mb-2">
                Prodotti proprietari
              </p>
              <Link
                to="/condofast"
                className="flex items-center justify-between px-3 py-3 rounded-xl text-base font-medium text-[#0F172A] hover:bg-[#FAFAFB]"
              >
                <span>CondoFAST</span>
                <span className="text-xs text-[#64748B]">Scheda</span>
              </Link>
              <a
                href={PRODUCT_LEGAL_LINKS.peakdock.site}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between px-3 py-3 rounded-xl text-base font-medium text-[#0F172A] hover:bg-[#FAFAFB]"
              >
                <span>PeakDock</span>
                <ArrowUpRight className="w-4 h-4 text-slate-400" />
              </a>
            </div>

            <div className="border-t border-[#E6EAF0] pt-6 grid gap-3">
              <Link
                to="/contact"
                className="w-full inline-flex items-center justify-center bg-[#16375A] hover:bg-[#112C4A] text-white font-medium py-3.5 px-5 rounded-full transition-colors"
              >
                Richiedi una Consulenza
              </Link>
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 bg-[#16A34A] hover:bg-[#15803D] text-white font-medium py-3.5 px-5 rounded-full transition-colors"
              >
                <WhatsAppIcon className="w-4 h-4" />
                <span>Scrivici su WhatsApp</span>
              </a>
              <a
                href={CONTACT_INFO.phoneHref}
                className="w-full inline-flex items-center justify-center gap-2 bg-[#FAFAFB] hover:bg-[#EEF3F8] border border-[#E6EAF0] text-[#0F172A] font-medium py-3 px-5 rounded-full transition-colors text-sm"
              >
                <Phone className="w-4 h-4 text-[#16375A]" strokeWidth={1.75} />
                <span>{CONTACT_INFO.phoneDisplay}</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
