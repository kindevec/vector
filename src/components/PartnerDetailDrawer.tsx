import React, { useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { X, ArrowRight, Check, Award, Briefcase } from 'lucide-react';
import { FoundingPartner } from '../data/vectorData';

interface PartnerDetailDrawerProps {
  partner: FoundingPartner | null;
  onClose: () => void;
  onScheduleWithPartner: (consultingLine: string) => void;
}

export const PartnerDetailDrawer: React.FC<PartnerDetailDrawerProps> = ({
  partner,
  onClose,
  onScheduleWithPartner,
}) => {
  useEffect(() => {
    if (!partner) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [partner, onClose]);

  return (
    <AnimatePresence>
      {partner && (
        <div
          className="fixed inset-0 z-50 flex justify-end bg-[#07142C]/75 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="partner-drawer-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) onClose();
          }}
        >
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="w-full max-w-xl h-full bg-white text-[#0B1F44] shadow-2xl border-l border-[#D4AF37]/30 overflow-y-auto flex flex-col"
          >
            {/* Header */}
            <div className="sticky top-0 z-10 bg-[#0B1F44] px-6 py-5 flex items-start justify-between border-b border-[#D4AF37]/30">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#E2C05B]">
                  Reseña Ejecutiva · {partner.experience}
                </p>
                <h2
                  id="partner-drawer-title"
                  className="font-serif text-2xl font-bold text-white mt-0.5"
                >
                  {partner.name}
                </h2>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label={`Cerrar reseña de ${partner.name}`}
                className="p-2 rounded-lg text-slate-300 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            {/* Body (Single scroll container, zero nested scrollbars) */}
            <div className="p-6 sm:p-8 space-y-7 flex-1">
              <div className="flex flex-col sm:flex-row gap-5 items-start pb-6 border-b border-slate-200">
                <div className="w-28 aspect-square rounded-2xl overflow-hidden bg-slate-100 shrink-0">
                  <img
                    src={partner.imageUrl}
                    alt={partner.name}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover object-top"
                  />
                </div>
                <div>
                  <p className="text-sm font-bold text-[#0B1F44]">
                    {partner.role}
                  </p>
                  <p className="text-xs font-semibold text-[#C59B27] uppercase tracking-wider mt-1.5">
                    {partner.specialty}
                  </p>
                  <p className="text-xs text-slate-500 mt-2">
                    Práctica liderada: {partner.consultingLine}
                  </p>
                </div>
              </div>

              <div className="space-y-4">
                <h3 className="text-xs font-bold uppercase tracking-[0.18em] text-[#C59B27]">
                  Enfoque Directivo
                </h3>
                {partner.fullBio.map((paragraph) => (
                  <p
                    key={paragraph}
                    className="text-sm text-slate-600 leading-relaxed"
                  >
                    {paragraph}
                  </p>
                ))}
              </div>

              <div className="pt-5 border-t border-slate-200 space-y-3">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-[#0B1F44]">
                  <Award className="w-4 h-4 text-[#C59B27]" aria-hidden="true" />
                  <span>Credenciales y Gobierno</span>
                </div>
                <ul className="space-y-2.5">
                  {partner.credentials.map((cred) => (
                    <li
                      key={cred}
                      className="flex items-start gap-2.5 text-sm text-slate-700"
                    >
                      <Check
                        className="w-4 h-4 text-[#C59B27] mt-0.5 shrink-0"
                        aria-hidden="true"
                      />
                      <span>{cred}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-5 border-t border-slate-200 space-y-3">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-[#0B1F44]">
                  <Briefcase
                    className="w-4 h-4 text-[#C59B27]"
                    aria-hidden="true"
                  />
                  <span>Mandatos Destacados</span>
                </div>
                <ul className="space-y-2.5">
                  {partner.keyMandates.map((mandate) => (
                    <li
                      key={mandate}
                      className="flex items-start gap-2.5 text-sm text-slate-700"
                    >
                      <span
                        aria-hidden="true"
                        className="w-1.5 h-1.5 rounded-full bg-[#D4AF37] mt-2 shrink-0"
                      />
                      <span>{mandate}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Footer Action */}
            <div className="p-6 bg-[#F5F7FA] border-t border-slate-200 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2.5 rounded-lg text-sm font-medium text-slate-600 hover:bg-slate-200/70 transition-colors cursor-pointer"
              >
                Cerrar reseña
              </button>
              <button
                type="button"
                onClick={() => {
                  const line = partner.consultingLine;
                  onClose();
                  onScheduleWithPartner(line);
                }}
                className="btn-gold inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-lg text-sm font-semibold shadow-gold-glow cursor-pointer"
              >
                <span>Agendar con {partner.name.split(' ')[0]}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
