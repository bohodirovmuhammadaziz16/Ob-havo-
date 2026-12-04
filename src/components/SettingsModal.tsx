import React, { useEffect } from 'react';
import { Moon, Sun, X } from 'lucide-react';
import { POPULAR_CITIES } from '../services/geocoding';
import { WeatherSettings } from '../types/weather';

interface SettingsModalProps {
  open: boolean;
  settings: WeatherSettings;
  onClose: () => void;
  onUpdateSettings: (partial: Partial<WeatherSettings>) => void;
}

export const SettingsModal: React.FC<SettingsModalProps> = ({
  open,
  settings,
  onClose,
  onUpdateSettings,
}) => {
  useEffect(() => {
    if (!open) return;
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="settings-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 p-4 backdrop-blur-xs"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-lg overflow-hidden rounded-3xl border border-[#E8EAED] bg-white shadow-2xl dark:border-[#2A313D] dark:bg-[#1C2129]">
        <div className="flex items-center justify-between border-b border-[#E8EAED] px-6 py-4 dark:border-[#2A313D]">
          <div>
            <h2
              id="settings-title"
              className="font-display text-lg font-bold text-[#17191C] dark:text-[#F3F5F8]"
            >
              Sozlamalar va afzalliklar
            </h2>
            <p className="text-xs text-[#858B94] dark:text-[#8E96A2]">
              Barcha o‘zgarishlar brauzer xotirasida avtomatik saqlanadi
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Sozlamalarni yopish"
            className="flex h-9 w-9 items-center justify-center rounded-xl text-[#858B94] transition-colors hover:bg-[#F5F6F7] hover:text-[#17191C] dark:hover:bg-[#232933] dark:hover:text-[#F3F5F8]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="space-y-5 p-6">
          {/* Temperature Unit */}
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="text-sm font-semibold text-[#17191C] dark:text-[#F3F5F8]">
                Harorat birligi
              </p>
              <p className="text-xs text-[#858B94] dark:text-[#8E96A2]">
                Selsiy (°C) yoki Farengeyt (°F)
              </p>
            </div>
            <div className="flex rounded-xl border border-[#E8EAED] bg-[#F5F6F7] p-1 dark:border-[#2A313D] dark:bg-[#15191F]">
              <button
                type="button"
                onClick={() => onUpdateSettings({ tempUnit: 'C' })}
                className={`rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                  settings.tempUnit === 'C'
                    ? 'bg-white text-[#17191C] shadow-xs dark:bg-[#2A313D] dark:text-[#F3F5F8]'
                    : 'text-[#858B94]'
                }`}
              >
                Selsiy (°C)
              </button>
              <button
                type="button"
                onClick={() => onUpdateSettings({ tempUnit: 'F' })}
                className={`rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                  settings.tempUnit === 'F'
                    ? 'bg-white text-[#17191C] shadow-xs dark:bg-[#2A313D] dark:text-[#F3F5F8]'
                    : 'text-[#858B94]'
                }`}
              >
                Farengeyt (°F)
              </button>
            </div>
          </div>

          {/* Wind Speed Unit */}
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="text-sm font-semibold text-[#17191C] dark:text-[#F3F5F8]">
                Shamol tezligi birligi
              </p>
              <p className="text-xs text-[#858B94] dark:text-[#8E96A2]">
                Kilometr/soat yoki metr/sekund
              </p>
            </div>
            <div className="flex rounded-xl border border-[#E8EAED] bg-[#F5F6F7] p-1 dark:border-[#2A313D] dark:bg-[#15191F]">
              <button
                type="button"
                onClick={() => onUpdateSettings({ windUnit: 'kmh' })}
                className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
                  settings.windUnit === 'kmh'
                    ? 'bg-white text-[#17191C] shadow-xs dark:bg-[#2A313D] dark:text-[#F3F5F8]'
                    : 'text-[#858B94]'
                }`}
              >
                km/soat
              </button>
              <button
                type="button"
                onClick={() => onUpdateSettings({ windUnit: 'ms' })}
                className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
                  settings.windUnit === 'ms'
                    ? 'bg-white text-[#17191C] shadow-xs dark:bg-[#2A313D] dark:text-[#F3F5F8]'
                    : 'text-[#858B94]'
                }`}
              >
                m/s
              </button>
            </div>
          </div>

          {/* Theme Mode */}
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="text-sm font-semibold text-[#17191C] dark:text-[#F3F5F8]">
                Interfeys mavzusi
              </p>
              <p className="text-xs text-[#858B94] dark:text-[#8E96A2]">
                Yorug‘ yoki tungi ko‘rinish
              </p>
            </div>
            <div className="flex rounded-xl border border-[#E8EAED] bg-[#F5F6F7] p-1 dark:border-[#2A313D] dark:bg-[#15191F]">
              <button
                type="button"
                onClick={() => onUpdateSettings({ theme: 'light' })}
                className={`flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
                  settings.theme === 'light'
                    ? 'bg-white text-[#17191C] shadow-xs'
                    : 'text-[#858B94]'
                }`}
              >
                <Sun className="h-3.5 w-3.5" />
                <span>Yorug‘</span>
              </button>
              <button
                type="button"
                onClick={() => onUpdateSettings({ theme: 'dark' })}
                className={`flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
                  settings.theme === 'dark'
                    ? 'bg-[#2A313D] text-[#F3F5F8] shadow-xs'
                    : 'text-[#858B94]'
                }`}
              >
                <Moon className="h-3.5 w-3.5" />
                <span>Tungi</span>
              </button>
            </div>
          </div>

          {/* Preferred Default City */}
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="text-sm font-semibold text-[#17191C] dark:text-[#F3F5F8]">
                Asosiy shahar
              </p>
              <p className="text-xs text-[#858B94] dark:text-[#8E96A2]">
                Sayt ochilganda ko‘rsatiladigan shahar
              </p>
            </div>
            <select
              value={settings.preferredCityId}
              onChange={(e) => onUpdateSettings({ preferredCityId: e.target.value })}
              aria-label="Asosiy shaharni tanlash"
              className="h-10 rounded-xl border border-[#E8EAED] bg-[#F5F6F7] px-3 text-xs font-semibold text-[#17191C] focus:border-[#6B9FD6] focus:outline-none dark:border-[#2A313D] dark:bg-[#15191F] dark:text-[#F3F5F8]"
            >
              {POPULAR_CITIES.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name} ({c.country})
                </option>
              ))}
            </select>
          </div>

          {/* Display Toggles */}
          <div className="space-y-3 border-t border-[#E8EAED] pt-4 dark:border-[#2A313D]">
            <label className="flex cursor-pointer items-center justify-between gap-4">
              <span className="text-sm font-medium text-[#17191C] dark:text-[#F3F5F8]">
                Ob-havo ogohlantirishlari bo‘limini ko‘rsatish
              </span>
              <input
                type="checkbox"
                checked={settings.showAlerts}
                onChange={(e) => onUpdateSettings({ showAlerts: e.target.checked })}
                className="h-4 w-4 accent-[#6B9FD6]"
              />
            </label>

            <label className="flex cursor-pointer items-center justify-between gap-4">
              <span className="text-sm font-medium text-[#17191C] dark:text-[#F3F5F8]">
                Statistika va grafiklarni ko‘rsatish
              </span>
              <input
                type="checkbox"
                checked={settings.showCharts}
                onChange={(e) => onUpdateSettings({ showCharts: e.target.checked })}
                className="h-4 w-4 accent-[#6B9FD6]"
              />
            </label>

            <label className="flex cursor-pointer items-center justify-between gap-4">
              <span className="text-sm font-medium text-[#17191C] dark:text-[#F3F5F8]">
                Avtomatik yangilash (har 10 daqiqada)
              </span>
              <input
                type="checkbox"
                checked={settings.autoRefresh}
                onChange={(e) => onUpdateSettings({ autoRefresh: e.target.checked })}
                className="h-4 w-4 accent-[#6B9FD6]"
              />
            </label>
          </div>
        </div>

        <div className="flex justify-end border-t border-[#E8EAED] bg-[#F5F6F7] px-6 py-3.5 dark:border-[#2A313D] dark:bg-[#15191F]">
          <button
            type="button"
            onClick={onClose}
            className="h-10 rounded-xl bg-[#6B9FD6] px-5 text-xs font-semibold text-white transition-colors hover:bg-[#588EC8]"
          >
            Tayyor
          </button>
        </div>
      </div>
    </div>
  );
};
