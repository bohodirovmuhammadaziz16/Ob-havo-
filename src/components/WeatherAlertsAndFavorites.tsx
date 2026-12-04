import React from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  Heart,
  Info,
  Plus,
  Snowflake,
  Sun,
  Trash2,
  Wind,
  CloudRain,
} from 'lucide-react';
import { decodeWeatherCode, evaluateWeatherAdvisories } from '../services/forecast';
import { getCountryFlag } from '../services/geocoding';
import { formatTemp, formatWind } from '../services/settings';
import {
  City,
  CityWeatherSummary,
  WeatherData,
  WeatherSettings,
} from '../types/weather';
import { WeatherIcon } from './WeatherIcon';

interface WeatherAlertsAndFavoritesProps {
  weather: WeatherData | null;
  favorites: City[];
  favoriteSummaries: CityWeatherSummary[];
  settings: WeatherSettings;
  onSelectCity: (city: City) => void;
  onAddCurrentToFavorites: () => void;
  onRemoveFavorite: (cityId: string) => void;
}

export const WeatherAlertsAndFavorites: React.FC<WeatherAlertsAndFavoritesProps> = ({
  weather,
  favorites,
  favoriteSummaries,
  settings,
  onSelectCity,
  onAddCurrentToFavorites,
  onRemoveFavorite,
}) => {
  const advisories = weather
    ? evaluateWeatherAdvisories(weather.current, weather.daily[0], settings.tempUnit)
    : [];

  const isCurrentFavorited = weather
    ? favorites.some((f) => f.id === weather.city.id)
    : false;

  const getAdvisoryIcon = (type: 'rain' | 'wind' | 'snow' | 'heat') => {
    if (type === 'rain') return CloudRain;
    if (type === 'wind') return Wind;
    if (type === 'snow') return Snowflake;
    return Sun;
  };

  return (
    <section className="mx-auto max-w-[1320px] px-4 py-8 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Weather Alerts Column */}
        {settings.showAlerts && (
          <div className="lg:col-span-5">
            <div className="mb-4">
              <h2 className="font-display text-2xl font-bold tracking-tight text-[#17191C] dark:text-[#F3F5F8]">
                Ob-havo ogohlantirishlari
              </h2>
              <p className="mt-1 text-sm text-[#858B94] dark:text-[#8E96A2]">
                {weather?.city.name || 'Tanlangan shahar'} bo‘yicha meteorologik ko‘rsatkichlar tahlili
              </p>
            </div>

            <div className="space-y-3">
              {advisories.length > 0 ? (
                advisories.map((adv) => {
                  const Icon = getAdvisoryIcon(adv.type);
                  return (
                    <div
                      key={adv.id}
                      className="rounded-2xl border border-amber-300/70 bg-amber-50/70 p-4 dark:border-amber-500/30 dark:bg-amber-950/20"
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex items-start gap-3">
                          <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-amber-500/15 text-amber-700 dark:text-amber-300">
                            <Icon className="h-4 w-4" />
                          </div>
                          <div>
                            <div className="flex items-center gap-2">
                              <AlertTriangle className="h-3.5 w-3.5 text-amber-600 dark:text-amber-400" />
                              <h3 className="font-display text-sm font-bold text-[#17191C] dark:text-[#F3F5F8]">
                                {adv.title}
                              </h3>
                            </div>
                            <p className="mt-1 text-xs leading-relaxed text-[#525866] dark:text-[#A0A8B4]">
                              {adv.description}
                            </p>
                          </div>
                        </div>
                        <span className="font-mono-tabular shrink-0 text-xs font-bold text-amber-700 dark:text-amber-300">
                          {adv.metricLabel}
                        </span>
                      </div>
                    </div>
                  );
                })
              ) : (
                <div className="rounded-2xl border border-[#E8EAED] bg-[#F5F6F7] p-5 dark:border-[#2A313D] dark:bg-[#1C2129]">
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#16A34A]" />
                    <div>
                      <h3 className="font-display text-sm font-bold text-[#17191C] dark:text-[#F3F5F8]">
                        Hozircha keskin ob-havo o‘zgarishi aniqlanmadi
                      </h3>
                      <p className="mt-1 text-xs leading-relaxed text-[#858B94] dark:text-[#8E96A2]">
                        Joriy shamol, yog‘ingarchilik va harorat ko‘rsatkichlari me’yoriy chegarada.
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {/* Honest Unavailable State for Official Government Alerts */}
              <div className="rounded-2xl border border-[#E8EAED] bg-white p-4 dark:border-[#2A313D] dark:bg-[#1C2129]">
                <div className="flex items-start gap-3">
                  <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#6B9FD6]" />
                  <div>
                    <p className="text-xs font-semibold text-[#17191C] dark:text-[#F3F5F8]">
                      Rasmiy davlat ogohlantirishlari mavjud emas
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-[#858B94] dark:text-[#8E96A2]">
                      Ushbu platforma ochiq Open-Meteo prognoz API xizmatidan foydalanadi. Milliy gidrometeorologiya idoralarining rasmiy favqulodda ogohlantirishlari API tarkibida taqdim etilmaydi.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Favorite Cities Dashboard & Comparison */}
        <div className={settings.showAlerts ? 'lg:col-span-7' : 'lg:col-span-12'}>
          <div className="mb-4 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div>
              <h2 className="font-display text-2xl font-bold tracking-tight text-[#17191C] dark:text-[#F3F5F8]">
                Sevimli shaharlar va taqqoslash
              </h2>
              <p className="mt-1 text-sm text-[#858B94] dark:text-[#8E96A2]">
                Saqlangan shaharlarning joriy ob-havosini bir jadvalda solishtiring
              </p>
            </div>

            {weather && !isCurrentFavorited && (
              <button
                type="button"
                onClick={onAddCurrentToFavorites}
                className="flex h-10 shrink-0 items-center gap-1.5 rounded-xl bg-[#6B9FD6] px-4 text-xs font-semibold text-white whitespace-nowrap transition-colors hover:bg-[#588EC8]"
              >
                <Plus className="h-4 w-4" />
                <span>{weather.city.name}ni saqlash</span>
              </button>
            )}
          </div>

          {favorites.length === 0 ? (
            <div className="flex flex-col items-center justify-center rounded-3xl border border-[#E8EAED] bg-[#F5F6F7] px-6 py-12 text-center dark:border-[#2A313D] dark:bg-[#1C2129]">
              <Heart className="h-8 w-8 text-[#6B9FD6]" />
              <h3 className="font-display mt-3 text-base font-bold text-[#17191C] dark:text-[#F3F5F8]">
                Sevimli shaharlar ro‘yxati bo‘sh
              </h3>
              <p className="mt-1 max-w-md text-xs leading-relaxed text-[#858B94] dark:text-[#8E96A2]">
                Istalgan shaharni yurakcha tugmasi orqali saqlang va ulardagi ob-havo ko‘rsatkichlarini yonma-yon taqqoslang.
              </p>
              {weather && (
                <button
                  type="button"
                  onClick={onAddCurrentToFavorites}
                  className="mt-4 flex h-10 items-center gap-2 rounded-xl bg-[#6B9FD6] px-4 text-xs font-semibold text-white transition-colors hover:bg-[#588EC8]"
                >
                  <Plus className="h-4 w-4" />
                  <span>{weather.city.name}ni sevimlilarga qo‘shish</span>
                </button>
              )}
            </div>
          ) : (
            <div className="overflow-x-auto rounded-3xl border border-[#E8EAED] bg-white dark:border-[#2A313D] dark:bg-[#1C2129]">
              <table className="w-full min-w-[540px] border-collapse text-left">
                <thead>
                  <tr className="border-b border-[#E8EAED] text-xs font-semibold text-[#858B94] dark:border-[#2A313D] dark:text-[#8E96A2]">
                    <th className="px-5 py-3.5">Shahar</th>
                    <th className="px-4 py-3.5">Holat</th>
                    <th className="px-4 py-3.5 text-right">Harorat</th>
                    <th className="px-4 py-3.5 text-right">His qilinishi</th>
                    <th className="px-4 py-3.5 text-right">Namlik</th>
                    <th className="px-4 py-3.5 text-right">Shamol</th>
                    <th className="px-4 py-3.5 text-right">Amal</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E8EAED] text-sm dark:divide-[#2A313D]">
                  {favorites.map((city) => {
                    const summary = favoriteSummaries.find((s) => s.city.id === city.id);
                    const meta = summary ? decodeWeatherCode(summary.weatherCode) : null;
                    return (
                      <tr
                        key={city.id}
                        className="transition-colors hover:bg-[#F5F6F7] dark:hover:bg-[#232933]"
                      >
                        <td className="px-5 py-3.5">
                          <button
                            type="button"
                            onClick={() => {
                              onSelectCity(city);
                              document
                                .getElementById('ob-havo')
                                ?.scrollIntoView({ behavior: 'smooth' });
                            }}
                            className="text-left hover:text-[#6B9FD6]"
                          >
                            <p className="font-display font-bold text-[#17191C] dark:text-[#F3F5F8]">
                              {getCountryFlag(city.countryCode)} {city.name}
                            </p>
                            <p className="text-xs text-[#858B94] dark:text-[#8E96A2]">
                              {city.country}
                            </p>
                          </button>
                        </td>
                        <td className="px-4 py-3.5">
                          {summary && meta ? (
                            <div className="flex items-center gap-2">
                              <WeatherIcon
                                code={summary.weatherCode}
                                isDay={summary.isDay}
                                size={26}
                              />
                              <span className="text-xs font-medium text-[#17191C] dark:text-[#F3F5F8]">
                                {meta.label}
                              </span>
                            </div>
                          ) : (
                            <span className="text-xs text-[#858B94]">Yuklanmoqda...</span>
                          )}
                        </td>
                        <td className="font-mono-tabular px-4 py-3.5 text-right font-bold text-[#17191C] dark:text-[#F3F5F8]">
                          {summary
                            ? formatTemp(summary.temperature, settings.tempUnit)
                            : '—'}
                        </td>
                        <td className="font-mono-tabular px-4 py-3.5 text-right text-[#858B94] dark:text-[#8E96A2]">
                          {summary
                            ? formatTemp(summary.apparentTemperature, settings.tempUnit)
                            : '—'}
                        </td>
                        <td className="font-mono-tabular px-4 py-3.5 text-right text-[#17191C] dark:text-[#F3F5F8]">
                          {summary ? `${Math.round(summary.humidity)}%` : '—'}
                        </td>
                        <td className="font-mono-tabular px-4 py-3.5 text-right text-[#17191C] dark:text-[#F3F5F8]">
                          {summary
                            ? formatWind(summary.windSpeed, settings.windUnit)
                            : '—'}
                        </td>
                        <td className="px-4 py-3.5 text-right">
                          <button
                            type="button"
                            onClick={() => onRemoveFavorite(city.id)}
                            aria-label={`${city.name}ni sevimlilardan o‘chirish`}
                            className="inline-flex h-9 w-9 items-center justify-center rounded-xl text-[#858B94] transition-colors hover:bg-red-50 hover:text-red-600 dark:hover:bg-red-950/30 dark:hover:text-red-400"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
