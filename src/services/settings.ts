import { City, TempUnit, ThemeMode, WeatherSettings, WindUnit } from '../types/weather';

const SETTINGS_KEY = 'skycast_settings_v1';
const FAVORITES_KEY = 'skycast_favorites_v1';
const RECENT_KEY = 'skycast_recent_v1';

export const DEFAULT_SETTINGS: WeatherSettings = {
  tempUnit: 'C',
  windUnit: 'kmh',
  theme: 'light',
  preferredCityId: 'toshkent',
  showAlerts: true,
  showCharts: true,
  autoRefresh: true,
};

export function loadSettings(): WeatherSettings {
  try {
    const raw = localStorage.getItem(SETTINGS_KEY);
    if (!raw) return DEFAULT_SETTINGS;
    const parsed = JSON.parse(raw) as Partial<WeatherSettings>;
    return {
      ...DEFAULT_SETTINGS,
      ...parsed,
    };
  } catch {
    return DEFAULT_SETTINGS;
  }
}

export function saveSettings(settings: WeatherSettings): void {
  try {
    localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
  } catch {
    // Storage unavailable
  }
}

export function applyThemeClass(theme: ThemeMode): void {
  const root = document.documentElement;
  if (theme === 'dark') {
    root.classList.add('dark');
  } else {
    root.classList.remove('dark');
  }
}

export function loadFavorites(): City[] {
  try {
    const raw = localStorage.getItem(FAVORITES_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveFavorites(favorites: City[]): void {
  try {
    localStorage.setItem(FAVORITES_KEY, JSON.stringify(favorites));
  } catch {
    // Storage unavailable
  }
}

export function loadRecentCities(): City[] {
  try {
    const raw = localStorage.getItem(RECENT_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveRecentCities(cities: City[]): void {
  try {
    localStorage.setItem(RECENT_KEY, JSON.stringify(cities.slice(0, 6)));
  } catch {
    // Storage unavailable
  }
}

export function convertTemp(celsius: number, unit: TempUnit): number {
  if (unit === 'F') {
    return (celsius * 9) / 5 + 32;
  }
  return celsius;
}

export function formatTemp(celsius: number, unit: TempUnit, includeUnit = true): string {
  const value = Math.round(convertTemp(celsius, unit));
  return includeUnit ? `${value}°${unit}` : `${value}°`;
}

export function convertWind(kmh: number, unit: WindUnit): number {
  if (unit === 'ms') {
    return kmh / 3.6;
  }
  return kmh;
}

export function formatWind(kmh: number, unit: WindUnit): string {
  const converted = convertWind(kmh, unit);
  if (unit === 'ms') {
    return `${converted.toFixed(1)} m/s`;
  }
  return `${Math.round(converted)} km/soat`;
}

export function formatVisibility(meters: number): string {
  if (!Number.isFinite(meters) || meters <= 0) return '—';
  const km = meters / 1000;
  return km >= 10 ? `${Math.round(km)} km` : `${km.toFixed(1)} km`;
}

export function formatPressure(hpa: number): string {
  if (!Number.isFinite(hpa) || hpa <= 0) return '—';
  return `${Math.round(hpa)} gPa`;
}
