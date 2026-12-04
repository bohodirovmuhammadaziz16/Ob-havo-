import React from 'react';
import { decodeWeatherCode } from '../services/forecast';

interface WeatherIconProps {
  code: number;
  isDay?: boolean;
  size?: number;
  className?: string;
}

export const WeatherIcon: React.FC<WeatherIconProps> = ({
  code,
  isDay = true,
  size = 44,
  className = '',
}) => {
  const { kind } = decodeWeatherCode(code);

  if (kind === 'clear') {
    if (!isDay) {
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 64 64"
          fill="none"
          aria-hidden="true"
          className={className}
        >
          <path
            d="M41.5 42.5C32.4 42.5 25 35.1 25 26C25 21.1 27.1 16.7 30.5 13.7C22.2 14.9 15.8 22 15.8 30.6C15.8 40 23.4 47.6 32.8 47.6C39.9 47.6 46 43.2 48.5 37C46.4 40.3 44.1 42.5 41.5 42.5Z"
            fill="#6B9FD6"
          />
          <circle cx="45" cy="19" r="2.2" fill="#93C5FD" />
          <circle cx="50" cy="26" r="1.5" fill="#93C5FD" />
        </svg>
      );
    }

    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 64 64"
        fill="none"
        aria-hidden="true"
        className={className}
      >
        <circle cx="32" cy="32" r="13" fill="#FBBF24" />
        <g stroke="#F59E0B" strokeWidth="3" strokeLinecap="round">
          <line x1="32" y1="9" x2="32" y2="14" />
          <line x1="32" y1="50" x2="32" y2="55" />
          <line x1="9" y1="32" x2="14" y2="32" />
          <line x1="50" y1="32" x2="55" y2="32" />
          <line x1="15.7" y1="15.7" x2="19.3" y2="19.3" />
          <line x1="44.7" y1="44.7" x2="48.3" y2="48.3" />
          <line x1="48.3" y1="15.7" x2="44.7" y2="19.3" />
          <line x1="19.3" y1="44.7" x2="15.7" y2="48.3" />
        </g>
      </svg>
    );
  }

  if (kind === 'partly-cloudy') {
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 64 64"
        fill="none"
        aria-hidden="true"
        className={className}
      >
        {isDay ? (
          <>
            <circle cx="24" cy="24" r="10" fill="#FBBF24" />
            <g stroke="#F59E0B" strokeWidth="2.5" strokeLinecap="round">
              <line x1="24" y1="8" x2="24" y2="11" />
              <line x1="8" y1="24" x2="11" y2="24" />
              <line x1="12.7" y1="12.7" x2="15" y2="15" />
              <line x1="35.3" y1="12.7" x2="33" y2="15" />
            </g>
          </>
        ) : (
          <path
            d="M27 28C22 28 18 24 18 19C18 16.5 19 14.3 20.6 12.7C16.2 13.4 13 17.2 13 21.7C13 26.8 17.1 30.9 22.2 30.9C25.9 30.9 29.1 28.7 30.5 25.6C29.5 27.1 28.3 28 27 28Z"
            fill="#6B9FD6"
          />
        )}
        <path
          d="M22 46H45C49.4 46 53 42.4 53 38C53 33.9 49.9 30.5 45.9 30.1C44.4 24.8 39.5 21 33.8 21C27.1 21 21.7 26.2 21.4 32.8C17.8 33.3 15 36.4 15 40.1C15 43.4 18.1 46 22 46Z"
          fill="#E2E8F0"
        />
        <path
          d="M22 46H45C49.4 46 53 42.4 53 38C53 33.9 49.9 30.5 45.9 30.1C44.4 24.8 39.5 21 33.8 21C27.1 21 21.7 26.2 21.4 32.8C17.8 33.3 15 36.4 15 40.1C15 43.4 18.1 46 22 46Z"
          fill="url(#cloudGradPartly)"
        />
        <defs>
          <linearGradient id="cloudGradPartly" x1="15" y1="21" x2="53" y2="46" gradientUnits="userSpaceOnUse">
            <stop stopColor="#FFFFFF" />
            <stop offset="1" stopColor="#CBD5E1" />
          </linearGradient>
        </defs>
      </svg>
    );
  }

  if (kind === 'cloudy') {
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 64 64"
        fill="none"
        aria-hidden="true"
        className={className}
      >
        <path
          d="M24 34H47C50.9 34 54 30.9 54 27C54 23.3 51.2 20.3 47.6 20C46.2 15.4 42 12 37 12C30.9 12 26 16.9 26 23C22.7 23.5 20 26.3 20 29.7C20 32.1 21.8 34 24 34Z"
          fill="#94A3B8"
        />
        <path
          d="M19 47H43C47.4 47 51 43.4 51 39C51 34.9 47.9 31.5 43.9 31.1C42.4 25.8 37.5 22 31.8 22C25.1 22 19.7 27.2 19.4 33.8C15.8 34.3 13 37.4 13 41.1C13 44.4 15.7 47 19 47Z"
          fill="#CBD5E1"
        />
      </svg>
    );
  }

  if (kind === 'fog') {
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 64 64"
        fill="none"
        aria-hidden="true"
        className={className}
      >
        <path
          d="M20 35H44C47.9 35 51 31.9 51 28C51 24.4 48.3 21.4 44.8 21C43.5 16.4 39.2 13 34.2 13C28.3 13 23.5 17.5 23.2 23.3C19.8 23.8 17 26.7 17 30.2C17 32.9 18.4 35 20 35Z"
          fill="#CBD5E1"
        />
        <g stroke="#94A3B8" strokeWidth="3" strokeLinecap="round">
          <line x1="14" y1="42" x2="50" y2="42" />
          <line x1="18" y1="49" x2="46" y2="49" />
        </g>
      </svg>
    );
  }

  if (kind === 'drizzle' || kind === 'rain' || kind === 'heavy-rain') {
    const dropCount = kind === 'heavy-rain' ? 4 : kind === 'rain' ? 3 : 2;
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 64 64"
        fill="none"
        aria-hidden="true"
        className={className}
      >
        <path
          d="M19 39H44C48.4 39 52 35.4 52 31C52 26.9 48.9 23.5 44.9 23.1C43.4 17.8 38.5 14 32.8 14C26.1 14 20.7 19.2 20.4 25.8C16.8 26.3 14 29.4 14 33.1C14 36.4 16.7 39 19 39Z"
          fill="#94A3B8"
        />
        <g stroke="#6B9FD6" strokeWidth="3" strokeLinecap="round">
          <line x1="22" y1="44" x2="19" y2="51" />
          <line x1="32" y1="44" x2="29" y2="53" />
          {dropCount >= 3 && <line x1="42" y1="44" x2="39" y2="51" />}
          {dropCount >= 4 && <line x1="27" y1="53" x2="25" y2="57" />}
        </g>
      </svg>
    );
  }

  if (kind === 'snow') {
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 64 64"
        fill="none"
        aria-hidden="true"
        className={className}
      >
        <path
          d="M19 38H44C48.4 38 52 34.4 52 30C52 25.9 48.9 22.5 44.9 22.1C43.4 16.8 38.5 13 32.8 13C26.1 13 20.7 18.2 20.4 24.8C16.8 25.3 14 28.4 14 32.1C14 35.4 16.7 38 19 38Z"
          fill="#CBD5E1"
        />
        <g fill="#6B9FD6">
          <circle cx="23" cy="46" r="2.5" />
          <circle cx="33" cy="50" r="2.5" />
          <circle cx="43" cy="46" r="2.5" />
          <circle cx="28" cy="55" r="2" />
          <circle cx="39" cy="55" r="2" />
        </g>
      </svg>
    );
  }

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M19 38H44C48.4 38 52 34.4 52 30C52 25.9 48.9 22.5 44.9 22.1C43.4 16.8 38.5 13 32.8 13C26.1 13 20.7 18.2 20.4 24.8C16.8 25.3 14 28.4 14 32.1C14 35.4 16.7 38 19 38Z"
        fill="#64748B"
      />
      <path d="M35 38L27 49H34L31 58L41 46H34L35 38Z" fill="#FBBF24" />
    </svg>
  );
};
