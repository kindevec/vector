import React from 'react';

interface VectorLogoProps {
  variant?: 'light' | 'dark';
  size?: 'sm' | 'md';
  showSubtitle?: boolean;
}

export const VectorLogo: React.FC<VectorLogoProps> = ({
  variant = 'light',
  size = 'md',
  showSubtitle = true,
}) => {
  const textColor = variant === 'light' ? 'text-white' : 'text-[#0B1F44]';
  const iconSize = size === 'sm' ? 'w-9 h-9' : 'w-11 h-11';
  const textSize = size === 'sm' ? 'text-lg' : 'text-xl sm:text-2xl';

  return (
    <span className="inline-flex items-center gap-3 whitespace-nowrap shrink-0 select-none group">
      <svg
        className={`${iconSize} shrink-0 transition-transform duration-300 group-hover:scale-105`}
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <defs>
          <linearGradient
            id="vectorLogoGold1"
            x1="8"
            y1="6"
            x2="56"
            y2="58"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="#F6E29E" />
            <stop offset="50%" stopColor="#D4AF37" />
            <stop offset="100%" stopColor="#9E7B1C" />
          </linearGradient>
          <linearGradient
            id="vectorLogoGold2"
            x1="16"
            y1="12"
            x2="48"
            y2="54"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="#FFF2C2" />
            <stop offset="55%" stopColor="#E0BE58" />
            <stop offset="100%" stopColor="#B68B1D" />
          </linearGradient>
        </defs>
        <path
          d="M8 14L32 56L56 14H47.5L32 41.5L16.5 14H8Z"
          fill="url(#vectorLogoGold1)"
        />
        <path
          d="M21 14L32 33.5L43 14H37.8L32 24.4L26.2 14H21Z"
          fill="url(#vectorLogoGold2)"
        />
        <path
          d="M12.5 10H23.5L32 25L40.5 10H51.5"
          stroke="url(#vectorLogoGold2)"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          opacity="0.85"
        />
      </svg>
      <span className="leading-none text-left">
        <span
          className={`block font-bold tracking-[0.2em] ${textSize} ${textColor}`}
        >
          VECTOR
        </span>
        {showSubtitle && (
          <span className="hidden sm:block text-[9.5px] sm:text-[10px] tracking-[0.22em] text-[#E2C05B] font-medium mt-1 uppercase">
            Consultoría Estratégica
          </span>
        )}
      </span>
    </span>
  );
};
