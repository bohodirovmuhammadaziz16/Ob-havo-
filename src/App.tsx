import { useCallback, useEffect, useRef, useState } from 'react';
import { AboutAndFooter } from './components/AboutAndFooter';
import { CurrentWeatherDashboard } from './components/CurrentWeatherDashboard';
import { Header } from './components/Header';
import { HeroSearch } from './components/HeroSearch';
import { SettingsModal } from './components/SettingsModal';
import { WeatherAlertsAndFavorites } from './components/WeatherAlertsAndFavorites';
import { WeatherCharts } from './components/WeatherCharts';
import { WeatherGallery } from './components/WeatherGallery';
import { WeatherMap } from './components/WeatherMap';
import { WeeklyForecast } from './components/WeeklyForecast';
import { WorldWeather } from './components/WorldWeather';
import { POPULAR_CITIES, WORLD_CITIES } from './services/geocoding';
import {
  applyThemeClass,
  loadFavorites,
  loadRecentCities,
  loadSettings,
  saveFavorites,
  saveRecentCities,
  saveSettings,
} from './services/settings';
import { fetchBatchCitiesWeather, fetchCityWeather } from './services/weather';
import {
  City,
  CityWeatherSummary,
  TempUnit,
  ToastMessage,
  WeatherData,
  WeatherSettings,
} from './types/weather';

export default function App() {
  const [settings, setSettings] = useState<WeatherSettings>(() => {
    const initial = loadSettings();
    applyThemeClass(initial.theme);
    return initial;
  });

  const [selectedCity, setSelectedCity] = useState<City>(() => {
    const initialSettings = loadSettings();
    return (
      POPULAR_CITIES.find((c) => c.id === initialSettings.preferredCityId) ||
      POPULAR_CITIES[0]
    );
  });

  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [weatherLoading, setWeatherLoading] = useState(true);
  const [weatherError, setWeatherError] = useState<string | null>(null);

  const [worldSummaries, setWorldSummaries] = useState<CityWeatherSummary[]>([]);
  const [worldLoading, setWorldLoading] = useState(true);

  const [favorites, setFavorites] = useState<City[]>(() => loadFavorites());
  const [favoriteSummaries, setFavoriteSummaries] = useState<CityWeatherSummary[]>([]);
  const [recentCities, setRecentCities] = useState<City[]>(() => loadRecentCities());

  const [settingsOpen, setSettingsOpen] = useState(false);
  const [toast, setToast] = useState<ToastMessage | null>(null);

  const searchInputRef = useRef<HTMLInputElement | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  const showToast = useCallback((text: string, variant: ToastMessage['variant'] = 'info') => {
    if (toastTimerRef.current) {
      window.clearTimeout(toastTimerRef.current);
    }
    setToast({ id: String(Date.now()), text, variant });
    toastTimerRef.current = window.setTimeout(() => {
      setToast(null);
    }, 3200);
  }, []);

  // Keep DOM theme class & LocalStorage in sync
  useEffect(() => {
    applyThemeClass(settings.theme);
    saveSettings(settings);
  }, [settings]);

  // Fetch main selected city weather
  const loadSelectedCityWeather = useCallback(
    async (city: City, notify = false) => {
      setWeatherLoading(true);
      setWeatherError(null);
      try {
        const data = await fetchCityWeather(city);
        setWeather(data);
        if (notify) {
          showToast(`${city.name} ob-havosi yangilandi`, 'success');
        }
      } catch (err) {
        const message =
          err instanceof Error
            ? err.message
            : 'Ob-havo ma’lumotlarini yuklashda xatolik yuz berdi.';
        setWeatherError(message);
        showToast(message, 'error');
      } finally {
        setWeatherLoading(false);
      }
    },
    [showToast]
  );

  useEffect(() => {
    loadSelectedCityWeather(selectedCity, false);
  }, [selectedCity, loadSelectedCityWeather]);

  // Auto-refresh every 10 minutes if enabled
  useEffect(() => {
    if (!settings.autoRefresh) return;
    const interval = window.setInterval(() => {
      loadSelectedCityWeather(selectedCity, false);
    }, 10 * 60 * 1000);
    return () => window.clearInterval(interval);
  }, [settings.autoRefresh, selectedCity, loadSelectedCityWeather]);

  // Fetch global cities batch weather once on mount
  useEffect(() => {
    const controller = new AbortController();
    setWorldLoading(true);
    fetchBatchCitiesWeather(WORLD_CITIES, controller.signal)
      .then((list) => {
        setWorldSummaries(list);
      })
      .catch((err) => {
        if ((err as Error).name !== 'AbortError') {
          showToast('Dunyo shaharlari ob-havosini yuklab bo‘lmadi.', 'error');
        }
      })
      .finally(() => {
        setWorldLoading(false);
      });
    return () => controller.abort();
  }, [showToast]);

  // Fetch favorite cities summaries whenever favorites list changes
  useEffect(() => {
    if (favorites.length === 0) {
      setFavoriteSummaries([]);
      return;
    }
    const controller = new AbortController();
    fetchBatchCitiesWeather(favorites, controller.signal)
      .then((list) => setFavoriteSummaries(list))
      .catch(() => {
        // Silent fallback if aborted
      });
    return () => controller.abort();
  }, [favorites]);

  const handleSelectCity = useCallback((city: City) => {
    setSelectedCity(city);
    setRecentCities((prev) => {
      const deduped = [city, ...prev.filter((c) => c.id !== city.id && c.name !== city.name)].slice(
        0,
        6
      );
      saveRecentCities(deduped);
      return deduped;
    });
  }, []);

  const handleClearRecent = useCallback(() => {
    setRecentCities([]);
    saveRecentCities([]);
    showToast('So‘nggi qidiruvlar tozalandi', 'info');
  }, [showToast]);

  const handleToggleFavorite = useCallback(
    (city: City) => {
      setFavorites((prev) => {
        const exists = prev.some((f) => f.id === city.id);
        const next = exists ? prev.filter((f) => f.id !== city.id) : [city, ...prev];
        saveFavorites(next);
        showToast(
          exists
            ? `${city.name} sevimlilardan olib tashlandi`
            : `${city.name} sevimlilarga qo‘shildi`,
          exists ? 'info' : 'success'
        );
        return next;
      });
    },
    [showToast]
  );

  const handleRemoveFavorite = useCallback(
    (cityId: string) => {
      setFavorites((prev) => {
        const removed = prev.find((f) => f.id === cityId);
        const next = prev.filter((f) => f.id !== cityId);
        saveFavorites(next);
        if (removed) {
          showToast(`${removed.name} sevimlilardan o‘chirildi`, 'info');
        }
        return next;
      });
    },
    [showToast]
  );

  const handleUpdateSettings = useCallback(
    (partial: Partial<WeatherSettings>) => {
      setSettings((prev) => ({ ...prev, ...partial }));
      if (partial.preferredCityId) {
        const found = POPULAR_CITIES.find((c) => c.id === partial.preferredCityId);
        if (found) {
          setSelectedCity(found);
        }
      }
      showToast('Sozlamalar saqlandi', 'success');
    },
    [showToast]
  );

  const handleToggleTempUnit = useCallback((unit: TempUnit) => {
    setSettings((prev) => ({ ...prev, tempUnit: unit }));
  }, []);

  const handleToggleTheme = useCallback(() => {
    setSettings((prev) => ({
      ...prev,
      theme: prev.theme === 'dark' ? 'light' : 'dark',
    }));
  }, []);

  const handleFocusSearch = useCallback(() => {
    searchInputRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    window.setTimeout(() => {
      searchInputRef.current?.focus();
    }, 250);
  }, []);

  const isSelectedFavorite = favorites.some((f) => f.id === selectedCity.id);

  return (
    <div className="min-h-screen bg-white text-[#17191C] transition-colors dark:bg-[#15191F] dark:text-[#F3F5F8]">
      <Header
        tempUnit={settings.tempUnit}
        theme={settings.theme}
        onToggleTempUnit={handleToggleTempUnit}
        onToggleTheme={handleToggleTheme}
        onFocusSearch={handleFocusSearch}
        onOpenSettings={() => setSettingsOpen(true)}
      />

      <main>
        <HeroSearch
          selectedCity={selectedCity}
          recentCities={recentCities}
          searchInputRef={searchInputRef}
          onSelectCity={handleSelectCity}
          onClearRecent={handleClearRecent}
        />

        <CurrentWeatherDashboard
          weather={weather}
          loading={weatherLoading}
          error={weatherError}
          settings={settings}
          isFavorite={isSelectedFavorite}
          onToggleFavorite={handleToggleFavorite}
          onRefresh={() => loadSelectedCityWeather(selectedCity, true)}
        />

        <WeeklyForecast weather={weather} settings={settings} />

        <WeatherCharts weather={weather} settings={settings} />

        <WeatherMap
          selectedCity={selectedCity}
          worldSummaries={worldSummaries}
          settings={settings}
          onSelectCity={handleSelectCity}
        />

        <WorldWeather
          summaries={worldSummaries}
          loading={worldLoading}
          settings={settings}
          onSelectCity={handleSelectCity}
        />

        <WeatherGallery onSelectCity={handleSelectCity} />

        <WeatherAlertsAndFavorites
          weather={weather}
          favorites={favorites}
          favoriteSummaries={favoriteSummaries}
          settings={settings}
          onSelectCity={handleSelectCity}
          onAddCurrentToFavorites={() => {
            if (weather) handleToggleFavorite(weather.city);
          }}
          onRemoveFavorite={handleRemoveFavorite}
        />
      </main>

      <AboutAndFooter />

      <SettingsModal
        open={settingsOpen}
        settings={settings}
        onClose={() => setSettingsOpen(false)}
        onUpdateSettings={handleUpdateSettings}
      />

      {/* Responsive Uzbek Toast Notification */}
      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed right-4 bottom-5 z-50 max-w-sm rounded-2xl border border-[#E8EAED] bg-white px-4 py-3 text-sm font-semibold text-[#17191C] shadow-lg dark:border-[#2A313D] dark:bg-[#1C2129] dark:text-[#F3F5F8]"
        >
          <span>{toast.text}</span>
        </div>
      )}
    </div>
  );
}
