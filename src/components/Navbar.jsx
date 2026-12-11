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
    <header className="fixed top-0 inset-x-0 z-50 bg-white/95 backdrop-blur-sm border-b border-slate-200">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[60] focus:px-4 focus:py-2 focus:bg-[#16375A] focus:text-white focus:rounded-lg focus:text-sm focus:font-semibold"
      >
        Vai al contenuto principale
      </a>

      <nav
        aria-label="Navigazione principale"
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 lg:h-[72px] flex items-center justify-between gap-4"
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

        {/* Desktop Nav */}
        <div className="hidden lg:flex items-center gap-7">
          <div className="relative" ref={dropdownRef}>
            <button
              type="button"
              aria-expanded={servicesOpen}
              aria-controls={dropdownId}
              onClick={() => setServicesOpen((prev) => !prev)}
              className={`inline-flex items-center gap-1.5 text-sm font-semibold transition-colors py-2 ${
                isServiceActive || servicesOpen
                  ? 'text-[#16375A]'
                  : 'text-[#475569] hover:text-[#16375A]'
              }`}
            >
              <span>Servizi</span>
              <ChevronDown
                className={`w-4 h-4 transition-transform duration-200 ${
                  servicesOpen ? 'rotate-180 text-[#2563EB]' : ''
                }`}
                strokeWidth={1.75}
              />
            </button>

            {servicesOpen && (
              <div
                id={dropdownId}
                className="absolute left-0 top-full mt-2 w-[480px] bg-white border border-slate-200 rounded-xl shadow-lg p-2.5 grid gap-1"
              >
                {SERVICES_LIST.map((service) => {
                  const Icon = SERVICE_ICONS[service.iconName] || Layers;
                  const active = location.pathname === service.path;
                  return (
                    <Link
                      key={service.slug}
                      to={service.path}
                      className={`flex items-start gap-3.5 p-3 rounded-lg transition-colors ${
                        active
                          ? 'bg-[#EFF6FF] border border-blue-200/80'
                          : 'hover:bg-slate-50 border border-transparent'
                      }`}
                    >
                      <div className="w-9 h-9 rounded-lg bg-slate-100 border border-slate-200 text-[#16375A] flex items-center justify-center shrink-0 mt-0.5">
                        <Icon className="w-4 h-4" strokeWidth={1.75} />
                      </div>
                      <div className="min-w-0">
                        <div className="flex items-center gap-2">
                          <span className="font-mono text-[11px] font-semibold text-[#0284C7]">
                            {service.code}
                          </span>
                          <span className="text-sm font-bold text-[#0F172A]">
                            {service.navTitle}
                          </span>
                        </div>
                        <p className="text-xs text-[#475569] mt-0.5 leading-snug">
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
            to="/metodo"
            className={`text-sm font-semibold transition-colors ${
              location.pathname === '/metodo'
                ? 'text-[#16375A]'
                : 'text-[#475569] hover:text-[#16375A]'
            }`}
          >
            Metodo
          </Link>

          <Link
            to="/condofast"
            className={`text-sm font-semibold transition-colors ${
              location.pathname === '/condofast'
                ? 'text-[#16375A]'
                : 'text-[#475569] hover:text-[#16375A]'
            }`}
          >
            CondoFAST
          </Link>

          <a
            href="https://www.peakdock.it"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-sm font-semibold text-[#475569] hover:text-[#16375A] transition-colors"
          >
            <span>PeakDock</span>
            <ArrowUpRight className="w-3.5 h-3.5 text-slate-400" strokeWidth={1.75} />
          </a>
        </div>

        {/* Desktop CTAs */}
        <div className="hidden lg:flex items-center gap-2.5">
          <a
            href={buildWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Scrivici su WhatsApp"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#15803D] bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 px-3.5 py-2 rounded-lg transition-colors"
          >
            <WhatsAppIcon className="w-4 h-4 shrink-0" />
            <span>WhatsApp</span>
          </a>
          <Link
            to="/contact"
            className="inline-flex items-center justify-center text-sm font-semibold text-white bg-[#16375A] hover:bg-[#1E4976] px-4 py-2 rounded-lg transition-colors"
          >
            Richiedi Analisi
          </Link>
        </div>

        {/* Mobile Actions */}
        <div className="flex lg:hidden items-center gap-2">
          <a
            href={buildWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Scrivici su WhatsApp"
            className="inline-flex items-center justify-center w-11 h-11 rounded-lg bg-emerald-50 border border-emerald-200 text-[#15803D] hover:bg-emerald-100 transition-colors"
          >
            <WhatsAppIcon className="w-5 h-5" />
          </a>
          <button
            type="button"
            aria-expanded={mobileOpen}
            aria-controls={drawerId}
            aria-label={mobileOpen ? 'Chiudi menu di navigazione' : 'Apri menu di navigazione'}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex items-center justify-center w-11 h-11 rounded-lg border border-slate-200 bg-white text-[#16375A] hover:bg-slate-50 transition-colors"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </nav>
    </header>

      {/* Mobile Drawer (outside header so backdrop-blur does not trap fixed positioning) */}
      {mobileOpen && (
        <div
          id={drawerId}
          role="dialog"
          aria-modal="true"
          aria-label="Menu di navigazione mobile"
          className="lg:hidden fixed inset-x-0 top-16 bottom-0 z-50 bg-white border-t border-slate-200 overflow-y-auto"
        >
          <div className="px-4 py-6 space-y-6 pb-10">
            <div>
              <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[#64748B] px-2 mb-2">
                Servizi B2B su Misura
              </p>
              <div className="grid gap-1.5">
                {SERVICES_LIST.map((service) => {
                  const Icon = SERVICE_ICONS[service.iconName] || Layers;
                  return (
                    <Link
                      key={service.slug}
                      to={service.path}
                      className="flex items-center gap-3 p-3 rounded-lg border border-slate-200/80 bg-slate-50/70 hover:bg-[#EFF6FF] transition-colors"
                    >
                      <div className="w-9 h-9 rounded-lg bg-white border border-slate-200 text-[#16375A] flex items-center justify-center shrink-0">
                        <Icon className="w-4 h-4" strokeWidth={1.75} />
                      </div>
                      <div className="min-w-0">
                        <div className="text-sm font-bold text-[#0F172A]">{service.navTitle}</div>
                        <div className="text-xs text-[#475569]">{service.navSubtitle}</div>
                      </div>
                    </Link>
                  );
                })}
              </div>
            </div>

            <div className="border-t border-slate-200 pt-5 grid gap-1">
              <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[#64748B] px-2 mb-1">
                Ingegneria &amp; Prodotti
              </p>
              <Link
                to="/metodo"
                className="flex items-center justify-between px-3 py-3 rounded-lg text-base font-semibold text-[#0F172A] hover:bg-slate-50"
              >
                <span>Metodo Ingegneristico</span>
                <span className="font-mono text-xs text-[#0284C7]">L0 / HITL</span>
              </Link>
              <Link
                to="/condofast"
                className="flex items-center justify-between px-3 py-3 rounded-lg text-base font-semibold text-[#0F172A] hover:bg-slate-50"
              >
                <span>CondoFAST (SaaS B2B)</span>
                <span className="font-mono text-xs text-[#64748B]">Scheda</span>
              </Link>
              <a
                href="https://www.peakdock.it"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between px-3 py-3 rounded-lg text-base font-semibold text-[#0F172A] hover:bg-slate-50"
              >
                <span>PeakDock (E-Commerce 3D)</span>
                <ArrowUpRight className="w-4 h-4 text-slate-400" />
              </a>
            </div>

            <div className="border-t border-slate-200 pt-5 grid gap-2.5">
              <Link
                to="/contact"
                className="w-full inline-flex items-center justify-center bg-[#16375A] hover:bg-[#1E4976] text-white font-semibold py-3.5 px-4 rounded-lg transition-colors"
              >
                Richiedi una Consulenza
              </Link>
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 bg-[#16A34A] hover:bg-[#15803D] text-white font-semibold py-3.5 px-4 rounded-lg transition-colors"
              >
                <WhatsAppIcon className="w-5 h-5" />
                <span>Scrivici su WhatsApp</span>
              </a>
              <a
                href={CONTACT_INFO.phoneHref}
                className="w-full inline-flex items-center justify-center gap-2 bg-slate-100 hover:bg-slate-200 text-[#0F172A] font-semibold py-3 px-4 rounded-lg transition-colors text-sm"
              >
                <Phone className="w-4 h-4 text-[#16375A]" />
                <span>Chiama {CONTACT_INFO.phoneDisplay}</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
