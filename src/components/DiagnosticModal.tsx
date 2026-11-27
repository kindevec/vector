import React, { useEffect, useState } from 'react';
import { X, CheckCircle2, ArrowRight, MessageCircle } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { CORPORATE_CONTACT } from '../data/vectorData';
import {
  buildWhatsAppUrl,
  DiagnosticRequestInput,
  validateDiagnosticForm,
} from '../utils/consultation';

interface DiagnosticModalProps {
  isOpen: boolean;
  defaultLine?: string;
  onClose: () => void;
}

const CONSULTING_LINE_OPTIONS = [
  'Diagnóstico Ejecutivo 360°',
  'Estrategia & Gobierno',
  'Eficiencia Operacional',
  'Transformación & Tecnología',
];

export const DiagnosticModal: React.FC<DiagnosticModalProps> = ({
  isOpen,
  defaultLine = 'Diagnóstico Ejecutivo 360°',
  onClose,
}) => {
  const [formState, setFormState] = useState<DiagnosticRequestInput>({
    fullName: '',
    role: '',
    company: '',
    email: '',
    consultingLine: defaultLine,
    notes: '',
    honeypot: '',
  });

  const [errors, setErrors] = useState<
    Partial<Record<keyof DiagnosticRequestInput, string>>
  >({});
  const [submittedPayload, setSubmittedPayload] =
    useState<DiagnosticRequestInput | null>(null);

  useEffect(() => {
    setFormState((prev) => ({
      ...prev,
      consultingLine: defaultLine || 'Diagnóstico Ejecutivo 360°',
    }));
  }, [defaultLine]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  const handleClose = () => {
    setSubmittedPayload(null);
    setErrors({});
    onClose();
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validation = validateDiagnosticForm(formState);
    if (!validation.valid) {
      setErrors(validation.errors);
      return;
    }
    setErrors({});
    setSubmittedPayload(formState);
  };

  const whatsappHref = submittedPayload
    ? buildWhatsAppUrl(CORPORATE_CONTACT.whatsappPhone, {
        serviceName: submittedPayload.consultingLine,
        senderName: submittedPayload.fullName,
        role: submittedPayload.role,
        company: submittedPayload.company,
      })
    : '';

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#07142C]/75 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="diagnostic-modal-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) handleClose();
          }}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 10 }}
            transition={{ duration: 0.22 }}
            className="w-full max-w-lg rounded-2xl bg-white text-[#0B1F44] border border-[#D4AF37]/35 overflow-hidden shadow-2xl"
          >
            <div className="bg-[#0B1F44] px-6 py-5 flex items-start justify-between border-b border-[#D4AF37]/30">
              <div>
                <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#E2C05B]">
                  Agenda Ejecutiva B2B
                </p>
                <h2
                  id="diagnostic-modal-title"
                  className="font-serif text-xl font-bold text-white mt-0.5"
                >
                  Agendar Sesión Estratégica
                </h2>
              </div>
              <button
                type="button"
                onClick={handleClose}
                aria-label="Cerrar solicitud de diagnóstico"
                className="p-1.5 rounded-lg text-slate-300 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            {submittedPayload ? (
              <div className="p-7 text-center space-y-4">
                <div className="w-14 h-14 rounded-full bg-[#D4AF37]/15 border border-[#D4AF37] flex items-center justify-center mx-auto text-[#C59B27]">
                  <CheckCircle2 className="w-7 h-7" aria-hidden="true" />
                </div>

                <h3 className="font-serif text-2xl font-bold text-[#0B1F44]">
                  Sesión Pre-Agendada
                </h3>

                <p className="text-sm text-slate-600 leading-relaxed">
                  Gracias,{' '}
                  <strong className="text-[#0B1F44]">
                    {submittedPayload.fullName}
                  </strong>{' '}
                  ({submittedPayload.role} en{' '}
                  <strong className="text-[#0B1F44]">
                    {submittedPayload.company}
                  </strong>
                  ). Hemos registrado su interés en{' '}
                  <strong className="text-[#0B1F44]">
                    {submittedPayload.consultingLine}
                  </strong>{' '}
                  con{' '}
                  <strong className="text-[#0B1F44]">
                    {CORPORATE_CONTACT.managingPartner}
                  </strong>
                  .
                </p>

                <div className="p-3.5 rounded-xl bg-[#F5F7FA] border border-slate-200 text-xs text-slate-600">
                  El equipo de dirección de VECTOR enviará la invitación y acuerdo
                  de confidencialidad (NDA) a{' '}
                  <span className="font-semibold">{submittedPayload.email}</span>.
                </div>

                <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3">
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-[#0B1F44] hover:bg-[#132C5E] text-white text-sm font-semibold transition-colors"
                  >
                    <MessageCircle
                      className="w-4 h-4 text-[#E2C05B]"
                      aria-hidden="true"
                    />
                    <span>Continuar por WhatsApp</span>
                  </a>
                  <button
                    type="button"
                    onClick={handleClose}
                    className="btn-gold px-7 py-2.5 rounded-lg text-sm font-semibold cursor-pointer"
                  >
                    Entendido
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="p-6 space-y-4">
                <input
                  type="text"
                  name="_gotcha"
                  value={formState.honeypot}
                  onChange={(e) =>
                    setFormState({ ...formState, honeypot: e.target.value })
                  }
                  className="hidden"
                  tabIndex={-1}
                  autoComplete="off"
                />

                <div>
                  <label
                    htmlFor="diag-line"
                    className="block text-xs font-semibold text-[#0B1F44] mb-1.5"
                  >
                    Área de Interés
                  </label>
                  <select
                    id="diag-line"
                    value={formState.consultingLine}
                    onChange={(e) =>
                      setFormState({
                        ...formState,
                        consultingLine: e.target.value,
                      })
                    }
                    className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#0B1F44] focus:outline-none focus:border-[#D4AF37]"
                  >
                    {CONSULTING_LINE_OPTIONS.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="diag-name"
                      className="block text-xs font-semibold text-[#0B1F44] mb-1.5"
                    >
                      Nombre Completo *
                    </label>
                    <input
                      id="diag-name"
                      type="text"
                      required
                      placeholder="Ej. Roberto Salazar"
                      value={formState.fullName}
                      onChange={(e) =>
                        setFormState({ ...formState, fullName: e.target.value })
                      }
                      className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-[#0B1F44] focus:outline-none focus:border-[#D4AF37]"
                    />
                    {errors.fullName && (
                      <p className="text-xs text-red-600 mt-1">{errors.fullName}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="diag-role"
                      className="block text-xs font-semibold text-[#0B1F44] mb-1.5"
                    >
                      Cargo / Posición *
                    </label>
                    <input
                      id="diag-role"
                      type="text"
                      required
                      placeholder="Ej. Gerente General / CEO"
                      value={formState.role}
                      onChange={(e) =>
                        setFormState({ ...formState, role: e.target.value })
                      }
                      className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-[#0B1F44] focus:outline-none focus:border-[#D4AF37]"
                    />
                    {errors.role && (
                      <p className="text-xs text-red-600 mt-1">{errors.role}</p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="diag-company"
                      className="block text-xs font-semibold text-[#0B1F44] mb-1.5"
                    >
                      Empresa u Organización *
                    </label>
                    <input
                      id="diag-company"
                      type="text"
                      required
                      placeholder="Ej. Corporación Andina S.A."
                      value={formState.company}
                      onChange={(e) =>
                        setFormState({ ...formState, company: e.target.value })
                      }
                      className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-[#0B1F44] focus:outline-none focus:border-[#D4AF37]"
                    />
                    {errors.company && (
                      <p className="text-xs text-red-600 mt-1">{errors.company}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="diag-email"
                      className="block text-xs font-semibold text-[#0B1F44] mb-1.5"
                    >
                      Correo Corporativo *
                    </label>
                    <input
                      id="diag-email"
                      type="email"
                      required
                      placeholder="directivo@empresa.com"
                      value={formState.email}
                      onChange={(e) =>
                        setFormState({ ...formState, email: e.target.value })
                      }
                      className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-[#0B1F44] focus:outline-none focus:border-[#D4AF37]"
                    />
                    {errors.email && (
                      <p className="text-xs text-red-600 mt-1">{errors.email}</p>
                    )}
                  </div>
                </div>

                <div className="pt-2 flex items-center justify-end gap-3">
                  <button
                    type="button"
                    onClick={handleClose}
                    className="px-4 py-2.5 rounded-lg text-sm font-medium text-slate-600 hover:bg-slate-100 transition-colors cursor-pointer"
                  >
                    Cancelar
                  </button>
                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 btn-gold px-6 py-2.5 rounded-lg text-sm font-semibold shadow-gold-glow cursor-pointer"
                  >
                    <span>Confirmar Solicitud</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </form>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
