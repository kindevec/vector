import React from 'react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { CORPORATE_CONTACT } from '../data/vectorData';

export const HeroArchitecturalVisual: React.FC = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55, delay: 0.12 }}
      className="relative w-full"
    >
      {/* Subtle architectural ambient glow */}
      <div
        aria-hidden="true"
        className="absolute -top-10 -right-8 w-72 h-72 rounded-full bg-[#C59B48]/15 blur-3xl pointer-events-none"
      />

      {/* Single-surface architectural artwork (no nested boxes) */}
      <div className="relative rounded-3xl overflow-hidden border border-white/10 bg-[#0F1A2E]/85">
        <div className="aspect-[4/3] w-full relative">
          <svg
            viewBox="0 0 640 480"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="w-full h-full object-cover"
            role="img"
            aria-label="Composición arquitectónica y vector ascendente de rentabilidad corporativa VECTOR"
          >
            <defs>
              <linearGradient id="skyObsidian" x1="0" y1="0" x2="640" y2="480" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#0A1120" />
                <stop offset="60%" stopColor="#12203B" />
                <stop offset="100%" stopColor="#09101E" />
              </linearGradient>
              <linearGradient id="towerGlassA" x1="180" y1="80" x2="360" y2="460" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#1E355E" stopOpacity="0.95" />
                <stop offset="100%" stopColor="#0B1528" stopOpacity="0.95" />
              </linearGradient>
              <linearGradient id="towerGlassB" x1="350" y1="40" x2="540" y2="460" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#264375" stopOpacity="0.9" />
                <stop offset="100%" stopColor="#0C172B" stopOpacity="0.98" />
              </linearGradient>
              <linearGradient id="champagneBeam" x1="60" y1="390" x2="560" y2="95" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#C59B48" stopOpacity="0.2" />
                <stop offset="55%" stopColor="#DFBF7A" stopOpacity="0.95" />
                <stop offset="100%" stopColor="#F5E1B0" stopOpacity="1" />
              </linearGradient>
            </defs>

            <rect width="640" height="480" fill="url(#skyObsidian)" />

            {/* Subtle structural grid lines */}
            <g stroke="#FFFFFF" strokeOpacity="0.06" strokeWidth="1">
              <line x1="0" y1="120" x2="640" y2="120" />
              <line x1="0" y1="240" x2="640" y2="240" />
              <line x1="0" y1="360" x2="640" y2="360" />
              <line x1="160" y1="0" x2="160" y2="480" />
              <line x1="320" y1="0" x2="320" y2="480" />
              <line x1="480" y1="0" x2="480" y2="480" />
            </g>

            {/* Architectural Corporate Towers */}
            <polygon points="88,480 88,215 190,175 190,480" fill="#101D35" stroke="#FFFFFF" strokeOpacity="0.08" />
            <polygon points="210,480 210,125 340,78 340,480" fill="url(#towerGlassA)" stroke="#C59B48" strokeOpacity="0.25" />
            <polygon points="356,480 356,52 518,112 518,480" fill="url(#towerGlassB)" stroke="#C59B48" strokeOpacity="0.35" />
            <polygon points="530,480 530,190 612,220 612,480" fill="#0F1C33" stroke="#FFFFFF" strokeOpacity="0.08" />

            {/* Facade horizontal glazing bands */}
            <g stroke="#93C5FD" strokeOpacity="0.14" strokeWidth="1">
              <line x1="224" y1="165" x2="326" y2="132" />
              <line x1="224" y1="210" x2="326" y2="177" />
              <line x1="224" y1="255" x2="326" y2="222" />
              <line x1="224" y1="300" x2="326" y2="267" />
              <line x1="224" y1="345" x2="326" y2="312" />
              <line x1="374" y1="115" x2="500" y2="160" />
              <line x1="374" y1="165" x2="500" y2="210" />
              <line x1="374" y1="215" x2="500" y2="260" />
              <line x1="374" y1="265" x2="500" y2="310" />
              <line x1="374" y1="315" x2="500" y2="360" />
            </g>

            {/* Primary Upward Vector Trajectory */}
            <path
              d="M54 388 C165 362, 232 288, 314 242 C386 201, 452 168, 558 92"
              stroke="url(#champagneBeam)"
              strokeWidth="3.2"
              strokeLinecap="round"
            />
            {/* Arrowhead at apex */}
            <path
              d="M538 88 L562 89 L554 112"
              stroke="#F5E1B0"
              strokeWidth="3.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />

            {/* Strategic Inflection Nodes */}
            <circle cx="195" cy="316" r="5" fill="#0A1120" stroke="#DFBF7A" strokeWidth="2.5" />
            <circle cx="340" cy="227" r="5.5" fill="#0A1120" stroke="#DFBF7A" strokeWidth="2.5" />
            <circle cx="468" cy="154" r="6" fill="#C59B48" stroke="#F8FAFC" strokeWidth="2" />
          </svg>

          {/* Measured bottom scrim for clear executive typography */}
          <div className="absolute inset-x-0 bottom-0 h-36 bg-gradient-to-t from-[#0A1120] via-[#0A1120]/85 to-transparent" />

          {/* Clean unboxed footer caption inside artwork */}
          <div className="absolute inset-x-0 bottom-0 p-6 sm:p-7 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <p className="text-xs font-medium text-[#DFBF7A] tracking-wide">
                Dirección Ejecutiva · {CORPORATE_CONTACT.managingPartner}
              </p>
              <p className="text-sm sm:text-base font-medium text-white mt-1">
                Estrategia, disciplina financiera y ejecución en directorio.
              </p>
            </div>

            <Link
              to="/la-firma"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-200 hover:text-[#DFBF7A] whitespace-nowrap shrink-0 transition-colors"
            >
              <span>Conocer la firma</span>
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </Link>
          </div>
        </div>

        {/* Hairline metric strip directly integrated in the single surface */}
        <div className="grid grid-cols-3 divide-x divide-white/10 border-t border-white/10 bg-[#0A1120]/70">
          <div className="px-4 py-4 sm:px-6">
            <p className="text-lg sm:text-xl font-semibold text-white tabular-nums">
              +42%
            </p>
            <p className="text-xs text-slate-400 mt-0.5">Eficiencia operativa</p>
          </div>
          <div className="px-4 py-4 sm:px-6">
            <p className="text-lg sm:text-xl font-semibold text-[#DFBF7A] tabular-nums">
              +$520M
            </p>
            <p className="text-xs text-slate-400 mt-0.5">Valor generado</p>
          </div>
          <div className="px-4 py-4 sm:px-6">
            <p className="text-lg sm:text-xl font-semibold text-white tabular-nums">
              96%
            </p>
            <p className="text-xs text-slate-400 mt-0.5">Retención B2B</p>
          </div>
        </div>
      </div>
    </motion.div>
  );
};
