import React, { useState } from 'react';
import { ChevronDown, ChevronUp, Droplets, Sunrise, Sunset, Sun, Wind } from 'lucide-react';
import { decodeWeatherCode, formatClockTime, getUvLabel } from '../services/forecast';
import { formatTemp, formatWind } from '../services/settings';
import { WeatherData, WeatherSettings } from '../types/weather';
import { WeatherIcon } from './WeatherIcon';

interface WeeklyForecastProps {
  weather: WeatherData | null;
  settings: WeatherSettings;
}

export const WeeklyForecast: React.FC<WeeklyForecastProps> = ({ weather, settings }) => {
  const [expandedIndex, setExpandedIndex] = useState<number | null>(0);

  if (!weather || weather.daily.length === 0) return null;

  const days = weather.daily;
  const weekMin = Math.min(...days.map((d) => d.tempMin));
  const weekMax = Math.max(...days.map((d) => d.tempMax));
  const span = Math.max(weekMax - weekMin, 1);

  return (
    <section
      id="haftalik-prognoz"
      className="mx-auto max-w-[1320px] px-4 py-8 sm:px-6 lg:px-8"
    >
      <div className="mb-5 flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
        <div>
          <h2 className="font-display text-2xl font-bold tracking-tight text-[#17191C] dark:text-[#F3F5F8]">
            7 kunlik prognoz
          </h2>
          <p className="mt-1 text-sm text-[#858B94] dark:text-[#8E96A2]">
            {weather.city.name} uchun haftalik harorat oralig‘i va kunlik tafsilotlar
          </p>
        </div>
        <span className="text-xs font-medium text-[#858B94] dark:text-[#8E96A2]">
          Batafsil ma’lumot uchun kun qatorini bosing
        </span>
      </div>

      <div className="divide-y divide-[#E8EAED] overflow-hidden rounded-3xl border border-[#E8EAED] bg-white dark:divide-[#2A313D] dark:border-[#2A313D] dark:bg-[#1C2129]">
        {days.map((day, idx) => {
          const meta = decodeWeatherCode(day.weatherCode);
          const isExpanded = expandedIndex === idx;
          const leftPercent = ((day.tempMin - weekMin) / span) * 100;
          const widthPercent = Math.max(((day.tempMax - day.tempMin) / span) * 100, 8);

          return (
            <div key={day.date} className="transition-colors">
              <button
                type="button"
                onClick={() => setExpandedIndex(isExpanded ? null : idx)}
                aria-expanded={isExpanded}
                className="grid w-full grid-cols-12 items-center gap-3 px-4 py-4 text-left transition-colors hover:bg-[#F5F6F7] sm:px-6 dark:hover:bg-[#232933]"
              >
                {/* Day & Date */}
                <div className="col-span-5 sm:col-span-3">
                  <p className="font-display text-sm font-bold text-[#17191C] dark:text-[#F3F5F8]">
                    {day.dayName}
                  </p>
                  <p className="text-xs text-[#858B94] dark:text-[#8E96A2]">
                    {day.formattedDate}
                  </p>
                </div>

                {/* Icon & Condition */}
                <div className="col-span-4 flex items-center gap-2.5 sm:col-span-3">
                  <WeatherIcon code={day.weatherCode} isDay size={34} />
                  <div className="min-w-0">
                    <p className="truncate text-sm font-medium text-[#17191C] dark:text-[#F3F5F8]">
                      {meta.label}
                    </p>
                    <p className="tabular-nums text-xs text-[#6B9FD6]">
                      Yog‘in: {Math.round(day.precipitationProbabilityMax)}%
                    </p>
                  </div>
                </div>

                {/* Temperature Range Bar (Desktop & Tablet) */}
                <div className="hidden items-center gap-3 sm:col-span-5 sm:flex">
                  <span className="font-mono-tabular w-10 text-right text-sm font-medium text-[#858B94] dark:text-[#8E96A2]">
                    {formatTemp(day.tempMin, settings.tempUnit, false)}
                  </span>
                  <div className="relative h-2 flex-1 overflow-hidden rounded-full bg-[#F5F6F7] dark:bg-[#15191F]">
                    <div
                      className="absolute top-0 bottom-0 rounded-full bg-[#6B9FD6]"
                      style={{
                        left: `${leftPercent}%`,
                        width: `${widthPercent}%`,
                      }}
                    />
                  </div>
                  <span className="font-mono-tabular w-10 text-left text-sm font-bold text-[#17191C] dark:text-[#F3F5F8]">
                    {formatTemp(day.tempMax, settings.tempUnit, false)}
                  </span>
                </div>

                {/* Mobile Min/Max + Expand Chevron */}
                <div className="col-span-3 flex items-center justify-end gap-2 sm:col-span-1">
                  <span className="font-mono-tabular text-xs font-semibold text-[#17191C] sm:hidden dark:text-[#F3F5F8]">
                    {formatTemp(day.tempMin, settings.tempUnit, false)} /{' '}
                    {formatTemp(day.tempMax, settings.tempUnit, false)}
                  </span>
                  {isExpanded ? (
                    <ChevronUp className="h-4 w-4 shrink-0 text-[#858B94]" />
                  ) : (
                    <ChevronDown className="h-4 w-4 shrink-0 text-[#858B94]" />
                  )}
                </div>
              </button>

              {isExpanded && (
                <div className="grid grid-cols-2 gap-4 border-t border-[#E8EAED] bg-[#F5F6F7] px-4 py-4 sm:grid-cols-5 sm:px-6 dark:border-[#2A313D] dark:bg-[#15191F]">
                  <div className="flex items-center gap-2.5">
                    <Sunrise className="h-4 w-4 text-[#6B9FD6]" />
                    <div>
                      <p className="text-[11px] text-[#858B94] dark:text-[#8E96A2]">
                        Quyosh chiqishi
                      </p>
                      <p className="font-mono-tabular text-sm font-semibold text-[#17191C] dark:text-[#F3F5F8]">
                        {formatClockTime(day.sunrise)}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <Sunset className="h-4 w-4 text-[#6B9FD6]" />
                    <div>
                      <p className="text-[11px] text-[#858B94] dark:text-[#8E96A2]">
                        Quyosh botishi
                      </p>
                      <p className="font-mono-tabular text-sm font-semibold text-[#17191C] dark:text-[#F3F5F8]">
                        {formatClockTime(day.sunset)}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <Wind className="h-4 w-4 text-[#6B9FD6]" />
                    <div>
                      <p className="text-[11px] text-[#858B94] dark:text-[#8E96A2]">
                        Maks. shamol
                      </p>
                      <p className="font-mono-tabular text-sm font-semibold text-[#17191C] dark:text-[#F3F5F8]">
                        {formatWind(day.windSpeedMax, settings.windUnit)}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <Droplets className="h-4 w-4 text-[#6B9FD6]" />
                    <div>
                      <p className="text-[11px] text-[#858B94] dark:text-[#8E96A2]">
                        Yog‘in miqdori
                      </p>
                      <p className="font-mono-tabular text-sm font-semibold text-[#17191C] dark:text-[#F3F5F8]">
                        {day.precipitationSum.toFixed(1)} mm
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <Sun className="h-4 w-4 text-[#6B9FD6]" />
                    <div>
                      <p className="text-[11px] text-[#858B94] dark:text-[#8E96A2]">
                        Maks. UV indeksi
                      </p>
                      <p className="font-mono-tabular text-sm font-semibold text-[#17191C] dark:text-[#F3F5F8]">
                        {day.uvIndexMax.toFixed(1)} · {getUvLabel(day.uvIndexMax)}
                      </p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
};
