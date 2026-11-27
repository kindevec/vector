import React from 'react';
import { NavLink } from 'react-router-dom';
import { Home, Building2, Briefcase, BookOpen, Mail } from 'lucide-react';
import { NAVIGATION_ITEMS, RoutePath } from '../data/vectorData';

const ICON_MAP: Record<RoutePath, React.ComponentType<{ className?: string }>> = {
  '/': Home,
  '/la-firma': Building2,
  '/consultoria': Briefcase,
  '/articulos': BookOpen,
  '/contacto': Mail,
};

export const MobileBottomNav: React.FC = () => {
  return (
    <nav
      aria-label="Navegación móvil"
      className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-[#07142C]/95 backdrop-blur-md border-t border-[#D4AF37]/25 pb-safe"
    >
      <div className="grid grid-cols-5 h-16 max-w-md mx-auto">
        {NAVIGATION_ITEMS.map((item) => {
          const Icon = ICON_MAP[item.path];
          return (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === '/'}
              className={({ isActive }) =>
                `relative flex flex-col items-center justify-center gap-1 min-h-[44px] px-1 transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37] ${
                  isActive
                    ? 'text-[#F0D98C]'
                    : 'text-slate-300 hover:text-white'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="absolute top-0 left-3 right-3 h-[2px] bg-[#D4AF37] rounded-b-full"
                    />
                  )}
                  <Icon className="w-5 h-5 shrink-0" aria-hidden="true" />
                  <span className="text-[10.5px] font-medium leading-none whitespace-nowrap">
                    {item.shortLabel}
                  </span>
                </>
              )}
            </NavLink>
          );
        })}
      </div>
    </nav>
  );
};
