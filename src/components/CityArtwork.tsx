import React, { useState } from 'react';
import { City } from '../types/weather';

interface CityArtworkProps {
  city: City;
  className?: string;
}

const THEME_PALETTES: Record<
  NonNullable<City['sceneTheme']>,
  { bg: string; hill1: string; hill2: string; accent: string }
> = {
  sunny: {
    bg: 'from-[#6B9FD6] via-[#93C5FD] to-[#DBEAFE]',
    hill1: '#4A7EB5',
    hill2: '#2E5A88',
    accent: '#FBBF24',
  },
  rainy: {
    bg: 'from-[#475569] via-[#64748B] to-[#94A3B8]',
    hill1: '#334155',
    hill2: '#1E293B',
    accent: '#93C5FD',
  },
  snowy: {
    bg: 'from-[#6B9FD6] via-[#CBD5E1] to-[#F1F5F9]',
    hill1: '#94A3B8',
    hill2: '#475569',
    accent: '#FFFFFF',
  },
  cloudy: {
    bg: 'from-[#64748B] via-[#94A3B8] to-[#CBD5E1]',
    hill1: '#475569',
    hill2: '#334155',
    accent: '#E2E8F0',
  },
  tropical: {
    bg: 'from-[#0284C7] via-[#38BDF8] to-[#BAE6FD]',
    hill1: '#0F766E',
    hill2: '#115E59',
    accent: '#FDE047',
  },
  skyline: {
    bg: 'from-[#1E293B] via-[#3B5B84] to-[#6B9FD6]',
    hill1: '#1E293B',
    hill2: '#0F172A',
    accent: '#FBBF24',
  },
  desert: {
    bg: 'from-[#D97706] via-[#F59E0B] to-[#FDE68A]',
    hill1: '#B45309',
    hill2: '#78350F',
    accent: '#FEF3C7',
  },
};

export const CityArtwork: React.FC<CityArtworkProps> = ({ city, className = '' }) => {
  const [imgFailed, setImgFailed] = useState(false);
  const themeKey = city.sceneTheme || 'skyline';
  const palette = THEME_PALETTES[themeKey];

  if (city.photoUrl && !imgFailed) {
    return (
      <div className={`relative overflow-hidden bg-[#EAF2FA] dark:bg-[#15191F] ${className}`}>
        <img
          src={city.photoUrl}
          alt={`${city.name}, ${city.country} manzarasi`}
          loading="lazy"
          referrerPolicy="no-referrer"
          onError={() => setImgFailed(true)}
          className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
        />
      </div>
    );
  }

  return (
    <div
      className={`relative overflow-hidden bg-gradient-to-br ${palette.bg} ${className}`}
      aria-label={`${city.name} atmosferik ko‘rinishi`}
    >
      <svg
        viewBox="0 0 400 220"
        preserveAspectRatio="xMidYMid slice"
        className="h-full w-full transition-transform duration-500 ease-out group-hover:scale-105"
        aria-hidden="true"
      >
        <circle cx="315" cy="58" r="24" fill={palette.accent} fillOpacity="0.88" />
        {themeKey === 'skyline' ? (
          <>
            <path
              d="M0 220V135H35V105H65V145H95V88H135V140H170V72H210V135H245V98H285V142H325V112H365V140H400V220H0Z"
              fill={palette.hill1}
              fillOpacity="0.7"
            />
            <path
              d="M0 220V160H50V132H88V165H142V118H188V168H236V128H292V166H345V142H400V220H0Z"
              fill={palette.hill2}
            />
          </>
        ) : (
          <>
            <path
              d="M0 155C65 125 115 110 185 138C255 166 325 112 400 135V220H0V155Z"
              fill={palette.hill1}
              fillOpacity="0.78"
            />
            <path
              d="M0 180C80 152 150 175 230 152C305 130 355 158 400 165V220H0V180Z"
              fill={palette.hill2}
            />
          </>
        )}
      </svg>
    </div>
  );
};
