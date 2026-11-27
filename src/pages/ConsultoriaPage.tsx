import React, { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowRight,
  Check,
  ChevronDown,
  Clock,
  Cpu,
  MessageCircle,
  Network,
  Settings,
  UserCheck,
} from 'lucide-react';
import {
  CONSULTING_FAQS,
  CONSULTING_LINES_DETAIL,
  ConsultingLineId,
} from '../data/consultoriaData';
import { CORPORATE_CONTACT } from '../data/vectorData';
import { buildWhatsAppUrl, resolveConsultingLineId } from '../utils/consultation';

interface ConsultoriaPageProps {
  onOpenDiagnostic: (defaultLine?: string) => void;
}

const LINE_ICONS: Record<ConsultingLineId, React.ComponentType<{ className?: string }>> = {
  estrategia: Network,
  operaciones: Settings,
  innovacion: Cpu,
};

export const ConsultoriaPage: React.FC<ConsultoriaPageProps> = ({
  onOpenDiagnostic,
}) => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [activeLineId, setActiveLineId] = useState<ConsultingLineId>(() =>
    resolveConsultingLineId(searchParams.get('linea'))
  );
  const [openFaqId, setOpenFaqId] = useState<string | null>(CONSULTING_FAQS[0].id);

  useEffect(() => {
    const paramLine = searchParams.get('linea');
    if (paramLine) {
      setActiveLineId(resolveConsultingLineId(paramLine));
    }
  }, [searchParams]);

  const activeLine =
    CONSULTING_LINES_DETAIL.find((line) => line.id === activeLineId) ??
    CONSULTING_LINES_DETAIL[0];

  const handleSelectLine = (id: ConsultingLineId) => {
    setActiveLineId(id);
    setSearchParams({ linea: id }, { replace: true });
  };

  const whatsappUrl = buildWhatsAppUrl(CORPORATE_CONTACT.whatsappPhone, {
    serviceName: activeLine.whatsappServiceLabel,
  });

  const ActiveIcon = LINE_ICONS[activeLine.id];

  return (
    <div className="w-full bg-white">
      {/* =====================================================================
          1. ENCABEZADO EDITORIAL DE CONSULTORÍA B2B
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
          className="absolute -top-24 right-0 w-[32rem] h-[32rem] rounded-full bg-[#D4AF37]/10 blur-3xl pointer-events-none"
        />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="max-w-3xl"
          >
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#E2C05B]">
              Prácticas Especializadas · Consultoría B2B
            </p>
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-[3.35rem] font-bold text-white leading-[1.1] mt-4">
              Tres líneas de intervención diseñadas para impactar el EBITDA.
            </h1>
            <p className="text-base sm:text-lg text-slate-200 leading-relaxed mt-5 max-w-2xl">
              Estrategia corporativa, eficiencia operacional e innovación tecnológica
              aplicadas con rigor financiero y ejecución directa junto a su equipo
              gerencial.
            </p>
          </motion.div>
        </div>
      </section>

      {/* =====================================================================
          2. SELECTOR INTERACTIVO DE LAS 3 LÍNEAS OFICIALES + DETALLE EN VIVO
         ===================================================================== */}
      <section className="py-12 sm:py-20 bg-[#F5F7FA] border-b border-slate-200/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Selector por pestañas limpias */}
          <div
            role="tablist"
            aria-label="Líneas oficiales de consultoría VECTOR"
            className="grid grid-cols-1 md:grid-cols-3 gap-3 sm:gap-4 mb-10"
          >
            {CONSULTING_LINES_DETAIL.map((line) => {
              const Icon = LINE_ICONS[line.id];
              const isSelected = line.id === activeLine.id;
              return (
                <button
                  key={line.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  aria-controls={`consulting-panel-${line.id}`}
                  id={`consulting-tab-${line.id}`}
                  onClick={() => handleSelectLine(line.id)}
                  className={`text-left rounded-2xl p-5 sm:p-6 border transition-all cursor-pointer flex items-start gap-4 ${
                    isSelected
                      ? 'bg-[#0B1F44] border-[#0B1F44] text-white shadow-executive'
                      : 'bg-white border-slate-200/90 text-[#0B1F44] hover:border-[#D4AF37]/70 hover:-translate-y-0.5'
                  }`}
                >
                  <span
                    className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 transition-colors ${
                      isSelected
                        ? 'bg-[#D4AF37]/20 text-[#F0D98C] border border-[#E2C05B]/45'
                        : 'bg-[#F5F7FA] text-[#0B1F44] border border-slate-200'
                    }`}
                  >
                    <Icon className="w-5 h-5" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <p
                      className={`text-[11px] font-bold uppercase tracking-[0.18em] ${
                        isSelected ? 'text-[#E2C05B]' : 'text-[#C59B27]'
                      }`}
                    >
                      {line.numberLabel}
                    </p>
                    <h2 className="font-serif text-lg sm:text-xl font-bold mt-0.5 leading-snug">
                      {line.tabLabel}
                    </h2>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Panel de contenido con transición suave Motion */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeLine.id}
              id={`consulting-panel-${activeLine.id}`}
              role="tabpanel"
              aria-labelledby={`consulting-tab-${activeLine.id}`}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25 }}
              className="bg-white rounded-3xl border border-slate-200/80 shadow-card-soft overflow-hidden"
            >
              {/* Cabecera abierta de la práctica */}
              <div className="p-7 sm:p-10 lg:p-12 border-b border-slate-200/80 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                <div className="lg:col-span-8">
                  <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-[#C59B27]">
                    <ActiveIcon className="w-4 h-4" aria-hidden="true" />
                    <span>{activeLine.numberLabel}</span>
                    <span aria-hidden="true">·</span>
                    <span>{activeLine.engagementModel}</span>
                  </div>

                  <h3 className="font-serif text-3xl sm:text-4xl font-bold text-[#0B1F44] mt-3 leading-tight">
                    {activeLine.title}
                  </h3>

                  <p className="text-base font-medium text-[#0B1F44]/85 mt-3">
                    {activeLine.tagline}
                  </p>

                  <p className="text-sm sm:text-base text-slate-600 leading-relaxed mt-4 max-w-2xl">
                    {activeLine.summary}
                  </p>
                </div>

                {/* Datos ejecutivos de duración, socio y métrica sobre columna abierta */}
                <div className="lg:col-span-4 lg:border-l lg:border-slate-200 lg:pl-8 space-y-5">
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-slate-400">
                      Impacto Referencial
                    </p>
                    <p className="text-3xl sm:text-4xl font-bold text-[#0B1F44] tabular-nums mt-1">
                      {activeLine.primaryMetric}
                    </p>
                    <p className="text-xs text-slate-600 mt-1">
                      {activeLine.primaryMetricLabel}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-slate-200/80 flex items-start gap-3">
                    <Clock
                      className="w-4 h-4 text-[#C59B27] mt-0.5 shrink-0"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="text-[11px] font-bold uppercase tracking-[0.15em] text-slate-400">
                        Duración Estimada de Intervención
                      </p>
                      <p className="text-sm font-bold text-[#0B1F44] mt-0.5">
                        {activeLine.estimatedDuration}
                      </p>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-slate-200/80 flex items-start gap-3">
                    <UserCheck
                      className="w-4 h-4 text-[#C59B27] mt-0.5 shrink-0"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="text-[11px] font-bold uppercase tracking-[0.15em] text-slate-400">
                        Socio Líder de Práctica
                      </p>
                      <p className="text-sm font-bold text-[#0B1F44] mt-0.5">
                        {activeLine.leadPartner}
                      </p>
                      <p className="text-xs text-slate-500">
                        {activeLine.leadPartnerRole}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Desafíos frecuentes & Entregables tangibles (sin box-in-box: divisores limpios) */}
              <div className="p-7 sm:p-10 lg:p-12 grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14">
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#C59B27] mb-5">
                    Desafíos B2B que resuelve
                  </p>
                  <div className="divide-y divide-slate-200/80 border-t border-b border-slate-200/80">
                    {activeLine.challenges.map((challenge) => (
                      <div key={challenge.title} className="py-5">
                        <h4 className="font-serif text-lg font-bold text-[#0B1F44]">
                          {challenge.title}
                        </h4>
                        <p className="text-sm text-slate-600 leading-relaxed mt-1.5">
                          {challenge.description}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#C59B27] mb-5">
                    Entregables Tangibles Concretos
                  </p>
                  <div className="divide-y divide-slate-200/80 border-t border-b border-slate-200/80">
                    {activeLine.deliverables.map((deliverable) => (
                      <div
                        key={deliverable.name}
                        className="py-5 flex items-start gap-3.5"
                      >
                        <span className="w-6 h-6 rounded-full bg-[#0B1F44] text-[#E2C05B] flex items-center justify-center shrink-0 mt-0.5">
                          <Check className="w-3.5 h-3.5" aria-hidden="true" />
                        </span>
                        <div>
                          <h4 className="font-serif text-lg font-bold text-[#0B1F44]">
                            {deliverable.name}
                          </h4>
                          <p className="text-sm text-slate-600 leading-relaxed mt-1.5">
                            {deliverable.detail}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Barra inferior de consulta directa para la línea activa */}
              <div className="px-7 py-6 sm:px-10 lg:px-12 bg-[#0B1F44] text-white flex flex-col lg:flex-row lg:items-center justify-between gap-5">
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#E2C05B]">
                    Consulta Directa · {activeLine.tabLabel}
                  </p>
                  <p className="text-sm sm:text-base text-slate-200 mt-1">
                    Reciba una evaluación preliminar confidencial sobre esta línea de
                    consultoría.
                  </p>
                </div>

                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 shrink-0">
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-gold inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg text-sm font-semibold shadow-gold-glow"
                  >
                    <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>Consultar por WhatsApp</span>
                  </a>

                  <Link
                    to={`/contacto?servicio=${encodeURIComponent(activeLine.tabLabel)}`}
                    className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg border border-[#E2C05B]/75 bg-[#07142C]/50 hover:bg-[#D4AF37]/15 text-white text-sm font-semibold transition-colors"
                  >
                    <span>Ir a Contacto</span>
                    <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* =====================================================================
          3. PREGUNTAS FRECUENTES EJECUTIVAS (ACORDEÓN DE 5 PREGUNTAS CRÍTICAS)
         ===================================================================== */}
      <section className="py-16 sm:py-24 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <div className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.2em] uppercase text-[#C59B27] mb-3">
              <span className="w-8 h-[2px] bg-[#D4AF37]" />
              <span>Criterio Directivo</span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#0B1F44]">
              Preguntas Frecuentes Ejecutivas
            </h2>
            <p className="text-slate-600 text-base mt-3 leading-relaxed">
              Respuestas claras sobre retorno, confidencialidad, dedicación del
              equipo y modelo de contratación antes de iniciar un mandato.
            </p>
          </div>

          <div className="border-t border-b border-slate-200 divide-y divide-slate-200">
            {CONSULTING_FAQS.map((faq) => {
              const isOpen = openFaqId === faq.id;
              return (
                <div key={faq.id}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={`faq-answer-${faq.id}`}
                    onClick={() => setOpenFaqId(isOpen ? null : faq.id)}
                    className="w-full py-6 text-left flex items-start justify-between gap-6 cursor-pointer group"
                  >
                    <div>
                      <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#C59B27]">
                        {faq.topic}
                      </span>
                      <h3 className="font-serif text-lg sm:text-xl font-bold text-[#0B1F44] group-hover:text-[#163774] mt-1 leading-snug">
                        {faq.question}
                      </h3>
                    </div>

                    <span
                      className={`w-9 h-9 rounded-full border flex items-center justify-center shrink-0 mt-1 transition-all ${
                        isOpen
                          ? 'bg-[#0B1F44] border-[#0B1F44] text-[#E2C05B] rotate-180'
                          : 'border-slate-300 text-[#0B1F44] group-hover:border-[#D4AF37]'
                      }`}
                    >
                      <ChevronDown className="w-4 h-4" aria-hidden="true" />
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={`faq-answer-${faq.id}`}
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.22 }}
                        className="overflow-hidden"
                      >
                        <p className="pb-6 pr-4 sm:pr-12 text-sm sm:text-base text-slate-600 leading-relaxed">
                          {faq.answer}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>

          <div className="mt-12 flex flex-col sm:flex-row sm:items-center justify-between gap-6 rounded-3xl bg-[#F5F7FA] border border-slate-200/80 p-7 sm:p-9">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#C59B27]">
                Siguiente Paso
              </p>
              <h3 className="font-serif text-2xl font-bold text-[#0B1F44] mt-1">
                ¿Evaluamos qué línea de intervención priorizar primero?
              </h3>
            </div>
            <button
              type="button"
              onClick={() => onOpenDiagnostic(activeLine.tabLabel)}
              className="btn-gold inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg text-sm font-semibold shadow-gold-glow shrink-0 cursor-pointer"
            >
              <span>Agendar Diagnóstico</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
