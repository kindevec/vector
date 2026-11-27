import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useInView } from 'motion/react';
import {
  ArrowRight,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Cpu,
  Network,
  Settings,
  ShieldCheck,
} from 'lucide-react';
import {
  CONSULTING_LINES,
  EXECUTIVE_TESTIMONIALS,
  FEATURED_ARTICLES,
  FOUNDING_PARTNERS,
  HERO_MEDIA,
  IMPACT_METRICS,
} from '../data/vectorData';
import { easeOutCubicValue, stepCarouselIndex } from '../utils/consultation';

interface HomePageProps {
  onOpenDiagnostic: (defaultLine?: string) => void;
}

const PILLAR_ICONS: Record<'estrategia' | 'operaciones' | 'innovacion', React.ComponentType<{ className?: string }>> = {
  estrategia: Network,
  operaciones: Settings,
  innovacion: Cpu,
};

const AnimatedMetricValue: React.FC<{
  prefix: string;
  target: number;
  suffix: string;
}> = ({ prefix, target, suffix }) => {
  const ref = useRef<HTMLSpanElement | null>(null);
  const isInView = useInView(ref, { once: true, margin: '-40px' });
  const [displayValue, setDisplayValue] = useState<number>(target);

  useEffect(() => {
    if (!isInView) return;
    let rafId = 0;
    const duration = 1100;
    const start = performance.now();

    const step = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      setDisplayValue(easeOutCubicValue(progress, target));
      if (progress < 1) {
        rafId = requestAnimationFrame(step);
      }
    };

    setDisplayValue(0);
    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [isInView, target]);

  return (
    <span ref={ref} className="tabular-nums">
      {prefix}
      {displayValue}
      {suffix}
    </span>
  );
};

export const HomePage: React.FC<HomePageProps> = ({ onOpenDiagnostic }) => {
  const [activeTestimonialIdx, setActiveTestimonialIdx] = useState(0);
  const currentTestimonial = EXECUTIVE_TESTIMONIALS[activeTestimonialIdx];

  const handlePrevTestimonial = () => {
    setActiveTestimonialIdx((prev) =>
      stepCarouselIndex(prev, 'prev', EXECUTIVE_TESTIMONIALS.length)
    );
  };

  const handleNextTestimonial = () => {
    setActiveTestimonialIdx((prev) =>
      stepCarouselIndex(prev, 'next', EXECUTIVE_TESTIMONIALS.length)
    );
  };

  return (
    <div className="w-full bg-white">
      {/* =====================================================================
          1. HERO SECTION CON ARQUITECTURA LUMINOSA Y MÁSCARAS GEOMÉTRICAS
         ===================================================================== */}
      <section
        id="inicio"
        className="relative pt-14 sm:pt-20 lg:pt-24 pb-40 sm:pb-44 lg:pb-48 overflow-hidden"
        style={{
          background:
            'linear-gradient(118deg, #081836 0%, #0D2450 48%, #163774 100%)',
        }}
      >
        {/* Fondo arquitectónico luminoso a la derecha */}
        <div className="absolute inset-0 pointer-events-none select-none overflow-hidden">
          <div className="absolute -top-24 right-0 w-[68%] h-[78%] bg-sky-400/20 blur-[110px] rounded-full" />
          <div className="absolute top-1/3 left-1/4 w-96 h-96 bg-[#D4AF37]/10 blur-[120px] rounded-full" />

          <div className="hidden md:block absolute top-0 right-0 w-[58%] lg:w-[52%] h-[68%] hero-sky-mask overflow-hidden">
            <img
              src={HERO_MEDIA.skylineBackdrop}
              alt="Arquitectura corporativa moderna de rascacielos iluminados"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover object-center opacity-75 scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#0C224B] via-[#132C5E]/55 to-sky-900/25" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0D234D] via-transparent to-[#091A3B]/50" />
            <div className="absolute inset-y-0 left-0 w-full border-l-2 border-[#E2C05B]/40 transform -skew-x-[10deg] origin-top-left" />
          </div>

          <svg
            className="absolute inset-0 w-full h-full opacity-20"
            xmlns="http://www.w3.org/2000/svg"
            preserveAspectRatio="none"
          >
            <line
              x1="0"
              y1="62%"
              x2="100%"
              y2="34%"
              stroke="#D4AF37"
              strokeWidth="0.75"
            />
            <line
              x1="12%"
              y1="100%"
              x2="46%"
              y2="0"
              stroke="#93C5FD"
              strokeWidth="0.6"
            />
          </svg>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* BLOQUE SUPERIOR DEL HERO */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="max-w-3xl"
          >
            <p className="inline-block text-[11px] sm:text-xs font-semibold tracking-[0.16em] text-[#F0D98C] uppercase mb-5 border border-[#E2C05B]/45 bg-[#07142C]/55 px-4 py-1.5 rounded-full backdrop-blur-md">
              Firma de Consultoría Estratégica · Eficiencia Operacional · Transformación
            </p>

            <h1 className="font-serif text-4xl sm:text-5xl lg:text-[3.65rem] font-bold text-white leading-[1.1] tracking-tight mb-5">
              TRANSFORMACIÓN ESTRATÉGICA QUE ACELERA SU NEGOCIO.
            </h1>

            <p className="text-lg sm:text-xl lg:text-2xl font-medium text-sky-100/95 leading-snug mb-4">
              Estrategia, Eficiencia y Gobierno Corporativo para Líderes Empresariales.
            </p>

            <p className="text-sm sm:text-base text-slate-300 max-w-2xl leading-relaxed mb-8">
              Acompañamos a empresarios, directores y juntas directivas en la evolución
              integral de sus organizaciones, articulando estrategia, operaciones,
              innovación, tecnología y asesoramiento especializado.
            </p>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
              <button
                type="button"
                onClick={() => onOpenDiagnostic('Diagnóstico Ejecutivo 360°')}
                className="btn-gold px-7 py-3.5 rounded-lg text-sm sm:text-base font-semibold shadow-gold-glow inline-flex items-center justify-center gap-2.5 cursor-pointer"
              >
                <span>Solicitar Diagnóstico</span>
                <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </button>

              <Link
                to="/consultoria"
                className="px-7 py-3.5 rounded-lg text-sm sm:text-base font-semibold text-white border border-[#E2C05B]/75 bg-[#07142C]/40 hover:bg-[#D4AF37]/15 hover:border-[#F0D98C] backdrop-blur-sm transition-all inline-flex items-center justify-center gap-2"
              >
                <span>Explorar Líneas de Consultoría</span>
                <ArrowUpRight
                  className="w-4 h-4 text-[#E2C05B] shrink-0"
                  aria-hidden="true"
                />
              </Link>
            </div>
          </motion.div>

          {/* ===================================================================
              MOSAICO DE MÁSCARAS GEOMÉTRICAS DIAGONALES + KPIs FLOTANTES
             =================================================================== */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.12 }}
            className="relative mt-14 lg:mt-16"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-0 items-center">
              {/* COLUMNA IZQUIERDA (2 paneles apilados) */}
              <div className="lg:col-span-4 grid grid-cols-2 lg:grid-cols-1 gap-4 lg:gap-3.5 lg:-mr-6 z-10">
                <div className="gold-mask-frame slant-left-top h-44 sm:h-48 lg:h-[186px]">
                  <div className="gold-mask-inner slant-left-top group">
                    <img
                      src={HERO_MEDIA.strategySession}
                      alt="Sesión de planificación estratégica con directivos"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#07142C]/80 via-transparent to-transparent" />
                    <span className="absolute bottom-2.5 left-5 text-[11px] font-medium tracking-wider uppercase text-[#F0D98C] bg-[#07142C]/70 px-2.5 py-0.5 rounded backdrop-blur-sm">
                      Planificación C-Level
                    </span>
                  </div>
                </div>

                <div className="gold-mask-frame slant-left-bottom h-44 sm:h-48 lg:h-[168px] lg:-ml-4">
                  <div className="gold-mask-inner slant-left-bottom group">
                    <img
                      src={HERO_MEDIA.governanceMeeting}
                      alt="Reunión ejecutiva de eficiencia operacional"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#07142C]/80 via-transparent to-transparent" />
                    <span className="absolute bottom-2.5 left-6 text-[11px] font-medium tracking-wider uppercase text-sky-100 bg-[#07142C]/70 px-2.5 py-0.5 rounded backdrop-blur-sm">
                      Gobierno Corporativo
                    </span>
                  </div>
                </div>
              </div>

              {/* COLUMNA CENTRAL DESTACADA: Gabriela Barragán */}
              <div className="lg:col-span-5 relative z-20 lg:-mx-3">
                <div className="gold-mask-frame slant-center-hero h-[340px] sm:h-[400px] lg:h-[388px] shadow-2xl">
                  <div className="gold-mask-inner slant-center-hero group bg-white">
                    <img
                      src={HERO_MEDIA.gabrielaPortrait}
                      alt="Gabriela Barragán, Socia Principal de VECTOR"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover object-top scale-[1.08] origin-top transition-transform duration-700 group-hover:scale-[1.12]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#07142C]/85 via-[#0B1F44]/10 to-transparent" />
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => onOpenDiagnostic('Estrategia & Gobierno')}
                  className="glass-kpi absolute bottom-4 left-4 sm:left-6 lg:left-10 px-4 py-2.5 rounded-xl flex items-center gap-3 text-left hover:border-[#F0D98C] transition-all group cursor-pointer"
                >
                  <span className="w-9 h-9 rounded-full bg-[#D4AF37]/20 border border-[#E2C05B]/70 flex items-center justify-center text-[#F0D98C] font-serif font-bold text-sm shrink-0">
                    GB
                  </span>
                  <div>
                    <p className="text-white font-semibold text-sm leading-tight group-hover:text-[#F0D98C] transition-colors">
                      Gabriela Barragán
                    </p>
                    <p className="text-[11px] text-[#F0D98C]/95 tracking-wide">
                      Socia Principal · Dirección Estratégica
                    </p>
                  </div>
                </button>

                <div className="glass-kpi absolute top-5 right-4 sm:right-6 lg:-right-6 px-4 py-2.5 rounded-xl flex items-center gap-3 z-30">
                  <span className="text-2xl sm:text-[26px] font-bold text-[#E2C05B] leading-none tabular-nums">
                    +42%
                  </span>
                  <span className="text-[11px] text-slate-100 leading-tight font-medium">
                    Eficiencia
                    <br />
                    Operativa
                  </span>
                </div>
              </div>

              {/* COLUMNA DERECHA: Skyline corporativo + KPIs */}
              <div className="lg:col-span-3 relative lg:-ml-6 z-10">
                <div className="gold-mask-frame slant-right-hero h-56 sm:h-64 lg:h-[364px]">
                  <div className="gold-mask-inner slant-right-hero group">
                    <img
                      src={HERO_MEDIA.financialDistrict}
                      alt="Distrito financiero y expansión corporativa"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#07142C]/90 via-[#0B1F44]/25 to-sky-900/20" />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2.5 absolute bottom-4 left-4 right-4 lg:left-7 lg:right-5 z-20">
                  <div className="glass-kpi rounded-xl px-3 py-2.5 text-center">
                    <p className="text-lg sm:text-xl font-bold text-white leading-none tabular-nums">
                      150<span className="text-[#E2C05B]">+</span>
                    </p>
                    <p className="text-[10px] text-slate-200 mt-1 leading-tight">
                      Empresas Transformadas
                    </p>
                  </div>
                  <div className="glass-kpi rounded-xl px-3 py-2.5 text-center">
                    <p className="text-lg sm:text-xl font-bold text-white leading-none tabular-nums">
                      96<span className="text-[#E2C05B]">%</span>
                    </p>
                    <p className="text-[10px] text-slate-200 mt-1 leading-tight">
                      Retención B2B
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* =====================================================================
          2. TRES PILARES DE IMPACTO (SUPERPUESTOS ENTRE HERO Y SECCIÓN BLANCA)
         ===================================================================== */}
      <section
        id="pilares"
        aria-label="Líneas de Consultoría"
        className="relative z-20 -mt-28 sm:-mt-32 pb-16 sm:pb-20"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-7">
            {CONSULTING_LINES.map((line, index) => {
              const Icon = PILLAR_ICONS[line.id];
              return (
                <motion.article
                  key={line.id}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-40px' }}
                  transition={{ duration: 0.4, delay: index * 0.08 }}
                  className="group relative bg-[#0F254E] hover:bg-[#132C5E] rounded-2xl p-7 lg:p-8 border border-[#D4AF37]/35 hover:border-[#E2C05B] shadow-executive transition-all duration-300 hover:-translate-y-1.5 overflow-hidden flex flex-col justify-between"
                >
                  <div className="absolute top-0 left-0 right-0 h-1 gold-line-top" />
                  <div>
                    <div className="w-14 h-14 rounded-xl bg-[#07142C]/70 border border-[#D4AF37]/40 flex items-center justify-center mb-6 group-hover:scale-105 group-hover:border-[#E2C05B] transition-all">
                      <Icon className="w-7 h-7 text-[#E2C05B]" aria-hidden="true" />
                    </div>
                    <h2 className="text-xl font-bold text-white mb-2.5 group-hover:text-[#F0D98C] transition-colors">
                      {line.title}
                    </h2>
                    <p className="text-sm text-slate-300 leading-relaxed mb-6">
                      {line.description}
                    </p>
                  </div>

                  <Link
                    to={`/consultoria?linea=${line.id}`}
                    className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#E2C05B] hover:text-[#F0D98C] transition-colors"
                  >
                    <span>Explorar alcance y entregables</span>
                    <ArrowRight
                      className="w-4 h-4 transition-transform group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </Link>
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>

      {/* =====================================================================
          3. TRAYECTORIA Y RESULTADOS DE ALTO IMPACTO (FONDO BLANCO)
         ===================================================================== */}
      <section id="resultados" className="py-14 sm:py-20 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.45 }}
              className="lg:col-span-6"
            >
              <div className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.2em] uppercase text-[#C59B27] mb-3">
                <span className="w-8 h-[2px] bg-[#D4AF37]" />
                <span>Impacto Medible B2B</span>
              </div>

              <h2 className="font-serif text-3xl sm:text-4xl lg:text-[2.6rem] font-bold text-[#0B1F44] leading-[1.15] mb-5">
                Trayectoria y Resultados de Alto Impacto
              </h2>

              <p className="text-slate-600 text-base leading-relaxed mb-10">
                Nuestra metodología integra rigor financiero, claridad
                jurídica-corporativa y ejecución operativa directa junto a la alta
                gerencia, garantizando retornos verificables desde el primer
                trimestre de intervención.
              </p>

              <div className="grid grid-cols-2 gap-x-8 gap-y-8 pt-6 border-t border-slate-200">
                {IMPACT_METRICS.map((metric) => (
                  <div key={metric.id}>
                    <p className="text-3xl sm:text-4xl lg:text-[2.75rem] font-bold text-[#0B1F44] tracking-tight leading-none">
                      <AnimatedMetricValue
                        prefix={metric.prefix}
                        target={metric.target}
                        suffix={metric.suffix}
                      />
                    </p>
                    <p className="text-sm font-medium text-slate-600 mt-2">
                      {metric.label}
                    </p>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.45, delay: 0.1 }}
              className="lg:col-span-6"
            >
              <div className="relative">
                <div className="hidden sm:block absolute -top-4 -right-4 w-44 h-44 border-t-2 border-r-2 border-[#D4AF37]/75 rounded-tr-3xl pointer-events-none" />
                <div className="hidden sm:block absolute -bottom-4 -left-4 w-40 h-40 border-b-2 border-l-2 border-[#132C5E]/35 rounded-bl-3xl pointer-events-none" />

                <div className="relative rounded-2xl overflow-hidden shadow-executive border border-slate-200/80">
                  <img
                    src={HERO_MEDIA.boardroom}
                    alt="Directivos en sala de juntas moderna de VECTOR"
                    referrerPolicy="no-referrer"
                    className="w-full h-[320px] sm:h-[400px] object-cover object-center"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#07142C]/70 via-transparent to-transparent" />

                  <div className="absolute bottom-5 left-5 right-5 sm:right-auto bg-white/95 backdrop-blur-md rounded-xl p-4 shadow-xl border border-[#D4AF37]/40 flex items-center gap-3.5 max-w-sm">
                    <div className="w-11 h-11 rounded-lg bg-[#0B1F44] text-[#E2C05B] flex items-center justify-center shrink-0">
                      <ShieldCheck className="w-6 h-6" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="text-xs font-bold uppercase tracking-wider text-[#0B1F44]">
                        Estándar de Gobernanza B2B
                      </p>
                      <p className="text-xs text-slate-600 mt-0.5">
                        Acompañamiento directo de socios con confidencialidad NDA
                        garantizada.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          4. SOCIOS FUNDADORES & TESTIMONIOS B2B (FONDO #F5F7FA)
         ===================================================================== */}
      <section
        id="socios"
        className="py-20 sm:py-24 bg-[#F5F7FA] border-t border-slate-200/70"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.2em] uppercase text-[#C59B27] mb-3">
                <span className="w-8 h-[2px] bg-[#D4AF37]" />
                <span>Dirección Ejecutiva</span>
              </div>
              <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#0B1F44] leading-tight">
                Socios Fundadores — Liderazgo Estratégico
              </h2>
              <p className="text-slate-600 text-base mt-3 leading-relaxed">
                VECTOR nace de la unión de tres profesionales con sólida
                trayectoria directiva, integrando visión legal-estratégica,
                excelencia operacional y transformación tecnológica en una sola
                firma.
              </p>
            </div>

            <Link
              to="/la-firma"
              className="self-start md:self-auto inline-flex items-center gap-2 text-sm font-semibold text-[#0B1F44] hover:text-[#C59B27] transition-colors border-b-2 border-[#D4AF37] pb-1 whitespace-nowrap"
            >
              <span>Conocer la firma y metodología</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6 lg:gap-7">
            {FOUNDING_PARTNERS.map((partner, idx) => (
              <motion.article
                key={partner.id}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.4, delay: idx * 0.08 }}
                className="group bg-white rounded-2xl overflow-hidden shadow-card-soft hover:shadow-executive border border-slate-200/80 transition-all duration-300 hover:-translate-y-1 flex flex-col"
              >
                <div className="partner-photo-wrap h-64 bg-white">
                  <img
                    src={partner.imageUrl}
                    alt={`${partner.name} - ${partner.role}`}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover object-top scale-[1.08] origin-top transition-transform duration-700 group-hover:scale-[1.12]"
                  />
                  <div className="partner-corner-tl absolute top-0 left-0 w-11 h-11 bg-gradient-to-br from-[#E2C05B] to-[#C59B27] opacity-95" />
                  <div className="partner-corner-br absolute bottom-0 right-0 w-14 h-14 bg-gradient-to-tl from-[#D4AF37] to-[#F0D98C] opacity-95" />
                  {partner.badge && (
                    <span className="absolute top-3 right-3 px-2.5 py-1 rounded-md bg-[#0B1F44]/85 text-[#F0D98C] text-[10px] font-semibold uppercase tracking-wider backdrop-blur-sm">
                      {partner.badge}
                    </span>
                  )}
                </div>

                <div className="p-6 flex-1 flex flex-col">
                  <h3 className="text-lg font-bold text-[#0B1F44]">
                    {partner.name}
                  </h3>
                  <p className="text-xs font-semibold text-[#C59B27] uppercase tracking-wider mt-1">
                    {partner.role}
                  </p>
                  <p
                    className={`text-xs text-slate-600 leading-relaxed mt-3.5 ${
                      partner.isQuote ? 'italic' : ''
                    }`}
                  >
                    {partner.quoteOrBio}
                  </p>
                  <div className="mt-auto pt-5 flex items-center justify-between border-t border-slate-100">
                    <span className="text-[11px] text-slate-500 font-medium">
                      {partner.experience}
                    </span>
                    <button
                      type="button"
                      onClick={() => onOpenDiagnostic(partner.role)}
                      className="text-xs font-semibold text-[#0B1F44] hover:text-[#C59B27] transition-colors cursor-pointer"
                    >
                      Agendar →
                    </button>
                  </div>
                </div>
              </motion.article>
            ))}

            {/* CARD 4: Carrusel Interactivo de Testimonios B2B con flechas laterales left-4 / right-4 */}
            <aside
              aria-label="Testimonios B2B"
              className="relative bg-[#0B1F44] rounded-2xl p-7 pb-20 border border-[#D4AF37]/50 shadow-executive flex flex-col justify-between overflow-hidden"
            >
              <div className="absolute -top-12 -right-12 w-36 h-36 bg-[#D4AF37]/15 blur-2xl rounded-full pointer-events-none" />
              <div className="absolute top-0 left-0 right-0 h-1 gold-line-top" />

              <div>
                <div className="flex items-center justify-between mb-5">
                  <svg
                    className="w-9 h-9 text-[#E2C05B] opacity-90"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                  >
                    <path d="M9.983 3v7.391c0 5.704-3.731 9.57-8.983 10.609l-.995-2.151c2.432-.917 3.995-3.638 3.995-5.849h-4v-10h9.983zm14.017 0v7.391c0 5.704-3.748 9.571-9 10.609l-.996-2.151c2.433-.917 3.996-3.638 3.996-5.849h-3.983v-10h9.983z" />
                  </svg>
                  <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#F0D98C]">
                    Casos B2B
                  </span>
                </div>

                <div className="min-h-[168px]">
                  <blockquote className="font-serif text-lg text-white leading-relaxed">
                    “{currentTestimonial.quote}”
                  </blockquote>
                  <div className="mt-6 pt-4 border-t border-white/15">
                    <p className="text-sm font-bold text-[#F0D98C]">
                      {currentTestimonial.authorName}
                    </p>
                    <p className="text-xs text-slate-300 mt-0.5">
                      {currentTestimonial.organization}
                    </p>
                  </div>
                </div>
              </div>

              {/* Flechas laterales circulares flanqueadas left-4 / right-4 */}
              <button
                type="button"
                onClick={handlePrevTestimonial}
                aria-label="Testimonio anterior"
                className="absolute left-4 bottom-5 z-20 w-11 h-11 rounded-full bg-[#07142C]/85 border border-white/20 hover:border-[#E2C05B] text-white hover:text-[#E2C05B] flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" aria-hidden="true" />
              </button>

              <div className="absolute bottom-9 left-1/2 -translate-x-1/2 flex items-center justify-center gap-2 z-10">
                {EXECUTIVE_TESTIMONIALS.map((item, i) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setActiveTestimonialIdx(i)}
                    aria-label={`Ver testimonio ${i + 1}`}
                    className={`h-1.5 rounded-full transition-all cursor-pointer ${
                      i === activeTestimonialIdx
                        ? 'w-6 bg-[#E2C05B]'
                        : 'w-2 bg-white/30 hover:bg-white/60'
                    }`}
                  />
                ))}
              </div>

              <button
                type="button"
                onClick={handleNextTestimonial}
                aria-label="Siguiente testimonio"
                className="absolute right-4 bottom-5 z-20 w-11 h-11 rounded-full bg-[#07142C]/85 border border-white/20 hover:border-[#E2C05B] text-white hover:text-[#E2C05B] flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" aria-hidden="true" />
              </button>
            </aside>
          </div>
        </div>
      </section>

      {/* =====================================================================
          5. ADELANTO DE ARTÍCULOS & CASOS DE ÉXITO + BANNER EJECUTIVO
         ===================================================================== */}
      <section className="py-16 sm:py-20 bg-white border-t border-slate-200/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          <div>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
              <div>
                <div className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.2em] uppercase text-[#C59B27] mb-3">
                  <span className="w-8 h-[2px] bg-[#D4AF37]" />
                  <span>Insights &amp; Casos de Éxito</span>
                </div>
                <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#0B1F44]">
                  Artículos Ejecutivos para la Alta Dirección
                </h2>
              </div>
              <Link
                to="/articulos"
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#0B1F44] hover:text-[#C59B27] transition-colors border-b-2 border-[#D4AF37] pb-1 whitespace-nowrap"
              >
                <span>Ver todos los artículos</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-7">
              {FEATURED_ARTICLES.map((article) => (
                <article
                  key={article.id}
                  className="bg-[#F5F7FA] rounded-2xl p-6 sm:p-7 border border-slate-200/80 flex flex-col justify-between transition-all duration-200 hover:-translate-y-1 hover:border-[#D4AF37]/60"
                >
                  <div>
                    <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                      <span className="font-semibold text-[#C59B27]">
                        {article.category}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{article.readTime}</span>
                    </div>

                    <h3 className="font-serif text-xl font-bold text-[#0B1F44] mt-3 leading-snug">
                      {article.title}
                    </h3>

                    <p className="text-sm text-slate-600 mt-3 leading-relaxed">
                      {article.excerpt}
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-slate-200/80 flex items-center justify-between gap-3">
                    <span className="text-xs font-semibold text-[#0B1F44]">
                      {article.impactTag}
                    </span>
                    <Link
                      to={`/articulos/${article.slug}`}
                      className="inline-flex items-center gap-1 text-xs font-bold text-[#C59B27] hover:text-[#0B1F44] whitespace-nowrap shrink-0 transition-colors"
                    >
                      <span>Leer</span>
                      <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </div>

          {/* Banner Ejecutivo de Cierre */}
          <div
            className="rounded-3xl text-white px-6 py-10 sm:px-12 sm:py-14 flex flex-col lg:flex-row lg:items-center justify-between gap-8 border border-[#D4AF37]/35 shadow-executive"
            style={{
              background:
                'linear-gradient(118deg, #081836 0%, #0D2450 58%, #163774 100%)',
            }}
          >
            <div className="max-w-2xl space-y-3">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#E2C05B]">
                Sesión de Diagnóstico Ejecutivo
              </p>
              <h2 className="font-serif text-2xl sm:text-4xl font-bold text-white leading-tight">
                Converse directamente con Gabriela Barragán y nuestro comité de
                socios.
              </h2>
              <p className="text-sm sm:text-base text-slate-200 leading-relaxed">
                Evaluamos estructura estratégica, márgenes operativos y ruta de
                transformación en una sesión reservada bajo acuerdo de
                confidencialidad (NDA).
              </p>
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
    </div>
  );
};
