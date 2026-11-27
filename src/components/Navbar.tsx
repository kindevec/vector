import React, { useEffect, useState } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { NAVIGATION_ITEMS } from '../data/vectorData';
import { VectorLogo } from './VectorLogo';

interface NavbarProps {
  onOpenDiagnostic: (defaultLine?: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenDiagnostic }) => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`md:sticky md:top-0 z-40 w-full transition-all duration-300 border-b ${
        scrolled
          ? 'bg-[#091834]/95 backdrop-blur-md border-[#D4AF37]/25 shadow-lg'
          : 'bg-[#0B1F44]/90 md:backdrop-blur-md border-white/10'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 md:h-20 flex items-center justify-between gap-3 md:gap-8">
        {/* Brand */}
        <Link
          to="/"
          className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37] rounded-md py-1 shrink-0"
          aria-label="VECTOR Inicio"
        >
          <VectorLogo variant="light" size="sm" showSubtitle={true} />
        </Link>

        {/* Desktop Links */}
        <nav
          aria-label="Navegación principal"
          className="hidden md:flex items-center gap-7 text-sm font-medium"
        >
          {NAVIGATION_ITEMS.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === '/'}
              className={({ isActive }) =>
                `relative py-1.5 whitespace-nowrap shrink-0 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37] rounded-sm ${
                  isActive
                    ? 'text-[#E2C05B] font-semibold'
                    : 'text-slate-200 hover:text-[#E2C05B]'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <span>{item.label}</span>
                  <span
                    aria-hidden="true"
                    className={`absolute left-0 right-0 bottom-0 h-[2px] bg-[#D4AF37] transition-transform duration-200 origin-left ${
                      isActive ? 'scale-x-100' : 'scale-x-0'
                    }`}
                  />
                </>
              )}
            </NavLink>
          ))}
        </nav>

        {/* Primary CTA */}
        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={() => onOpenDiagnostic('Diagnóstico Ejecutivo 360°')}
            className="inline-flex items-center gap-1.5 sm:gap-2 btn-gold px-3.5 sm:px-5 py-2 sm:py-2.5 rounded-lg text-xs sm:text-sm font-semibold shadow-gold-glow whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            <span className="sm:hidden">Diagnóstico</span>
            <span className="hidden sm:inline">Agendar Diagnóstico</span>
            <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" aria-hidden="true" />
          </button>
        </div>
      </div>
    </header>
  );
};
