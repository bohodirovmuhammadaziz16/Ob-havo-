import React, { useMemo, useState } from 'react';
import { ArrowUpDown, Search } from 'lucide-react';
import { decodeWeatherCode } from '../services/forecast';
import { CONTINENT_LABELS, getCountryFlag } from '../services/geocoding';
import { formatTemp } from '../services/settings';
import { City, CityWeatherSummary, ContinentKey, WeatherSettings } from '../types/weather';
import { CityArtwork } from './CityArtwork';
import { WeatherIcon } from './WeatherIcon';

interface WorldWeatherProps {
  summaries: CityWeatherSummary[];
  loading: boolean;
  settings: WeatherSettings;
  onSelectCity: (city: City) => void;
}

type SortMode = 'default' | 'temp-desc' | 'temp-asc' | 'name';

const CONTINENTS: ContinentKey[] = [
  'all',
  'asia',
  'europe',
  'africa',
  'north_america',
  'south_america',
  'oceania',
];

export const WorldWeather: React.FC<WorldWeatherProps> = ({
  summaries,
  loading,
  settings,
  onSelectCity,
}) => {
  const [continent, setContinent] = useState<ContinentKey>('all');
  const [filterText, setFilterText] = useState('');
  const [sortBy, setSortBy] = useState<SortMode>('default');

  const filtered = useMemo(() => {
    const q = filterText.trim().toLowerCase();
    const list = summaries.filter((item) => {
      const matchesContinent =
        continent === 'all' || item.city.continent === continent;
      const matchesQuery =
        !q ||
        item.city.name.toLowerCase().includes(q) ||
        item.city.country.toLowerCase().includes(q);
      return matchesContinent && matchesQuery;
    });

    if (sortBy === 'temp-desc') {
      return [...list].sort((a, b) => b.temperature - a.temperature);
    }
    if (sortBy === 'temp-asc') {
      return [...list].sort((a, b) => a.temperature - b.temperature);
    }
    if (sortBy === 'name') {
      return [...list].sort((a, b) => a.city.name.localeCompare(b.city.name));
    }
    return list;
  }, [summaries, continent, filterText, sortBy]);

  return (
    <section
      id="dunyo-shaharlari"
      className="mx-auto max-w-[1320px] px-4 py-8 sm:px-6 lg:px-8"
    >
      <div className="mb-5 flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
        <div>
          <h2 className="font-display text-2xl font-bold tracking-tight text-[#17191C] dark:text-[#F3F5F8]">
            Dunyo shaharlari ob-havosi
          </h2>
          <p className="mt-1 text-sm text-[#858B94] dark:text-[#8E96A2]">
            Barcha qit’alardagi asosiy shaharlar bo‘yicha jonli ob-havo ko‘rsatkichlari
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <div className="relative">
            <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#858B94]" />
            <input
              type="text"
              value={filterText}
              onChange={(e) => setFilterText(e.target.value)}
              placeholder="Shahar yoki davlat..."
              aria-label="Dunyo shaharlaridan qidirish"
              className="h-10 w-52 rounded-xl border border-[#E8EAED] bg-[#F5F6F7] pr-3 pl-9 text-xs font-medium text-[#17191C] placeholder-[#858B94] focus:border-[#6B9FD6] focus:outline-none dark:border-[#2A313D] dark:bg-[#1C2129] dark:text-[#F3F5F8]"
            />
          </div>

          <div className="flex h-10 items-center gap-1.5 rounded-xl border border-[#E8EAED] bg-[#F5F6F7] px-3 dark:border-[#2A313D] dark:bg-[#1C2129]">
            <ArrowUpDown className="h-3.5 w-3.5 text-[#6B9FD6]" aria-hidden="true" />
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortMode)}
              aria-label="Shaharlar tartibi"
              className="bg-transparent text-xs font-semibold text-[#17191C] focus:outline-none dark:text-[#F3F5F8]"
            >
              <option value="default" className="dark:bg-[#1C2129]">
                Tartiblash: Standart
              </option>
              <option value="temp-desc" className="dark:bg-[#1C2129]">
                Harorat: Yuqoridan pastga
              </option>
              <option value="temp-asc" className="dark:bg-[#1C2129]">
                Harorat: Pastdan yuqoriga
              </option>
              <option value="name" className="dark:bg-[#1C2129]">
                Nomi bo‘yicha (A–Z)
              </option>
            </select>
          </div>
        </div>
      </div>

      {/* Continent Filters */}
      <div
        role="tablist"
        aria-label="Qit’alar bo‘yicha filtrlash"
        className="mb-6 flex flex-wrap gap-2"
      >
        {CONTINENTS.map((key) => {
          const active = continent === key;
          return (
            <button
              key={key}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setContinent(key)}
              className={`h-9 rounded-xl border px-3.5 text-xs font-semibold whitespace-nowrap transition-colors ${
                active
                  ? 'border-[#6B9FD6] bg-[#6B9FD6] text-white'
                  : 'border-[#E8EAED] bg-[#F5F6F7] text-[#17191C] hover:border-[#6B9FD6] dark:border-[#2A313D] dark:bg-[#1C2129] dark:text-[#F3F5F8]'
              }`}
            >
              {CONTINENT_LABELS[key]}
            </button>
          );
        })}
      </div>

      {loading && summaries.length === 0 ? (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {Array.from({ length: 8 }).map((_, i) => (
            <div
              key={i}
              className="h-60 rounded-3xl border border-[#E8EAED] bg-[#F5F6F7] dark:border-[#2A313D] dark:bg-[#1C2129]"
            />
          ))}
        </div>
      ) : filtered.length === 0 ? (
        <div className="rounded-3xl border border-[#E8EAED] bg-[#F5F6F7] px-6 py-12 text-center dark:border-[#2A313D] dark:bg-[#1C2129]">
          <p className="font-display text-base font-bold text-[#17191C] dark:text-[#F3F5F8]">
            Mos shahar topilmadi
          </p>
          <p className="mt-1 text-sm text-[#858B94] dark:text-[#8E96A2]">
            Qidiruv so‘zini o‘zgartiring yoki boshqa qit’ani tanlang.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filtered.map((item) => {
            const meta = decodeWeatherCode(item.weatherCode);
            return (
              <button
                key={item.city.id}
                type="button"
                onClick={() => {
                  onSelectCity(item.city);
                  document.getElementById('ob-havo')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="group flex flex-col overflow-hidden rounded-3xl border border-[#E8EAED] bg-white text-left transition-all hover:border-[#6B9FD6] hover:shadow-md dark:border-[#2A313D] dark:bg-[#1C2129]"
              >
                <div className="relative h-36 w-full overflow-hidden">
                  <CityArtwork city={item.city} className="h-full w-full" />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                  <div className="absolute right-3.5 bottom-3 left-3.5 flex items-end justify-between text-white">
                    <div className="min-w-0">
                      <p className="truncate text-xs font-medium text-white/85">
                        {getCountryFlag(item.city.countryCode)} {item.city.country}
                      </p>
                      <h3 className="font-display truncate text-lg font-bold">
                        {item.city.name}
                      </h3>
                    </div>
                    <span className="font-display tabular-nums text-2xl font-bold">
                      {formatTemp(item.temperature, settings.tempUnit, false)}
                    </span>
                  </div>
                </div>

                <div className="flex items-center justify-between gap-2 px-4 py-3.5">
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold text-[#17191C] dark:text-[#F3F5F8]">
                      {meta.label}
                    </p>
                    <p className="tabular-nums text-xs text-[#858B94] dark:text-[#8E96A2]">
                      Min {formatTemp(item.tempMin, settings.tempUnit, false)} · Maks{' '}
                      {formatTemp(item.tempMax, settings.tempUnit, false)}
                    </p>
                  </div>
                  <WeatherIcon code={item.weatherCode} isDay={item.isDay} size={36} />
                </div>
              </button>
            );
          })}
        </div>
      )}
    </section>
  );
};
