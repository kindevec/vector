import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Mail, MapPin, Phone, ShieldCheck, X } from 'lucide-react';
import {
  CORPORATE_CONTACT,
  NAVIGATION_ITEMS,
  CONSULTING_LINES,
} from '../data/vectorData';
import { VectorLogo } from './VectorLogo';

interface FooterProps {
  onOpenDiagnostic: (defaultLine?: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenDiagnostic }) => {
  const [privacyOpen, setPrivacyOpen] = useState(false);

  useEffect(() => {
    if (!privacyOpen) return;
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setPrivacyOpen(false);
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [privacyOpen]);

  return (
    <footer className="relative bg-[#07142C] text-slate-300 pt-16 pb-10">
      {/* Top gold precision line matching reference design */}
      <div className="absolute top-0 left-0 right-0 h-[3px] gold-line-top" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          {/* Brand */}
          <div className="lg:col-span-4 space-y-4">
            <Link to="/" aria-label="VECTOR Inicio" className="inline-block">
              <VectorLogo variant="light" size="md" showSubtitle={true} />
            </Link>
            <p className="text-sm text-slate-400 leading-relaxed max-w-sm">
              Firma B2B especializada en consultoría estratégica, eficiencia
              operacional, gobierno corporativo y transformación empresarial para
              juntas directivas y alta gerencia.
            </p>
            <p className="text-xs text-slate-400">
              {CORPORATE_CONTACT.executiveHours}
            </p>
          </div>

          {/* Navigation */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-bold uppercase tracking-[0.18em] text-[#E2C05B] mb-4">
              Navegación
            </h3>
            <ul className="space-y-2.5 text-sm">
              {NAVIGATION_ITEMS.map((item) => (
                <li key={item.path}>
                  <Link
                    to={item.path}
                    className="hover:text-[#F0D98C] transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-bold uppercase tracking-[0.18em] text-[#E2C05B] mb-4">
              Servicios B2B
            </h3>
            <ul className="space-y-2.5 text-sm">
              {CONSULTING_LINES.map((line) => (
                <li key={line.id}>
                  <Link
                    to={`/consultoria?linea=${line.id}`}
                    className="hover:text-[#F0D98C] transition-colors"
                  >
                    {line.title}
                  </Link>
                </li>
              ))}
              <li>
                <button
                  type="button"
                  onClick={() => onOpenDiagnostic('Diagnóstico Ejecutivo 360°')}
                  className="hover:text-[#F0D98C] transition-colors text-left cursor-pointer"
                >
                  Sesión Diagnóstica C-Level
                </button>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-bold uppercase tracking-[0.18em] text-[#E2C05B] mb-4">
              Contacto Corporativo
            </h3>
            <ul className="space-y-2.5 text-sm text-slate-400">
              <li className="flex items-start gap-2.5">
                <MapPin
                  className="w-4 h-4 text-[#E2C05B] mt-0.5 shrink-0"
                  aria-hidden="true"
                />
                <span>{CORPORATE_CONTACT.officeAddress}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail
                  className="w-4 h-4 text-[#E2C05B] shrink-0"
                  aria-hidden="true"
                />
                <a
                  href={`mailto:${CORPORATE_CONTACT.email}`}
                  className="hover:text-white transition-colors break-all"
                >
                  {CORPORATE_CONTACT.email}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone
                  className="w-4 h-4 text-[#E2C05B] shrink-0"
                  aria-hidden="true"
                />
                <span>{CORPORATE_CONTACT.phoneDisplay}</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Legal, Aviso de Privacidad & Kindev official credit */}
        <div className="pt-6 pb-16 md:pb-0 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-slate-400 text-center md:text-left">
          <p>
            © 2026 VECTOR. Todos los derechos reservados. Desarrollado por{' '}
            <a
              href={CORPORATE_CONTACT.kindevUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#E2C05B] hover:text-white underline underline-offset-4 font-semibold transition-colors"
            >
              Kindev
            </a>
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4">
            <button
              type="button"
              onClick={() => setPrivacyOpen(true)}
              className="hover:text-[#F0D98C] underline underline-offset-4 transition-colors cursor-pointer"
            >
              Aviso de Privacidad y Confidencialidad NDA
            </button>
            <span aria-hidden="true" className="text-slate-600 hidden sm:inline">
              ·
            </span>
            <span className="text-slate-400">
              Socia Principal: {CORPORATE_CONTACT.managingPartner}
            </span>
          </div>
        </div>
      </div>

      {/* Modal limpio de Aviso de Privacidad (Placeholder Corporativo) */}
      {privacyOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#07142C]/80 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="privacy-modal-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) setPrivacyOpen(false);
          }}
        >
          <div className="w-full max-w-lg rounded-3xl bg-white text-[#0B1F44] border border-[#D4AF37]/40 p-7 sm:p-8 shadow-2xl">
            <div className="flex items-start justify-between gap-4 pb-4 border-b border-slate-200">
              <div className="flex items-center gap-2.5">
                <ShieldCheck
                  className="w-5 h-5 text-[#C59B27] shrink-0"
                  aria-hidden="true"
                />
                <h2
                  id="privacy-modal-title"
                  className="font-serif text-xl font-bold text-[#0B1F44]"
                >
                  Aviso de Privacidad y Confidencialidad B2B
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setPrivacyOpen(false)}
                aria-label="Cerrar aviso de privacidad"
                className="p-1.5 rounded-lg text-slate-400 hover:text-[#0B1F44] hover:bg-slate-100 cursor-pointer"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            <div className="mt-5 space-y-3 text-sm text-slate-600 leading-relaxed">
              <p>
                <strong>Documento referencial de maqueta corporativa:</strong> Toda
                información de contacto compartida con VECTOR se utiliza
                exclusivamente para coordinar sesiones ejecutivas de diagnóstico y
                evaluación de mandatos B2B.
              </p>
              <p>
                Previo al intercambio de estados financieros, métricas operativas o
                estructuras societarias, VECTOR formaliza un Acuerdo Mutuo de
                Confidencialidad (NDA) con los directivos designados por su
                organización.
              </p>
              <p className="text-xs text-slate-500">
                Consultas sobre tratamiento de datos:{' '}
                <span className="font-semibold text-[#0B1F44]">
                  {CORPORATE_CONTACT.email}
                </span>
              </p>
            </div>

            <div className="mt-6 flex justify-end">
              <button
                type="button"
                onClick={() => setPrivacyOpen(false)}
                className="btn-gold px-6 py-2.5 rounded-lg text-sm font-semibold cursor-pointer"
              >
                Cerrar
              </button>
            </div>
          </div>
        </div>
      )}
    </footer>
  );
};
