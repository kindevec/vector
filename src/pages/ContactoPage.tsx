import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion } from 'motion/react';
import {
  ArrowRight,
  Check,
  CheckCircle2,
  Clock,
  Lock,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from 'lucide-react';
import { CORPORATE_CONTACT } from '../data/vectorData';
import {
  buildContactWhatsAppUrl,
  ContactFormInput,
  ContactInterestLine,
  resolveContactInterestLine,
  validateContactForm,
} from '../utils/consultation';

interface ContactoPageProps {
  onOpenDiagnostic: (defaultLine?: string) => void;
}

const INTEREST_OPTIONS: ContactInterestLine[] = [
  'Estrategia',
  'Operaciones',
  'Innovación y Tecnología',
  'Diagnóstico Integral',
];

const PREPARATION_GUIDE = [
  {
    title: '1. Prioridad de los próximos 90 días',
    detail:
      'Defina el principal reto de rentabilidad, liquidez, expansión o gobierno corporativo que el directorio necesita destrabar.',
  },
  {
    title: '2. Contexto general de escala',
    detail:
      'Tenga presente rango de facturación anual, número de sedes o unidades de negocio y áreas gerenciales involucradas.',
  },
  {
    title: '3. Decisores participantes',
    detail:
      'Ideal contar con Presidencia, Gerencia General o Dirección Financiera/Operativa para alinear alcance desde la primera conversación.',
  },
];

export const ContactoPage: React.FC<ContactoPageProps> = ({
  onOpenDiagnostic,
}) => {
  const [searchParams] = useSearchParams();
  const [formState, setFormState] = useState<ContactFormInput>(() => ({
    nameAndRole: '',
    company: '',
    email: '',
    phone: '',
    interestLine: resolveContactInterestLine(searchParams.get('servicio')),
    message: '',
    honeypot: '',
  }));
  const [errors, setErrors] = useState<
    Partial<Record<keyof ContactFormInput, string>>
  >({});
  const [submittedPayload, setSubmittedPayload] =
    useState<ContactFormInput | null>(null);

  useEffect(() => {
    const paramService = searchParams.get('servicio');
    if (paramService) {
      setFormState((prev) => ({
        ...prev,
        interestLine: resolveContactInterestLine(paramService),
      }));
    }
  }, [searchParams]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validation = validateContactForm(formState);
    if (!validation.valid) {
      setErrors(validation.errors);
      return;
    }
    setErrors({});
    setSubmittedPayload(formState);
  };

  const handleReset = () => {
    setSubmittedPayload(null);
    setErrors({});
    setFormState({
      nameAndRole: '',
      company: '',
      email: '',
      phone: '',
      interestLine: 'Diagnóstico Integral',
      message: '',
      honeypot: '',
    });
  };

  const whatsappDirectUrl = buildContactWhatsAppUrl(
    CORPORATE_CONTACT.whatsappPhone,
    submittedPayload ?? {
      nameAndRole: 'Contacto Directivo',
      company: 'Consulta Corporativa',
      email: CORPORATE_CONTACT.email,
      phone: CORPORATE_CONTACT.phoneDisplay,
      interestLine: formState.interestLine,
      message:
        'Deseo coordinar una primera sesión ejecutiva de diagnóstico de 30 minutos.',
    }
  );

  return (
    <div className="w-full bg-white">
      {/* =====================================================================
          1. ENCABEZADO EJECUTIVO SOBRIO
         ===================================================================== */}
      <section
        className="relative text-white pt-14 sm:pt-20 pb-16 sm:pb-20 overflow-hidden"
        style={{
          background:
            'linear-gradient(118deg, #081836 0%, #0D2450 52%, #163774 100%)',
        }}
      >
        <div
          aria-hidden="true"
          className="absolute -top-24 right-0 w-[30rem] h-[30rem] rounded-full bg-[#D4AF37]/10 blur-3xl pointer-events-none"
        />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="max-w-3xl"
          >
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#E2C05B]">
              Despacho de Socios · Atención Confidencial NDA
            </p>
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-[3.35rem] font-bold text-white leading-[1.1] mt-4">
              Contacto y Agenda Ejecutiva
            </h1>
            <p className="text-base sm:text-lg text-slate-200 leading-relaxed mt-5 max-w-2xl">
              Coordine una sesión reservada de 30 minutos directamente con los
              socios de VECTOR para evaluar prioridades estratégicas, eficiencia
              operativa o transformación tecnológica.
            </p>
          </motion.div>
        </div>
      </section>

      {/* =====================================================================
          2. FORMULARIO B2B EN SUPERFICIE ÚNICA + GUÍA Y DATOS OPERATIVOS
         ===================================================================== */}
      <section className="py-14 sm:py-20 bg-[#F5F7FA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            {/* Superficie única limpia del formulario B2B */}
            <div className="lg:col-span-7 bg-white rounded-3xl border border-slate-200/85 shadow-card-soft p-7 sm:p-10 lg:p-12">
              {submittedPayload ? (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3 }}
                  className="space-y-6"
                >
                  <div className="flex items-center gap-4">
                    <span className="w-12 h-12 rounded-full bg-[#D4AF37]/15 border border-[#D4AF37] flex items-center justify-center text-[#C59B27] shrink-0">
                      <CheckCircle2 className="w-6 h-6" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#C59B27]">
                        Agenda Ejecutiva Confirmada
                      </p>
                      <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#0B1F44]">
                        Solicitud registrada con éxito
                      </h2>
                    </div>
                  </div>

                  <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                    Gracias,{' '}
                    <strong className="text-[#0B1F44]">
                      {submittedPayload.nameAndRole}
                    </strong>
                    . Hemos preparado su dossier de contacto para{' '}
                    <strong className="text-[#0B1F44]">
                      {submittedPayload.company}
                    </strong>{' '}
                    en la línea de{' '}
                    <strong className="text-[#0B1F44]">
                      {submittedPayload.interestLine}
                    </strong>
                    .
                  </p>

                  {/* Resumen limpio con divisores finos (cero box-in-box) */}
                  <dl className="border-t border-b border-slate-200 divide-y divide-slate-200 text-sm">
                    <div className="py-3 flex flex-col sm:flex-row sm:justify-between gap-1">
                      <dt className="text-slate-500">Correo corporativo</dt>
                      <dd className="font-semibold text-[#0B1F44]">
                        {submittedPayload.email}
                      </dd>
                    </div>
                    <div className="py-3 flex flex-col sm:flex-row sm:justify-between gap-1">
                      <dt className="text-slate-500">Teléfono / WhatsApp</dt>
                      <dd className="font-semibold text-[#0B1F44]">
                        {submittedPayload.phone}
                      </dd>
                    </div>
                    <div className="py-3 flex flex-col sm:flex-row sm:justify-between gap-1">
                      <dt className="text-slate-500">Línea de interés</dt>
                      <dd className="font-semibold text-[#C59B27]">
                        {submittedPayload.interestLine}
                      </dd>
                    </div>
                  </dl>

                  <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 pt-2">
                    <a
                      href={whatsappDirectUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-gold inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg text-sm font-semibold shadow-gold-glow"
                    >
                      <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>Continuar conversación por WhatsApp</span>
                    </a>

                    <button
                      type="button"
                      onClick={handleReset}
                      className="px-5 py-3.5 rounded-lg border border-slate-300 hover:border-[#0B1F44] text-sm font-semibold text-[#0B1F44] transition-colors cursor-pointer"
                    >
                      Enviar otra consulta
                    </button>
                  </div>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-6">
                  <div className="pb-5 border-b border-slate-200">
                    <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#C59B27]">
                      Formulario Directivo Sanitizado
                    </p>
                    <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#0B1F44] mt-1">
                      Solicitar Sesión con los Socios
                    </h2>
                  </div>

                  {/* Trampa honeypot oculta anti-spam */}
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

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label
                        htmlFor="contact-name-role"
                        className="block text-xs font-bold uppercase tracking-wider text-[#0B1F44] mb-2"
                      >
                        Nombre y Cargo *
                      </label>
                      <input
                        id="contact-name-role"
                        type="text"
                        required
                        placeholder="Ej. Roberto Salazar · Gerente General"
                        value={formState.nameAndRole}
                        onChange={(e) =>
                          setFormState({
                            ...formState,
                            nameAndRole: e.target.value,
                          })
                        }
                        className="w-full bg-transparent border-b-2 border-slate-200 focus:border-[#0B1F44] py-2.5 text-sm text-[#0B1F44] placeholder:text-slate-400 focus:outline-none transition-colors"
                      />
                      {errors.nameAndRole && (
                        <p className="text-xs text-red-600 mt-1.5">
                          {errors.nameAndRole}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-company"
                        className="block text-xs font-bold uppercase tracking-wider text-[#0B1F44] mb-2"
                      >
                        Empresa *
                      </label>
                      <input
                        id="contact-company"
                        type="text"
                        required
                        placeholder="Ej. Grupo Industrial Andino S.A."
                        value={formState.company}
                        onChange={(e) =>
                          setFormState({ ...formState, company: e.target.value })
                        }
                        className="w-full bg-transparent border-b-2 border-slate-200 focus:border-[#0B1F44] py-2.5 text-sm text-[#0B1F44] placeholder:text-slate-400 focus:outline-none transition-colors"
                      />
                      {errors.company && (
                        <p className="text-xs text-red-600 mt-1.5">
                          {errors.company}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-xs font-bold uppercase tracking-wider text-[#0B1F44] mb-2"
                      >
                        Correo Corporativo *
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        placeholder="direccion@empresa.com"
                        value={formState.email}
                        onChange={(e) =>
                          setFormState({ ...formState, email: e.target.value })
                        }
                        className="w-full bg-transparent border-b-2 border-slate-200 focus:border-[#0B1F44] py-2.5 text-sm text-[#0B1F44] placeholder:text-slate-400 focus:outline-none transition-colors"
                      />
                      {errors.email && (
                        <p className="text-xs text-red-600 mt-1.5">
                          {errors.email}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-phone"
                        className="block text-xs font-bold uppercase tracking-wider text-[#0B1F44] mb-2"
                      >
                        Teléfono / WhatsApp *
                      </label>
                      <input
                        id="contact-phone"
                        type="tel"
                        required
                        placeholder="+593 99 999 9999"
                        value={formState.phone}
                        onChange={(e) =>
                          setFormState({ ...formState, phone: e.target.value })
                        }
                        className="w-full bg-transparent border-b-2 border-slate-200 focus:border-[#0B1F44] py-2.5 text-sm text-[#0B1F44] placeholder:text-slate-400 focus:outline-none transition-colors"
                      />
                      {errors.phone && (
                        <p className="text-xs text-red-600 mt-1.5">
                          {errors.phone}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-interest"
                      className="block text-xs font-bold uppercase tracking-wider text-[#0B1F44] mb-2"
                    >
                      Línea de Interés *
                    </label>
                    <select
                      id="contact-interest"
                      value={formState.interestLine}
                      onChange={(e) =>
                        setFormState({
                          ...formState,
                          interestLine: e.target.value as ContactInterestLine,
                        })
                      }
                      className="w-full bg-transparent border-b-2 border-slate-200 focus:border-[#0B1F44] py-2.5 text-sm font-medium text-[#0B1F44] focus:outline-none transition-colors cursor-pointer"
                    >
                      {INTEREST_OPTIONS.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-xs font-bold uppercase tracking-wider text-[#0B1F44] mb-2"
                    >
                      Mensaje breve *
                    </label>
                    <textarea
                      id="contact-message"
                      rows={3}
                      required
                      placeholder="Describa brevemente el desafío estratégico, operativo o tecnológico que desea abordar..."
                      value={formState.message}
                      onChange={(e) =>
                        setFormState({ ...formState, message: e.target.value })
                      }
                      className="w-full bg-transparent border-b-2 border-slate-200 focus:border-[#0B1F44] py-2 text-sm text-[#0B1F44] placeholder:text-slate-400 focus:outline-none transition-colors resize-none"
                    />
                    {errors.message && (
                      <p className="text-xs text-red-600 mt-1.5">
                        {errors.message}
                      </p>
                    )}
                  </div>

                  <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <p className="inline-flex items-center gap-2 text-xs text-slate-500">
                      <Lock
                        className="w-3.5 h-3.5 text-[#C59B27] shrink-0"
                        aria-hidden="true"
                      />
                      <span>Reserva absoluta bajo protocolo NDA B2B.</span>
                    </p>

                    <button
                      type="submit"
                      className="btn-gold inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-lg text-sm font-semibold shadow-gold-glow cursor-pointer"
                    >
                      <span>Enviar Solicitud Ejecutiva</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>
                </form>
              )}
            </div>

            {/* Columna derecha abierta: Guía de preparación (3 puntos) + Datos operativos */}
            <div className="lg:col-span-5 space-y-10">
              {/* Guía de preparación */}
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#C59B27]">
                  Sesión Inicial de 30 Minutos
                </p>
                <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#0B1F44] mt-2">
                  Guía de preparación previa
                </h2>
                <p className="text-sm text-slate-600 mt-2 leading-relaxed">
                  Para aprovechar al máximo la primera reunión de diagnóstico con
                  nuestros socios, recomendamos tener claros tres puntos:
                </p>

                <ul className="mt-6 border-t border-b border-slate-200 divide-y divide-slate-200">
                  {PREPARATION_GUIDE.map((item) => (
                    <li key={item.title} className="py-4 flex items-start gap-3">
                      <Check
                        className="w-4 h-4 text-[#C59B27] mt-1 shrink-0"
                        aria-hidden="true"
                      />
                      <div>
                        <h3 className="text-sm font-bold text-[#0B1F44]">
                          {item.title}
                        </h3>
                        <p className="text-xs sm:text-sm text-slate-600 mt-1 leading-relaxed">
                          {item.detail}
                        </p>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Datos operativos corporativos */}
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#C59B27]">
                  Datos Operativos Corporativos
                </p>

                <ul className="mt-4 space-y-4 text-sm text-slate-700">
                  <li className="flex items-start gap-3">
                    <Clock
                      className="w-4 h-4 text-[#0B1F44] mt-0.5 shrink-0"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="font-semibold text-[#0B1F44]">
                        Horario Ejecutivo
                      </p>
                      <p className="text-slate-600">
                        {CORPORATE_CONTACT.executiveHours}
                      </p>
                    </div>
                  </li>

                  <li className="flex items-start gap-3">
                    <MapPin
                      className="w-4 h-4 text-[#0B1F44] mt-0.5 shrink-0"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="font-semibold text-[#0B1F44]">
                        Ciudad y Modalidad
                      </p>
                      <p className="text-slate-600">
                        {CORPORATE_CONTACT.cityAndModality}
                      </p>
                    </div>
                  </li>

                  <li className="flex items-start gap-3">
                    <Mail
                      className="w-4 h-4 text-[#0B1F44] mt-0.5 shrink-0"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="font-semibold text-[#0B1F44]">
                        Correo Corporativo
                      </p>
                      <a
                        href={`mailto:${CORPORATE_CONTACT.email}`}
                        className="text-[#0B1F44] hover:text-[#C59B27] underline underline-offset-4 transition-colors"
                      >
                        {CORPORATE_CONTACT.email}
                      </a>
                    </div>
                  </li>

                  <li className="flex items-start gap-3">
                    <Phone
                      className="w-4 h-4 text-[#0B1F44] mt-0.5 shrink-0"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="font-semibold text-[#0B1F44]">
                        Canal Directo con Socios
                      </p>
                      <a
                        href={whatsappDirectUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-[#0B1F44] hover:text-[#C59B27] font-medium transition-colors"
                      >
                        <span>Conversar por WhatsApp ({CORPORATE_CONTACT.phoneDisplay})</span>
                      </a>
                    </div>
                  </li>
                </ul>

                <div className="mt-7 pt-6 border-t border-slate-200 flex items-center justify-between gap-4">
                  <span className="text-xs text-slate-500">
                    ¿Prefiere agendar de inmediato?
                  </span>
                  <button
                    type="button"
                    onClick={() => onOpenDiagnostic('Diagnóstico Ejecutivo 360°')}
                    className="text-xs font-bold text-[#0B1F44] hover:text-[#C59B27] border-b-2 border-[#D4AF37] pb-0.5 cursor-pointer transition-colors"
                  >
                    Abrir agenda rápida →
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
