import React from 'react';
import { useLocation } from 'react-router-dom';
import { MessageCircle } from 'lucide-react';
import { CORPORATE_CONTACT } from '../data/vectorData';
import { buildWhatsAppUrl, resolveWhatsAppContext } from '../utils/consultation';

export const WhatsAppFloatingButton: React.FC = () => {
  const { pathname, search } = useLocation();
  const contextService = resolveWhatsAppContext(pathname, search);

  // Placeholder oficial https://wa.me/593999999999?text=... definido en CORPORATE_CONTACT
  const href = buildWhatsAppUrl(CORPORATE_CONTACT.whatsappPhone, {
    serviceName: contextService,
  });

  return (
    <div className="fixed bottom-20 right-4 sm:right-5 md:bottom-6 md:right-6 z-40 group flex items-center gap-2.5">
      {/* Tooltip sutil desktop/hover */}
      <span
        role="tooltip"
        className="hidden sm:inline-flex items-center px-3.5 py-2 rounded-full bg-[#0B1F44] text-[#F0D98C] text-xs font-semibold border border-[#D4AF37]/45 shadow-executive opacity-0 translate-x-2 pointer-events-none group-hover:opacity-100 group-hover:translate-x-0 group-focus-within:opacity-100 group-focus-within:translate-x-0 transition-all duration-200 whitespace-nowrap"
      >
        Conversar con un Socio
      </span>

      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Conversar con un Socio por WhatsApp (${contextService})`}
        title="Conversar con un Socio"
        className="relative flex items-center gap-2.5 bg-white hover:bg-[#0B1F44] sm:pl-4 sm:pr-2.5 p-2 rounded-full shadow-executive border border-[#D4AF37]/60 transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]"
      >
        <div className="text-left hidden md:block">
          <p className="text-xs font-bold text-[#0B1F44] group-hover:text-white leading-tight transition-colors">
            Conversar con un Socio
          </p>
          <p className="text-[10.5px] text-slate-500 group-hover:text-[#F0D98C] leading-tight transition-colors">
            Atención ejecutiva directa
          </p>
        </div>
        <span className="w-10 h-10 rounded-full bg-[#0B1F44] group-hover:bg-[#D4AF37] text-[#E2C05B] group-hover:text-[#07142C] flex items-center justify-center transition-colors shadow-md">
          <MessageCircle className="w-5 h-5" aria-hidden="true" />
        </span>
      </a>
    </div>
  );
};
