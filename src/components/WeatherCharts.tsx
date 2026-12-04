import React, { useEffect, useRef, useState } from 'react';
import Chart from 'chart.js/auto';
import { convertTemp, convertWind } from '../services/settings';
import { WeatherData, WeatherSettings } from '../types/weather';

interface WeatherChartsProps {
  weather: WeatherData | null;
  settings: WeatherSettings;
}

type ChartMode = 'temp' | 'rain' | 'humidity' | 'wind';

const CHART_TABS: { key: ChartMode; label: string }[] = [
  { key: 'temp', label: 'Haftalik harorat' },
  { key: 'rain', label: 'Yog‘ingarchilik ehtimoli' },
  { key: 'humidity', label: 'Namlik darajasi' },
  { key: 'wind', label: 'Shamol tezligi' },
];

export const WeatherCharts: React.FC<WeatherChartsProps> = ({ weather, settings }) => {
  const [activeTab, setActiveTab] = useState<ChartMode>('temp');
  const mainCanvasRef = useRef<HTMLCanvasElement>(null);
  const rainBarCanvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (!weather || !settings.showCharts) return;

    const isDark = settings.theme === 'dark';
    const textColor = isDark ? '#8E96A2' : '#858B94';
    const gridColor = isDark ? 'rgba(255,255,255,0.06)' : 'rgba(23,25,28,0.06)';
    const accent = '#6B9FD6';

    let mainChart: Chart | null = null;
    let rainSideChart: Chart | null = null;

    if (mainCanvasRef.current) {
      const ctx = mainCanvasRef.current.getContext('2d');
      if (ctx) {
        if (activeTab === 'temp') {
          const labels = weather.daily.map((d) => d.shortDayName);
          const maxData = weather.daily.map((d) =>
            Math.round(convertTemp(d.tempMax, settings.tempUnit))
          );
          const minData = weather.daily.map((d) =>
            Math.round(convertTemp(d.tempMin, settings.tempUnit))
          );

          mainChart = new Chart(ctx, {
            type: 'line',
            data: {
              labels,
              datasets: [
                {
                  label: `Maksimal (°${settings.tempUnit})`,
                  data: maxData,
                  borderColor: accent,
                  backgroundColor: 'rgba(107, 159, 214, 0.14)',
                  borderWidth: 2.5,
                  tension: 0.36,
                  fill: true,
                  pointRadius: 4,
                  pointBackgroundColor: accent,
                },
                {
                  label: `Minimal (°${settings.tempUnit})`,
                  data: minData,
                  borderColor: isDark ? '#94A3B8' : '#64748B',
                  backgroundColor: 'transparent',
                  borderWidth: 2,
                  borderDash: [5, 5],
                  tension: 0.36,
                  pointRadius: 3,
                },
              ],
            },
            options: {
              responsive: true,
              maintainAspectRatio: false,
              plugins: {
                legend: {
                  labels: { color: textColor, boxWidth: 12, usePointStyle: true },
                },
              },
              scales: {
                x: {
                  grid: { display: false },
                  ticks: { color: textColor },
                },
                y: {
                  grid: { color: gridColor },
                  ticks: {
                    color: textColor,
                    callback: (v) => `${v}°`,
                  },
                },
              },
            },
          });
        } else if (activeTab === 'rain') {
          const slice = weather.hourly.slice(0, 14);
          mainChart = new Chart(ctx, {
            type: 'bar',
            data: {
              labels: slice.map((h) => h.hourLabel),
              datasets: [
                {
                  label: 'Yog‘ingarchilik ehtimoli (%)',
                  data: slice.map((h) => Math.round(h.precipitationProbability)),
                  backgroundColor: accent,
                  borderRadius: 6,
                  barPercentage: 0.48,
                },
              ],
            },
            options: {
              responsive: true,
              maintainAspectRatio: false,
              plugins: {
                legend: {
                  labels: { color: textColor, boxWidth: 12 },
                },
              },
              scales: {
                x: { grid: { display: false }, ticks: { color: textColor } },
                y: {
                  min: 0,
                  max: 100,
                  grid: { color: gridColor },
                  ticks: { color: textColor, callback: (v) => `${v}%` },
                },
              },
            },
          });
        } else if (activeTab === 'humidity') {
          const slice = weather.hourly.slice(0, 14);
          mainChart = new Chart(ctx, {
            type: 'line',
            data: {
              labels: slice.map((h) => h.hourLabel),
              datasets: [
                {
                  label: 'Nisbiy namlik (%)',
                  data: slice.map((h) => Math.round(h.humidity)),
                  borderColor: accent,
                  backgroundColor: 'rgba(107, 159, 214, 0.16)',
                  borderWidth: 2.5,
                  fill: true,
                  tension: 0.35,
                  pointRadius: 3,
                },
              ],
            },
            options: {
              responsive: true,
              maintainAspectRatio: false,
              plugins: {
                legend: { labels: { color: textColor, boxWidth: 12 } },
              },
              scales: {
                x: { grid: { display: false }, ticks: { color: textColor } },
                y: {
                  min: 0,
                  max: 100,
                  grid: { color: gridColor },
                  ticks: { color: textColor, callback: (v) => `${v}%` },
                },
              },
            },
          });
        } else {
          const slice = weather.hourly.slice(0, 14);
          const unitLabel = settings.windUnit === 'ms' ? 'm/s' : 'km/soat';
          mainChart = new Chart(ctx, {
            type: 'line',
            data: {
              labels: slice.map((h) => h.hourLabel),
              datasets: [
                {
                  label: `Shamol tezligi (${unitLabel})`,
                  data: slice.map((h) =>
                    Number(convertWind(h.windSpeed, settings.windUnit).toFixed(1))
                  ),
                  borderColor: accent,
                  backgroundColor: 'rgba(107, 159, 214, 0.12)',
                  borderWidth: 2.5,
                  fill: true,
                  tension: 0.32,
                  pointRadius: 3,
                },
              ],
            },
            options: {
              responsive: true,
              maintainAspectRatio: false,
              plugins: {
                legend: { labels: { color: textColor, boxWidth: 12 } },
              },
              scales: {
                x: { grid: { display: false }, ticks: { color: textColor } },
                y: {
                  beginAtZero: true,
                  grid: { color: gridColor },
                  ticks: { color: textColor },
                },
              },
            },
          });
        }
      }
    }

    // Secondary compact 6-hour rain probability bar card (matches reference layout)
    if (rainBarCanvasRef.current) {
      const ctx2 = rainBarCanvasRef.current.getContext('2d');
      if (ctx2) {
        const next6 = weather.hourly.slice(0, 8);
        rainSideChart = new Chart(ctx2, {
          type: 'bar',
          data: {
            labels: next6.map((h) => h.hourLabel),
            datasets: [
              {
                label: 'Ehtimol (%)',
                data: next6.map((h) => Math.max(Math.round(h.precipitationProbability), 2)),
                backgroundColor: next6.map((h) =>
                  h.precipitationProbability >= 45
                    ? '#6B9FD6'
                    : isDark
                    ? '#3B4859'
                    : '#CBD5E1'
                ),
                borderRadius: 999,
                barThickness: 8,
              },
            ],
          },
          options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
              legend: { display: false },
              tooltip: {
                callbacks: {
                  label: (context) => `Yog‘in ehtimoli: ${context.parsed.y}%`,
                },
              },
            },
            scales: {
              x: {
                grid: { display: false },
                ticks: { color: textColor, font: { size: 11 } },
              },
              y: {
                min: 0,
                max: 100,
                grid: { color: gridColor },
                ticks: {
                  color: textColor,
                  stepSize: 50,
                  callback: (value) => {
                    if (value === 0) return 'Quruq';
                    if (value === 50) return 'O‘rtacha';
                    if (value === 100) return 'Kuchli';
                    return '';
                  },
                },
              },
            },
          },
        });
      }
    }

    return () => {
      mainChart?.destroy();
      rainSideChart?.destroy();
    };
  }, [weather, activeTab, settings.tempUnit, settings.windUnit, settings.theme, settings.showCharts]);

  if (!weather || !settings.showCharts) return null;

  return (
    <section className="mx-auto max-w-[1320px] px-4 py-8 sm:px-6 lg:px-8">
      <div className="mb-5 flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
        <div>
          <h2 className="font-display text-2xl font-bold tracking-tight text-[#17191C] dark:text-[#F3F5F8]">
            Ob-havo statistikasi
          </h2>
          <p className="mt-1 text-sm text-[#858B94] dark:text-[#8E96A2]">
            {weather.city.name} bo‘yicha interaktiv harorat, yog‘ingarchilik, namlik va shamol grafiklari
          </p>
        </div>

        <div
          role="tablist"
          aria-label="Statistika grafiklari"
          className="flex flex-wrap items-center gap-1 rounded-2xl border border-[#E8EAED] bg-[#F5F6F7] p-1 dark:border-[#2A313D] dark:bg-[#1C2129]"
        >
          {CHART_TABS.map((tab) => {
            const active = activeTab === tab.key;
            return (
              <button
                key={tab.key}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveTab(tab.key)}
                className={`rounded-xl px-3.5 py-2 text-xs font-semibold whitespace-nowrap transition-colors ${
                  active
                    ? 'bg-white text-[#17191C] shadow-xs dark:bg-[#2A313D] dark:text-[#F3F5F8]'
                    : 'text-[#858B94] hover:text-[#17191C] dark:text-[#8E96A2] dark:hover:text-[#F3F5F8]'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="rounded-3xl border border-[#E8EAED] bg-white p-5 sm:p-6 lg:col-span-8 dark:border-[#2A313D] dark:bg-[#1C2129]">
          <div className="mb-3 flex items-center justify-between">
            <h3 className="font-display text-base font-bold text-[#17191C] dark:text-[#F3F5F8]">
              {CHART_TABS.find((t) => t.key === activeTab)?.label}
            </h3>
            <span className="text-xs text-[#858B94] dark:text-[#8E96A2]">
              {weather.city.name} · Real prognoz
            </span>
          </div>
          <div className="relative h-[270px] w-full">
            <canvas ref={mainCanvasRef} />
          </div>
        </div>

        <div className="rounded-3xl border border-[#E8EAED] bg-white p-5 sm:p-6 lg:col-span-4 dark:border-[#2A313D] dark:bg-[#1C2129]">
          <div className="mb-3 flex items-center justify-between">
            <h3 className="font-display text-base font-bold text-[#17191C] dark:text-[#F3F5F8]">
              Yaqin soatlarda yomg‘ir
            </h3>
            <span className="tabular-nums text-xs font-semibold text-[#6B9FD6]">
              Bugun: {Math.round(weather.daily[0]?.precipitationProbabilityMax ?? 0)}%
            </span>
          </div>
          <div className="relative h-[270px] w-full">
            <canvas ref={rainBarCanvasRef} />
          </div>
        </div>
      </div>
    </section>
  );
};
