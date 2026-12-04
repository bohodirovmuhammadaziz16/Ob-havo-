import React, { useEffect, useRef, useState } from 'react';
import { Clock, Loader2, MapPin, Search, X } from 'lucide-react';
import { getCountryFlag, POPULAR_CITIES, searchCities } from '../services/geocoding';
import { City } from '../types/weather';

interface HeroSearchProps {
  selectedCity: City;
  recentCities: City[];
  searchInputRef: React.RefObject<HTMLInputElement | null>;
  onSelectCity: (city: City) => void;
  onClearRecent: () => void;
}

export const HeroSearch: React.FC<HeroSearchProps> = ({
  selectedCity,
  recentCities,
  searchInputRef,
  onSelectCity,
  onClearRecent,
}) => {
  const [query, setQuery] = useState('');
  const [suggestions, setSuggestions] = useState<City[]>([]);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, []);

  useEffect(() => {
    const trimmed = query.trim();
    if (trimmed.length < 2) {
      setSuggestions([]);
      setErrorMsg(null);
      setLoading(false);
      return;
    }

    const controller = new AbortController();
    const timer = window.setTimeout(async () => {
      setLoading(true);
      setErrorMsg(null);
      try {
        const results = await searchCities(trimmed, controller.signal);
        setSuggestions(results);
        setDropdownOpen(true);
        setActiveIndex(-1);
        if (results.length === 0) {
          setErrorMsg('Bunday shahar topilmadi. Shahar nomini lotin alifbosida tekshirib ko‘ring.');
        }
      } catch (err) {
        if ((err as Error).name !== 'AbortError') {
          setErrorMsg('Qidiruv xizmatiga ulanib bo‘lmadi. Internet aloqasini tekshiring.');
        }
      } finally {
        setLoading(false);
      }
    }, 280);

    return () => {
      window.clearTimeout(timer);
      controller.abort();
    };
  }, [query]);

  const handleChoose = (city: City) => {
    setQuery('');
    setSuggestions([]);
    setDropdownOpen(false);
    setErrorMsg(null);
    onSelectCity(city);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = query.trim();
    if (!trimmed) {
      setErrorMsg('Iltimos, qidirish uchun shahar nomini kiriting.');
      return;
    }

    if (activeIndex >= 0 && suggestions[activeIndex]) {
      handleChoose(suggestions[activeIndex]);
      return;
    }

    if (suggestions.length > 0) {
      handleChoose(suggestions[0]);
      return;
    }

    setLoading(true);
    setErrorMsg(null);
    try {
      const results = await searchCities(trimmed);
      if (results.length > 0) {
        handleChoose(results[0]);
      } else {
        setSuggestions([]);
        setDropdownOpen(true);
        setErrorMsg('Bunday shahar topilmadi. Iltimos, boshqa shahar nomini kiriting.');
      }
    } catch {
      setErrorMsg('Shahar qidirishda tarmoq xatoligi yuz berdi.');
    } finally {
      setLoading(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (!dropdownOpen || suggestions.length === 0) return;

    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActiveIndex((prev) => (prev + 1) % suggestions.length);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActiveIndex((prev) => (prev <= 0 ? suggestions.length - 1 : prev - 1));
    } else if (e.key === 'Escape') {
      setDropdownOpen(false);
    }
  };

  return (
    <section
      id="bosh-sahifa"
      className="mx-auto max-w-[1320px] px-4 pt-8 pb-6 sm:px-6 sm:pt-10 sm:pb-8 lg:px-8"
    >
      <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-2xl">
          <p className="mb-2 text-xs font-semibold tracking-wide text-[#6B9FD6]">
            SKYCAST · Ob-havoni oldindan biling.
          </p>
          <h1
            className="font-display text-balance text-[clamp(2rem,3.6vw,3.15rem)] font-bold leading-[1.12] tracking-tight text-[#17191C] dark:text-[#F3F5F8]"
          >
            Bugungi ob-havoni kuzating.
          </h1>
          <p className="mt-3 max-w-xl text-base leading-relaxed text-[#858B94] dark:text-[#8E96A2]">
            Dunyoning istalgan nuqtasidagi ob-havo va prognozlarni bir joyda kuzating.
          </p>
        </div>

        {/* Search Input + Autocomplete */}
        <div ref={containerRef} className="relative w-full lg:max-w-[500px]">
          <form onSubmit={handleSubmit} className="flex items-center gap-2">
            <div className="relative flex-1">
              <Search
                aria-hidden="true"
                className="pointer-events-none absolute top-1/2 left-4 h-4 w-4 -translate-y-1/2 text-[#858B94] dark:text-[#8E96A2]"
              />
              <input
                ref={searchInputRef}
                type="text"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setDropdownOpen(true);
                }}
                onFocus={() => {
                  if (suggestions.length > 0 || errorMsg) setDropdownOpen(true);
                }}
                onKeyDown={handleKeyDown}
                placeholder="Shahar nomini kiriting..."
                aria-label="Shahar nomini kiriting"
                aria-autocomplete="list"
                aria-expanded={dropdownOpen && (suggestions.length > 0 || Boolean(errorMsg))}
                className="h-12 w-full rounded-2xl border border-[#E8EAED] bg-[#F5F6F7] pr-10 pl-11 text-sm font-medium text-[#17191C] placeholder-[#858B94] transition-colors focus:border-[#6B9FD6] focus:bg-white focus:outline-none dark:border-[#2A313D] dark:bg-[#1C2129] dark:text-[#F3F5F8] dark:placeholder-[#8E96A2] dark:focus:border-[#6B9FD6] dark:focus:bg-[#232933]"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => {
                    setQuery('');
                    setSuggestions([]);
                    setErrorMsg(null);
                  }}
                  aria-label="Qidiruvni tozalash"
                  className="absolute top-1/2 right-3 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-lg text-[#858B94] hover:text-[#17191C] dark:text-[#8E96A2] dark:hover:text-[#F3F5F8]"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>

            <button
              type="submit"
              disabled={loading}
              className="flex h-12 shrink-0 items-center justify-center gap-2 rounded-2xl bg-[#6B9FD6] px-5 text-sm font-semibold text-white whitespace-nowrap transition-colors hover:bg-[#588EC8] disabled:opacity-70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6B9FD6] focus-visible:ring-offset-2"
            >
              {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
              <span>Qidirish</span>
            </button>
          </form>

          {/* Suggestions Dropdown */}
          {dropdownOpen && (suggestions.length > 0 || errorMsg || loading) && (
            <div
              role="listbox"
              aria-label="Shahar takliflari"
              className="absolute right-0 left-0 z-30 mt-2 overflow-hidden rounded-2xl border border-[#E8EAED] bg-white shadow-lg dark:border-[#2A313D] dark:bg-[#1C2129]"
            >
              {loading && suggestions.length === 0 ? (
                <div className="flex items-center gap-2.5 px-4 py-3.5 text-sm text-[#858B94] dark:text-[#8E96A2]">
                  <Loader2 className="h-4 w-4 animate-spin text-[#6B9FD6]" />
                  <span>Shaharlar qidirilmoqda...</span>
                </div>
              ) : errorMsg ? (
                <div className="px-4 py-3.5 text-sm text-[#DC2626] dark:text-[#F87171]">
                  {errorMsg}
                </div>
              ) : (
                <ul className="max-h-72 overflow-y-auto py-1.5">
                  {suggestions.map((city, idx) => (
                    <li key={city.id}>
                      <button
                        type="button"
                        role="option"
                        aria-selected={idx === activeIndex}
                        onClick={() => handleChoose(city)}
                        className={`flex w-full items-center justify-between gap-3 px-4 py-2.5 text-left text-sm transition-colors ${
                          idx === activeIndex
                            ? 'bg-[#EAF2FA] text-[#17191C] dark:bg-[#232933] dark:text-[#F3F5F8]'
                            : 'text-[#17191C] hover:bg-[#F5F6F7] dark:text-[#F3F5F8] dark:hover:bg-[#232933]'
                        }`}
                      >
                        <div className="flex min-w-0 items-center gap-3">
                          <span className="text-lg leading-none" aria-hidden="true">
                            {getCountryFlag(city.countryCode)}
                          </span>
                          <div className="min-w-0">
                            <p className="truncate font-semibold">{city.name}</p>
                            <p className="truncate text-xs text-[#858B94] dark:text-[#8E96A2]">
                              {[city.admin1, city.country].filter(Boolean).join(', ')}
                            </p>
                          </div>
                        </div>
                        <span className="font-mono-tabular shrink-0 text-xs text-[#858B94] dark:text-[#8E96A2]">
                          {city.latitude.toFixed(1)}°, {city.longitude.toFixed(1)}°
                        </span>
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Popular Cities + Recently Searched */}
      <div className="mt-6 flex flex-col gap-3 border-t border-[#E8EAED] pt-5 dark:border-[#2A313D]">
        <div className="flex flex-wrap items-center gap-2">
          <span className="mr-1 flex items-center gap-1.5 text-xs font-medium text-[#858B94] dark:text-[#8E96A2]">
            <MapPin className="h-3.5 w-3.5 text-[#6B9FD6]" />
            <span>Mashhur shaharlar:</span>
          </span>
          {POPULAR_CITIES.map((city) => {
            const isActive = selectedCity.id === city.id || selectedCity.name === city.name;
            return (
              <button
                key={city.id}
                type="button"
                onClick={() => handleChoose(city)}
                className={`flex h-9 items-center gap-1.5 rounded-xl border px-3 text-xs font-semibold whitespace-nowrap transition-colors ${
                  isActive
                    ? 'border-[#6B9FD6] bg-[#EAF2FA] text-[#17191C] dark:border-[#6B9FD6] dark:bg-[#22344A] dark:text-[#F3F5F8]'
                    : 'border-[#E8EAED] bg-[#F5F6F7] text-[#17191C] hover:border-[#6B9FD6] hover:bg-white dark:border-[#2A313D] dark:bg-[#1C2129] dark:text-[#F3F5F8] dark:hover:bg-[#232933]'
                }`}
              >
                <span aria-hidden="true">{getCountryFlag(city.countryCode)}</span>
                <span>{city.name}</span>
              </button>
            );
          })}
        </div>

        {recentCities.length > 0 && (
          <div className="flex flex-wrap items-center gap-2">
            <span className="mr-1 flex items-center gap-1.5 text-xs font-medium text-[#858B94] dark:text-[#8E96A2]">
              <Clock className="h-3.5 w-3.5" />
              <span>So‘nggi qidiruvlar:</span>
            </span>
            {recentCities.map((city) => (
              <button
                key={`recent-${city.id}`}
                type="button"
                onClick={() => handleChoose(city)}
                className="flex h-8 items-center gap-1.5 rounded-lg border border-[#E8EAED] bg-white px-2.5 text-xs font-medium text-[#17191C] whitespace-nowrap transition-colors hover:border-[#6B9FD6] dark:border-[#2A313D] dark:bg-[#15191F] dark:text-[#F3F5F8]"
              >
                <span aria-hidden="true">{getCountryFlag(city.countryCode)}</span>
                <span>{city.name}</span>
              </button>
            ))}
            <button
              type="button"
              onClick={onClearRecent}
              className="ml-1 text-xs font-medium text-[#858B94] underline-offset-4 hover:text-[#17191C] hover:underline dark:text-[#8E96A2] dark:hover:text-[#F3F5F8]"
            >
              Tozalash
            </button>
          </div>
        )}
      </div>
    </section>
  );
};
