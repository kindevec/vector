import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Lock,
  TrendingUp,
  Users,
  ShieldCheck,
} from 'lucide-react';
import {
  ETHICAL_PILLARS,
  FOUNDING_PARTNERS,
  FoundingPartner,
  VECTOR_METHODOLOGY_PHASES,
} from '../data/vectorData';
import { PartnerDetailDrawer } from '../components/PartnerDetailDrawer';

interface LaFirmaPageProps {
  onOpenDiagnostic: (defaultLine?: string) => void;
}

const ETHICAL_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  nda: Lock,
  roi: TrendingUp,
  transferencia: Users,
  socios: ShieldCheck,
};

export const LaFirmaPage: React.FC<LaFirmaPageProps> = ({ onOpenDiagnostic }) => {
  const [selectedPartner, setSelectedPartner] =
    useState<FoundingPartner | null>(null);
  const [activePhaseId, setActivePhaseId] = useState<string>(
    VECTOR_METHODOLOGY_PHASES[0].id
  );

  const leadPartner = FOUNDING_PARTNERS[0];
  const coFounders = FOUNDING_PARTNERS.slice(1);
  const activePhase =
    VECTOR_METHODOLOGY_PHASES.find((p) => p.id === activePhaseId) ??
    VECTOR_METHODOLOGY_PHASES[0];

  return (
    <div className="w-full bg-white">
      {/* =====================================================================
          1. ENCABEZADO EDITORIAL DE LA FIRMA
         ===================================================================== */}
      <section
        className="relative text-white pt-14 sm:pt-20 pb-20 sm:pb-24 overflow-hidden"
        style={{
          background:
            'linear-gradient(118deg, #081836 0%, #0D2450 52%, #163774 100%)',
        }}
      >
        <div
          aria-hidden="true"
          className="absolute -top-24 right-0 w-[34rem] h-[34rem] rounded-full bg-[#D4AF37]/10 blur-3xl pointer-events-none"
        />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="max-w-3xl"
          >
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#E2C05B]">
              La Firma · Dirección Estratégica &amp; Gobierno Corporativo
            </p>
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-[3.35rem] font-bold text-white leading-[1.1] mt-4">
              Criterio de directorio y ejecución directa para empresas en evolución.
            </h1>
            <p className="text-base sm:text-lg text-slate-200 leading-relaxed mt-5 max-w-2xl">
              VECTOR es una firma de consultoría estratégica orientada a juntas
              directivas, gerencias generales y grupos empresariales que enfrentan
              etapas decisivas de expansión, institucionalización o
              reestructuración financiera y operativa.
            </p>
          </motion.div>

          {/* Visión, Propósito y Estándares de Confidencialidad sobre superficie abierta con divisores */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="mt-12 pt-10 border-t border-white/15 grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12"
          >
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#F0D98C]">
                Visión Corporativa
              </p>
              <p className="text-sm text-slate-200 leading-relaxed mt-2.5">
                Ser la firma referente en Latinoamérica para directorios y
                presidencias que exigen rigor financiero, orden societario y
                transformación operativa medible.
              </p>
            </div>

            <div className="md:border-l md:border-white/15 md:pl-8">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#F0D98C]">
                Propósito de Firma
              </p>
              <p className="text-sm text-slate-200 leading-relaxed mt-2.5">
                Convertir decisiones complejas de alta dirección en estructuras
                eficientes, márgenes sostenibles y equipos internos autónomos
                capaces de escalar.
              </p>
            </div>

            <div className="md:border-l md:border-white/15 md:pl-8">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#F0D98C]">
                Estándar B2B &amp; NDA
              </p>
              <p className="text-sm text-slate-200 leading-relaxed mt-2.5">
                Operamos bajo confidencialidad absoluta (NDA), independencia de
                criterio y acceso exclusivo a información sensible mediante
                mandato directo con socios.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* =====================================================================
          2. LOS TRES SOCIOS FUNDADORES (LAYOUT ASIMÉTRICO PROTAGONISTA)
         ===================================================================== */}
      <section className="py-16 sm:py-24 bg-[#F5F7FA] border-b border-slate-200/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.2em] uppercase text-[#C59B27] mb-3">
                <span className="w-8 h-[2px] bg-[#D4AF37]" />
                <span>Liderazgo Fundador</span>
              </div>
              <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#0B1F44] leading-tight">
                Tres Socios Fundadores. Tres Disciplinas Integradas.
              </h2>
              <p className="text-slate-600 text-base mt-3 leading-relaxed">
                Cada mandato cuenta con la presencia activa del comité fundador,
                combinando estrategia y gobierno, eficiencia operacional e
                innovación tecnológica.
              </p>
            </div>

            <button
              type="button"
              onClick={() => onOpenDiagnostic('Estrategia & Gobierno')}
              className="self-start md:self-auto inline-flex items-center gap-2 text-sm font-semibold text-[#0B1F44] hover:text-[#C59B27] transition-colors border-b-2 border-[#D4AF37] pb-1 cursor-pointer whitespace-nowrap"
            >
              <span>Solicitar reunión de directorio</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          <div className="space-y-8">
            {/* SOCIO 1 PROTAGONISTA: Gabriela Barragán (Tarjeta única de un solo nivel, split asimétrico 5/7) */}
            <motion.article
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.45 }}
              className="rounded-3xl overflow-hidden bg-[#0B1F44] text-white shadow-executive grid grid-cols-1 lg:grid-cols-12"
            >
              <div className="lg:col-span-5 relative aspect-[4/3] lg:aspect-auto lg:min-h-[380px] bg-white overflow-hidden">
                <img
                  src={leadPartner.imageUrl}
                  alt={`${leadPartner.name} — ${leadPartner.role}`}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-top scale-[1.08] origin-top"
                />
                <div className="partner-corner-tl absolute top-0 left-0 w-14 h-14 bg-gradient-to-br from-[#E2C05B] to-[#C59B27] opacity-95" />
                <div className="partner-corner-br absolute bottom-0 right-0 w-14 h-14 bg-gradient-to-tl from-[#D4AF37] to-[#F0D98C] opacity-95" />
              </div>

              <div className="lg:col-span-7 p-7 sm:p-10 lg:p-12 flex flex-col justify-between">
                <div>
                  <div className="flex flex-wrap items-center gap-3 text-xs text-[#F0D98C] font-semibold uppercase tracking-[0.16em]">
                    <span>{leadPartner.badge}</span>
                    <span aria-hidden="true">·</span>
                    <span>{leadPartner.experience}</span>
                  </div>

                  <h3 className="font-serif text-3xl sm:text-4xl font-bold text-white mt-3">
                    {leadPartner.name}
                  </h3>
                  <p className="text-sm font-semibold text-[#E2C05B] mt-1.5">
                    {leadPartner.role}
                  </p>
                  <p className="text-xs text-slate-300 mt-1">
                    Especialidad: {leadPartner.specialty}
                  </p>

                  <p className="text-base text-slate-200 leading-relaxed mt-6">
                    {leadPartner.fullBio[0]}
                  </p>

                  <blockquote className="font-serif italic text-lg text-[#F0D98C] mt-5 pt-5 border-t border-white/15">
                    {leadPartner.quoteOrBio}
                  </blockquote>
                </div>

                <div className="mt-8 pt-6 border-t border-white/15 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <button
                    type="button"
                    onClick={() => setSelectedPartner(leadPartner)}
                    className="inline-flex items-center gap-2 text-sm font-semibold text-white hover:text-[#F0D98C] transition-colors cursor-pointer"
                  >
                    <span>Ver reseña ejecutiva y mandatos</span>
                    <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                  </button>

                  <button
                    type="button"
                    onClick={() => onOpenDiagnostic(leadPartner.consultingLine)}
                    className="btn-gold inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold shadow-gold-glow cursor-pointer"
                  >
                    <span>Agendar con Gabriela</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </motion.article>

            {/* SOCIOS 2 Y 3: Layout editorial de 2 columnas (tarjetas limpias de un solo nivel) */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {coFounders.map((partner, idx) => (
                <motion.article
                  key={partner.id}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-40px' }}
                  transition={{ duration: 0.45, delay: idx * 0.08 }}
                  className="bg-white rounded-3xl overflow-hidden shadow-card-soft border border-slate-200/80 flex flex-col sm:flex-row transition-all duration-200 hover:-translate-y-1 hover:border-[#D4AF37]/60"
                >
                  <div className="sm:w-52 aspect-[4/3] sm:aspect-auto relative bg-slate-100 shrink-0">
                    <img
                      src={partner.imageUrl}
                      alt={`${partner.name} — ${partner.role}`}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover object-top"
                    />
                    <div className="partner-corner-tl absolute top-0 left-0 w-10 h-10 bg-gradient-to-br from-[#E2C05B] to-[#C59B27] opacity-90" />
                  </div>

                  <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between">
                    <div>
                      <p className="text-xs font-semibold text-slate-500">
                        {partner.experience}
                      </p>
                      <h3 className="font-serif text-2xl font-bold text-[#0B1F44] mt-1">
                        {partner.name}
                      </h3>
                      <p className="text-xs font-bold uppercase tracking-wider text-[#C59B27] mt-1">
                        {partner.role}
                      </p>
                      <p className="text-xs font-medium text-slate-500 mt-1.5">
                        {partner.specialty}
                      </p>
                      <p className="text-sm text-slate-600 leading-relaxed mt-4">
                        {partner.quoteOrBio}
                      </p>
                    </div>

                    <div className="mt-6 pt-4 border-t border-slate-200/70 flex items-center justify-between gap-3">
                      <button
                        type="button"
                        onClick={() => setSelectedPartner(partner)}
                        className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#0B1F44] hover:text-[#C59B27] transition-colors cursor-pointer"
                      >
                        <span>Ver reseña completa</span>
                        <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                      </button>

                      <button
                        type="button"
                        onClick={() => onOpenDiagnostic(partner.consultingLine)}
                        className="text-xs font-semibold text-[#C59B27] hover:text-[#0B1F44] transition-colors cursor-pointer"
                      >
                        Agendar →
                      </button>
                    </div>
                  </div>
                </motion.article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          3. METODOLOGÍA DE TRABAJO VECTOR (RUTA EN 4 FASES)
         ===================================================================== */}
      <section className="py-16 sm:py-24 bg-white border-b border-slate-200/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <div className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.2em] uppercase text-[#C59B27] mb-3">
              <span className="w-8 h-[2px] bg-[#D4AF37]" />
              <span>Metodología Propietaria</span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#0B1F44] leading-tight">
              Ruta de Transformación VECTOR en 4 Fases
            </h2>
            <p className="text-slate-600 text-base mt-3 leading-relaxed">
              Un protocolo estructurado para diagnosticar con precisión, capturar
              resultados tempranos y transferir capacidades permanentes a la
              gerencia interna.
            </p>
          </div>

          {/* Selector horizontal limpio de 4 fases (una sola superficie abierta) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            <div
              role="tablist"
              aria-label="Fases de la metodología VECTOR"
              className="lg:col-span-5 space-y-2.5"
            >
              {VECTOR_METHODOLOGY_PHASES.map((phase) => {
                const isActive = phase.id === activePhase.id;
                return (
                  <button
                    key={phase.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActivePhaseId(phase.id)}
                    className={`w-full text-left py-5 px-5 transition-all flex items-start justify-between gap-4 cursor-pointer rounded-2xl border ${
                      isActive
                        ? 'bg-[#0B1F44] border-[#0B1F44] text-white shadow-card-soft'
                        : 'bg-white border-slate-200/85 hover:bg-[#F5F7FA] hover:border-slate-300 text-[#0B1F44]'
                    }`}
                  >
                    <div>
                      <div className="flex items-center gap-2 text-xs">
                        <span
                          className={`font-bold uppercase tracking-wider ${
                            isActive ? 'text-[#E2C05B]' : 'text-[#C59B27]'
                          }`}
                        >
                          {phase.phaseLabel}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span
                          className={
                            isActive ? 'text-slate-300' : 'text-slate-500'
                          }
                        >
                          {phase.timeframe}
                        </span>
                      </div>
                      <h3 className="font-serif text-lg sm:text-xl font-semibold mt-1.5 leading-snug">
                        {phase.title}
                      </h3>
                    </div>

                    <ArrowRight
                      className={`w-4 h-4 mt-1 shrink-0 transition-transform ${
                        isActive
                          ? 'text-[#E2C05B] translate-x-0.5'
                          : 'text-slate-400'
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                );
              })}
            </div>

            {/* Panel de detalle abierto (sin box-in-box) */}
            <div
              role="tabpanel"
              className="lg:col-span-7 rounded-3xl bg-[#F5F7FA] border border-slate-200/80 p-7 sm:p-10"
            >
              <div className="flex flex-wrap items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#C59B27]">
                <span>{activePhase.phaseLabel}</span>
                <span aria-hidden="true">·</span>
                <span className="text-slate-500">{activePhase.timeframe}</span>
              </div>

              <h3 className="font-serif text-2xl sm:text-3xl font-bold text-[#0B1F44] mt-3">
                {activePhase.title}
              </h3>

              <p className="text-sm sm:text-base text-slate-600 leading-relaxed mt-4">
                {activePhase.summary}
              </p>

              <div className="mt-7 pt-6 border-t border-slate-200/80">
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#0B1F44] mb-4">
                  Entregables y Actividades Clave
                </p>
                <ul className="space-y-3">
                  {activePhase.deliverables.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 text-sm text-slate-700"
                    >
                      <Check
                        className="w-4 h-4 text-[#C59B27] mt-0.5 shrink-0"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8 pt-5 border-t border-slate-200/80 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <p className="text-xs text-slate-600">
                  <span className="font-bold text-[#0B1F44]">
                    Hito de cierre:{' '}
                  </span>
                  {activePhase.exitCriteria}
                </p>

                <button
                  type="button"
                  onClick={() => onOpenDiagnostic('Diagnóstico Ejecutivo 360°')}
                  className="text-xs font-bold text-[#C59B27] hover:text-[#0B1F44] whitespace-nowrap shrink-0 cursor-pointer transition-colors"
                >
                  Iniciar en Fase 1 →
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          4. PILARES ÉTICOS Y GARANTÍAS DE SERVICIO (GRILLA ABIERTA CON DIVISORES)
         ===================================================================== */}
      <section className="py-16 sm:py-24 bg-[#F5F7FA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.2em] uppercase text-[#C59B27] mb-3">
                <span className="w-8 h-[2px] bg-[#D4AF37]" />
                <span>Compromiso Institucional</span>
              </div>
              <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#0B1F44]">
                Pilares Éticos y Garantías de Servicio
              </h2>
            </div>
            <Link
              to="/consultoria"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#0B1F44] hover:text-[#C59B27] transition-colors border-b-2 border-[#D4AF37] pb-1 whitespace-nowrap"
            >
              <span>Explorar líneas de consultoría</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 border-t border-b border-slate-200 divide-y md:divide-y-0 md:divide-x divide-slate-200">
            <div className="divide-y divide-slate-200">
              {ETHICAL_PILLARS.slice(0, 2).map((pillar) => {
                const Icon = ETHICAL_ICONS[pillar.id] ?? ShieldCheck;
                return (
                  <div key={pillar.id} className="py-8 md:pr-10">
                    <div className="flex items-center gap-3 text-[#C59B27]">
                      <Icon className="w-5 h-5 shrink-0" aria-hidden="true" />
                      <span className="text-xs font-bold uppercase tracking-[0.16em]">
                        {pillar.subtitle}
                      </span>
                    </div>
                    <h3 className="font-serif text-2xl font-bold text-[#0B1F44] mt-3">
                      {pillar.title}
                    </h3>
                    <p className="text-sm sm:text-base text-slate-600 leading-relaxed mt-3">
                      {pillar.description}
                    </p>
                  </div>
                );
              })}
            </div>

            <div className="divide-y divide-slate-200">
              {ETHICAL_PILLARS.slice(2, 4).map((pillar) => {
                const Icon = ETHICAL_ICONS[pillar.id] ?? ShieldCheck;
                return (
                  <div key={pillar.id} className="py-8 md:pl-10">
                    <div className="flex items-center gap-3 text-[#C59B27]">
                      <Icon className="w-5 h-5 shrink-0" aria-hidden="true" />
                      <span className="text-xs font-bold uppercase tracking-[0.16em]">
                        {pillar.subtitle}
                      </span>
                    </div>
                    <h3 className="font-serif text-2xl font-bold text-[#0B1F44] mt-3">
                      {pillar.title}
                    </h3>
                    <p className="text-sm sm:text-base text-slate-600 leading-relaxed mt-3">
                      {pillar.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Cierre ejecutivo */}
          <div
            className="mt-16 rounded-3xl text-white px-6 py-10 sm:px-12 sm:py-12 flex flex-col lg:flex-row lg:items-center justify-between gap-8 border border-[#D4AF37]/35 shadow-executive"
            style={{
              background:
                'linear-gradient(118deg, #081836 0%, #0D2450 58%, #163774 100%)',
            }}
          >
            <div className="max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#E2C05B]">
                Agenda Directiva
              </p>
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-white mt-2">
                Converse con el comité fundador sobre la hoja de ruta de su
                organización.
              </h2>
            </div>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 shrink-0">
              <button
                type="button"
                onClick={() => onOpenDiagnostic('Diagnóstico Ejecutivo 360°')}
                className="btn-gold inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-lg text-sm font-semibold shadow-gold-glow cursor-pointer"
              >
                <span>Solicitar Diagnóstico</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
              <Link
                to="/contacto"
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-lg border border-[#E2C05B]/75 bg-[#07142C]/35 hover:bg-[#D4AF37]/15 text-white text-sm font-semibold transition-colors"
              >
                <span>Contacto Corporativo</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <PartnerDetailDrawer
        partner={selectedPartner}
        onClose={() => setSelectedPartner(null)}
        onScheduleWithPartner={(line) => onOpenDiagnostic(line)}
      />
    </div>
  );
};
