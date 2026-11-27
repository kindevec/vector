import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowLeft, ArrowRight } from 'lucide-react';

interface PlaceholderPageProps {
  sectionKicker: string;
  title: string;
  description: string;
  plannedModules: string[];
  onOpenDiagnostic: (defaultLine?: string) => void;
}

export const PlaceholderPage: React.FC<PlaceholderPageProps> = ({
  sectionKicker,
  title,
  description,
  plannedModules,
  onOpenDiagnostic,
}) => {
  return (
    <div className="bg-[#F5F7FA]">
      <section
        className="text-white py-16 sm:py-24 border-b border-white/10"
        style={{
          background:
            'linear-gradient(118deg, #081836 0%, #0D2450 48%, #163774 100%)',
        }}
      >
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
          >
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#E2C05B]">
              {sectionKicker}
            </p>
            <h1 className="font-serif text-3xl sm:text-5xl font-bold text-white mt-3 leading-tight">
              {title}
            </h1>
            <p className="text-base sm:text-lg text-slate-200 max-w-2xl mt-5 leading-relaxed">
              {description}
            </p>
          </motion.div>
        </div>
      </section>

      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
        <div className="border-t border-slate-200 pt-8">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#C59B27]">
            Estructura preparada para la siguiente fase
          </p>
          <ul className="mt-6 divide-y divide-slate-200 border-b border-slate-200">
            {plannedModules.map((item, index) => (
              <li
                key={item}
                className="py-4 flex items-baseline gap-4 text-sm sm:text-base text-[#0B1F44]"
              >
                <span className="text-xs font-bold text-[#C59B27] tabular-nums">
                  0{index + 1}.
                </span>
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <div className="mt-10 flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
            <button
              type="button"
              onClick={() => onOpenDiagnostic('Diagnóstico Ejecutivo 360°')}
              className="btn-gold inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg text-sm font-semibold shadow-gold-glow cursor-pointer"
            >
              <span>Solicitar Diagnóstico</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
            <Link
              to="/"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-[#0B1F44] text-sm font-semibold transition-colors"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              <span>Volver al Inicio</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};
