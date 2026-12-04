import React, { useEffect, useState } from 'react';
import {
  Compass,
  Droplets,
  Eye,
  Gauge,
  Heart,
  RefreshCw,
  Sun,
  Sunrise,
  Sunset,
  Wind,
} from 'lucide-react';
import {
  decodeWeatherCode,
  formatClockTime,
  formatWindDirection,
  getUvLabel,
} from '../services/forecast';
import { getCountryFlag } from '../services/geocoding';
import {
  formatPressure,
  formatTemp,
  formatVisibility,
  formatWind,
} from '../services/settings';
import { City, WeatherData, WeatherSettings } from '../types/weather';
import { WeatherIcon } from './WeatherIcon';

interface CurrentWeatherDashboardProps {
  weather: WeatherData | null;
  loading: boolean;
  error: string | null;
  settings: WeatherSettings;
  isFavorite: boolean;
  onToggleFavorite: (city: City) => void;
  onRefresh: () => void;
}

export const CurrentWeatherDashboard: React.FC<CurrentWeatherDashboardProps> = ({
  weather,
  loading,
  error,
  settings,
  isFavorite,
  onToggleFavorite,
  onRefresh,
}) => {
  const [selectedHourIdx, setSelectedHourIdx] = useState(0);

  useEffect(() => {
    setSelectedHourIdx(0);
  }, [weather?.city.id, weather?.fetchedAt]);

  if (loading && !weather) {
    return (
      <section id="ob-havo" className="mx-auto max-w-[1320px] px-4 py-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="h-[310px] rounded-3xl bg-[#EAF2FA] p-6 opacity-70 lg:col-span-5 dark:bg-[#1C2129]" />
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:col-span-7">
            {Array.from({ length: 6 }).map((_, idx) => (
              <div
                key={idx}
                className="h-[146px] rounded-2xl border border-[#E8EAED] bg-[#F5F6F7] dark:border-[#2A313D] dark:bg-[#1C2129]"
              />
            ))}
          </div>
        </div>
      </section>
    );
  }

  if (error && !weather) {
    return (
      <section id="ob-havo" className="mx-auto max-w-[1320px] px-4 py-6 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-4 rounded-3xl border border-[#E8EAED] bg-[#F5F6F7] p-6 sm:flex-row sm:items-center dark:border-[#2A313D] dark:bg-[#1C2129]">
          <div>
            <h2 className="font-display text-lg font-bold text-[#17191C] dark:text-[#F3F5F8]">
              Ob-havo ma’lumotlarini yuklab bo‘lmadi
            </h2>
            <p className="mt-1 text-sm text-[#858B94] dark:text-[#8E96A2]">{error}</p>
          </div>
          <button
            type="button"
            onClick={onRefresh}
            className="flex h-10 items-center gap-2 rounded-xl bg-[#6B9FD6] px-4 text-sm font-semibold text-white whitespace-nowrap transition-colors hover:bg-[#588EC8]"
          >
            <RefreshCw className="h-4 w-4" />
            <span>Qayta yuklash</span>
          </button>
        </div>
      </section>
    );
  }

  if (!weather) return null;

  const { city, current, daily, hourly } = weather;
  const today = daily[0];
  const meta = decodeWeatherCode(current.weatherCode);
  const activeHour = hourly[selectedHourIdx] || hourly[0];

  const metrics = [
    {
      label: 'Namlik',
      value: `${Math.round(current.humidity)}%`,
      sub: `Bulutlilik: ${Math.round(current.cloudCover)}%`,
      icon: Droplets,
    },
    {
      label: 'Shamol tezligi',
      value: formatWind(current.windSpeed, settings.windUnit),
      sub: `Yo‘nalish: ${formatWindDirection(current.windDirection)}`,
      icon: Wind,
    },
    {
      label: 'Atmosfera bosimi',
      value: formatPressure(current.pressure),
      sub: 'Dengiz sathida',
      icon: Gauge,
    },
    {
      label: 'Ko‘rinish masofasi',
      value: formatVisibility(current.visibility),
      sub: 'Gorizontal ko‘rinish',
      icon: Eye,
    },
    {
      label: 'UV indeksi',
      value: `${current.uvIndex.toFixed(1)}`,
      sub: `Daraja: ${getUvLabel(current.uvIndex)}`,
      icon: Sun,
    },
    {
      label: 'Quyosh chiqishi / botishi',
      value: `${formatClockTime(today?.sunrise || '')} / ${formatClockTime(today?.sunset || '')}`,
      sub: `Mahalliy vaqt: ${formatClockTime(current.time)}`,
      icon: Sunrise,
    },
  ];

  return (
    <section id="ob-havo" className="mx-auto max-w-[1320px] px-4 py-4 sm:px-6 lg:px-8">
      {/* Main Current Weather + Atmospheric Metrics */}
      <div className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12">
        {/* Highlight Today Card (Matches soft sky-blue reference aesthetic in both Light and Dark mode) */}
        <div className="flex flex-col justify-between rounded-3xl bg-[#EAF2FA] p-6 text-[#17191C] sm:p-7 lg:col-span-5 dark:bg-[#B8D7F5]">
          <div className="flex items-start justify-between gap-4">
            <div className="min-w-0">
              <div className="flex items-center gap-2 text-sm font-semibold text-[#334155]">
                <span aria-hidden="true">{getCountryFlag(city.countryCode)}</span>
                <span className="truncate">{city.country}</span>
                <span aria-hidden="true">·</span>
                <span className="font-mono-tabular whitespace-nowrap">
                  {formatClockTime(current.time)}
                </span>
              </div>
              <h2 className="font-display mt-1 truncate text-2xl font-bold tracking-tight text-[#17191C] sm:text-3xl">
                {city.name}
              </h2>
            </div>

            <div className="flex shrink-0 items-center gap-2">
              <button
                type="button"
                onClick={() => onToggleFavorite(city)}
                aria-label={
                  isFavorite ? 'Sevimlilardan olib tashlash' : 'Sevimlilarga qo‘shish'
                }
                title={isFavorite ? 'Sevimlilarda' : 'Sevimlilarga qo‘shish'}
                className={`flex h-10 w-10 items-center justify-center rounded-xl transition-colors ${
                  isFavorite
                    ? 'bg-[#17191C] text-white'
                    : 'bg-white/75 text-[#17191C] hover:bg-white'
                }`}
              >
                <Heart className={`h-4 w-4 ${isFavorite ? 'fill-current' : ''}`} />
              </button>
              <button
                type="button"
                onClick={onRefresh}
                aria-label="Ob-havo ma’lumotlarini yangilash"
                title="Yangilash"
                className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/75 text-[#17191C] transition-colors hover:bg-white"
              >
                <RefreshCw className={`h-4 w-4 ${loading ? 'animate-spin' : ''}`} />
              </button>
            </div>
          </div>

          <div className="my-6 flex items-center justify-between gap-4">
            <div>
              <div className="font-display tabular-nums text-6xl font-bold tracking-tight text-[#17191C] sm:text-7xl">
                {formatTemp(current.temperature, settings.tempUnit, false)}
                <span className="text-3xl font-semibold text-[#334155]">
                  {settings.tempUnit}
                </span>
              </div>
              <p className="mt-2 text-base font-bold text-[#17191C]">{meta.label}</p>
              <p className="mt-0.5 max-w-xs text-sm text-[#334155]">{meta.description}</p>
            </div>
            <div className="shrink-0 rounded-2xl bg-white/60 p-3">
              <WeatherIcon code={current.weatherCode} isDay={current.isDay} size={76} />
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 border-t border-[#17191C]/10 pt-4 text-sm font-medium text-[#334155]">
            <span className="tabular-nums">
              His qilinishi:{' '}
              <strong className="font-semibold text-[#17191C]">
                {formatTemp(current.apparentTemperature, settings.tempUnit)}
              </strong>
            </span>
            {today && (
              <span className="tabular-nums">
                Min / Maks:{' '}
                <strong className="font-semibold text-[#17191C]">
                  {formatTemp(today.tempMin, settings.tempUnit, false)} /{' '}
                  {formatTemp(today.tempMax, settings.tempUnit)}
                </strong>
              </span>
            )}
          </div>
        </div>

        {/* 6 Atmospheric Metrics Grid */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-7 xl:grid-cols-3">
          {metrics.map((metric) => {
            const Icon = metric.icon;
            return (
              <div
                key={metric.label}
                className="flex flex-col justify-between rounded-2xl border border-[#E8EAED] bg-[#F5F6F7] p-5 transition-colors dark:border-[#2A313D] dark:bg-[#1C2129]"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold text-[#858B94] dark:text-[#8E96A2]">
                    {metric.label}
                  </span>
                  <Icon className="h-4 w-4 text-[#6B9FD6]" aria-hidden="true" />
                </div>
                <div className="mt-4">
                  <p className="font-display tabular-nums text-xl font-bold text-[#17191C] sm:text-2xl dark:text-[#F3F5F8]">
                    {metric.value}
                  </p>
                  <p className="mt-1 flex items-center gap-1.5 text-xs text-[#858B94] dark:text-[#8E96A2]">
                    {metric.label === 'Shamol tezligi' && (
                      <Compass className="h-3.5 w-3.5 text-[#6B9FD6]" aria-hidden="true" />
                    )}
                    {metric.label === 'Quyosh chiqishi / botishi' && (
                      <Sunset className="h-3.5 w-3.5 text-[#6B9FD6]" aria-hidden="true" />
                    )}
                    <span>{metric.sub}</span>
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* 24-Hour Interactive Hourly Forecast */}
      <div className="mt-8 rounded-3xl border border-[#E8EAED] bg-white p-5 sm:p-6 dark:border-[#2A313D] dark:bg-[#1C2129]">
        <div className="mb-4 flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
          <div>
            <h3 className="font-display text-lg font-bold text-[#17191C] dark:text-[#F3F5F8]">
              24 soatlik prognoz
            </h3>
            <p className="text-xs text-[#858B94] dark:text-[#8E96A2]">
              Batafsil ko‘rish uchun istalgan soat kartasini bosing
            </p>
          </div>
          {activeHour && (
            <div className="flex flex-wrap items-center gap-3 text-xs font-medium text-[#858B94] dark:text-[#8E96A2]">
              <span>
                Tanlangan vaqt:{' '}
                <strong className="font-mono-tabular text-[#17191C] dark:text-[#F3F5F8]">
                  {activeHour.hourLabel}
                </strong>
              </span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">
                Namlik: <strong className="text-[#17191C] dark:text-[#F3F5F8]">{Math.round(activeHour.humidity)}%</strong>
              </span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">
                Shamol:{' '}
                <strong className="text-[#17191C] dark:text-[#F3F5F8]">
                  {formatWind(activeHour.windSpeed, settings.windUnit)}
                </strong>
              </span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">
                Yog‘ingarchilik:{' '}
                <strong className="text-[#6B9FD6]">{Math.round(activeHour.precipitationProbability)}%</strong>
              </span>
            </div>
          )}
        </div>

        <div className="skycast-scroll flex gap-2.5 overflow-x-auto pb-2">
          {hourly.map((hour, idx) => {
            const isSelected = idx === selectedHourIdx;
            return (
              <button
                key={hour.time}
                type="button"
                onClick={() => setSelectedHourIdx(idx)}
                className={`flex min-w-[84px] shrink-0 flex-col items-center justify-between gap-2.5 rounded-2xl border px-3 py-3.5 text-center transition-all duration-150 ${
                  isSelected
                    ? 'border-[#6B9FD6] bg-[#6B9FD6] text-white shadow-sm'
                    : 'border-[#E8EAED] bg-[#F5F6F7] text-[#17191C] hover:border-[#6B9FD6] hover:bg-[#EAF2FA]/60 dark:border-[#2A313D] dark:bg-[#15191F] dark:text-[#F3F5F8] dark:hover:bg-[#232933]'
                }`}
              >
                <span
                  className={`font-mono-tabular text-xs font-semibold ${
                    isSelected ? 'text-white' : 'text-[#858B94] dark:text-[#8E96A2]'
                  }`}
                >
                  {hour.hourLabel}
                </span>
                <WeatherIcon code={hour.weatherCode} isDay={hour.isDay} size={34} />
                <span className="font-display tabular-nums text-base font-bold">
                  {formatTemp(hour.temperature, settings.tempUnit, false)}
                </span>
                <span
                  className={`tabular-nums text-[11px] font-medium ${
                    isSelected ? 'text-white/90' : 'text-[#6B9FD6]'
                  }`}
                >
                  {Math.round(hour.precipitationProbability)}%
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
};
