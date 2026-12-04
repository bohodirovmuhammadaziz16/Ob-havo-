import React, { useEffect, useRef, useState } from 'react';
import L from 'leaflet';
import { Layers, LocateFixed, Minus, Plus, Search, Loader2 } from 'lucide-react';
import { decodeWeatherCode } from '../services/forecast';
import { getCountryFlag, searchCities } from '../services/geocoding';
import { formatTemp, formatWind } from '../services/settings';
import { City, CityWeatherSummary, WeatherSettings } from '../types/weather';
import { WeatherIcon } from './WeatherIcon';

interface WeatherMapProps {
  selectedCity: City;
  worldSummaries: CityWeatherSummary[];
  settings: WeatherSettings;
  onSelectCity: (city: City) => void;
}

export const WeatherMap: React.FC<WeatherMapProps> = ({
  selectedCity,
  worldSummaries,
  settings,
  onSelectCity,
}) => {
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<L.Map | null>(null);
  const baseLayerRef = useRef<L.TileLayer | null>(null);
  const radarLayerRef = useRef<L.TileLayer | null>(null);
  const markersLayerRef = useRef<L.LayerGroup | null>(null);

  const [mapStyle, setMapStyle] = useState<'minimal' | 'osm'>('minimal');
  const [showRadar, setShowRadar] = useState(false);
  const [radarInfo, setRadarInfo] = useState<string | null>(null);
  const [mapSearch, setMapSearch] = useState('');
  const [searchingMap, setSearchingMap] = useState(false);
  const [mapSearchError, setMapSearchError] = useState<string | null>(null);

  // Initialize Leaflet map once
  useEffect(() => {
    if (!mapContainerRef.current || mapRef.current) return;

    const map = L.map(mapContainerRef.current, {
      center: [selectedCity.latitude, selectedCity.longitude],
      zoom: 4,
      zoomControl: false,
      worldCopyJump: true,
    });

    markersLayerRef.current = L.layerGroup().addTo(map);
    mapRef.current = map;

    return () => {
      map.remove();
      mapRef.current = null;
      baseLayerRef.current = null;
      radarLayerRef.current = null;
      markersLayerRef.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Update base tile layer when theme or mapStyle changes
  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;

    if (baseLayerRef.current) {
      map.removeLayer(baseLayerRef.current);
    }

    let tileUrl = 'https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png';
    let attribution = '&copy; OpenStreetMap &copy; CARTO';

    if (mapStyle === 'osm') {
      tileUrl = 'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png';
      attribution = '&copy; OpenStreetMap hamjamiyati';
    } else if (settings.theme === 'dark') {
      tileUrl = 'https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png';
    }

    const layer = L.tileLayer(tileUrl, {
      attribution,
      maxZoom: 18,
    });
    layer.addTo(map);
    baseLayerRef.current = layer;
  }, [settings.theme, mapStyle]);

  // Real RainViewer radar layer toggle (only authentic live radar, never fake overlays)
  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;

    if (!showRadar) {
      if (radarLayerRef.current) {
        map.removeLayer(radarLayerRef.current);
        radarLayerRef.current = null;
      }
      setRadarInfo(null);
      return;
    }

    let cancelled = false;
    (async () => {
      try {
        const res = await fetch('https://api.rainviewer.com/public/weather-maps.json');
        if (!res.ok) throw new Error('Radar error');
        const json = (await res.json()) as {
          host?: string;
          radar?: { past?: Array<{ path: string; time: number }> };
        };
        const frames = json.radar?.past;
        if (!cancelled && json.host && frames && frames.length > 0) {
          const latest = frames[frames.length - 1];
          const layer = L.tileLayer(`${json.host}${latest.path}/256/{z}/{x}/{y}/2/1_1.png`, {
            opacity: 0.55,
            zIndex: 10,
            attribution: 'Radar: RainViewer',
          });
          if (radarLayerRef.current) {
            map.removeLayer(radarLayerRef.current);
          }
          layer.addTo(map);
          radarLayerRef.current = layer;
          setRadarInfo('Jonli yog‘ingarchilik radari (RainViewer) faol');
        } else if (!cancelled) {
          setRadarInfo('Hozircha jonli radar qatlami mavjud emas.');
        }
      } catch {
        if (!cancelled) {
          setRadarInfo('Radar ma’lumotlarini yuklab bo‘lmadi.');
        }
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [showRadar]);

  // Center map smoothly when selectedCity changes
  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;
    map.flyTo([selectedCity.latitude, selectedCity.longitude], Math.max(map.getZoom(), 4), {
      duration: 0.7,
    });
  }, [selectedCity.id, selectedCity.latitude, selectedCity.longitude]);

  // Render city markers with live real Open-Meteo temperatures
  useEffect(() => {
    const map = mapRef.current;
    const group = markersLayerRef.current;
    if (!map || !group) return;

    group.clearLayers();

    const citiesMap = new Map<string, CityWeatherSummary>();
    worldSummaries.forEach((summary) => {
      citiesMap.set(summary.city.id, summary);
    });

    const allMarkers: Array<{ city: City; summary?: CityWeatherSummary; isSelected: boolean }> = [];

    citiesMap.forEach((summary) => {
      const isSelected =
        summary.city.id === selectedCity.id ||
        (Math.abs(summary.city.latitude - selectedCity.latitude) < 0.05 &&
          Math.abs(summary.city.longitude - selectedCity.longitude) < 0.05);
      allMarkers.push({ city: summary.city, summary, isSelected });
    });

    const selectedAlreadyIn = allMarkers.some((m) => m.isSelected);
    if (!selectedAlreadyIn) {
      allMarkers.push({ city: selectedCity, summary: undefined, isSelected: true });
    }

    allMarkers.forEach(({ city, summary, isSelected }) => {
      const tempText = summary ? formatTemp(summary.temperature, settings.tempUnit, false) : 'Tanlangan';
      const conditionLabel = summary ? decodeWeatherCode(summary.weatherCode).label : city.country;

      const iconHtml = isSelected
        ? `<div class="skycast-marker-badge" style="display:inline-flex;align-items:center;gap:6px;padding:6px 10px;border-radius:12px;background:#6B9FD6;color:#FFFFFF;font-weight:700;font-size:12px;box-shadow:0 6px 16px rgba(23,25,28,0.25);border:2px solid #FFFFFF;white-space:nowrap;">
             <span>${city.name}</span>
             <span style="font-variant-numeric:tabular-nums;">${tempText}</span>
           </div>`
        : `<div class="skycast-marker-badge" style="display:inline-flex;align-items:center;gap:5px;padding:4px 8px;border-radius:10px;background:${
            settings.theme === 'dark' ? '#1C2129' : '#FFFFFF'
          };color:${
            settings.theme === 'dark' ? '#F3F5F8' : '#17191C'
          };font-weight:600;font-size:11px;box-shadow:0 3px 10px rgba(0,0,0,0.16);border:1px solid ${
            settings.theme === 'dark' ? '#2A313D' : '#E8EAED'
          };white-space:nowrap;">
             <span>${city.name}</span>
             <span style="color:#6B9FD6;font-variant-numeric:tabular-nums;">${tempText}</span>
           </div>`;

      const icon = L.divIcon({
        html: iconHtml,
        className: 'skycast-custom-div-icon',
        iconSize: [0, 0],
        iconAnchor: [40, 16],
      });

      const marker = L.marker([city.latitude, city.longitude], { icon });

      const popupEl = document.createElement('div');
      popupEl.style.minWidth = '175px';
      popupEl.innerHTML = `
        <div style="font-family:Manrope,sans-serif;padding:2px;">
          <div style="font-size:11px;opacity:0.75;margin-bottom:2px;">${getCountryFlag(city.countryCode)} ${city.country}</div>
          <div style="font-size:15px;font-weight:700;margin-bottom:4px;">${city.name}</div>
          ${
            summary
              ? `<div style="font-size:13px;font-weight:600;color:#6B9FD6;margin-bottom:6px;">${formatTemp(
                  summary.temperature,
                  settings.tempUnit
                )} · ${conditionLabel}</div>
                 <div style="font-size:11px;opacity:0.8;margin-bottom:8px;">Namlik: ${Math.round(
                   summary.humidity
                 )}% · Shamol: ${formatWind(summary.windSpeed, settings.windUnit)}</div>`
              : `<div style="font-size:12px;margin-bottom:8px;">${conditionLabel}</div>`
          }
          <button type="button" data-select-city="${city.id}" style="width:100%;padding:6px 10px;border-radius:8px;background:#6B9FD6;color:#fff;font-size:12px;font-weight:600;border:none;cursor:pointer;">
            Ob-havoni ko‘rish
          </button>
        </div>
      `;

      popupEl.querySelector('button')?.addEventListener('click', () => {
        onSelectCity(city);
        marker.closePopup();
      });

      marker.bindPopup(popupEl);
      marker.addTo(group);
    });
  }, [worldSummaries, selectedCity, settings.tempUnit, settings.windUnit, settings.theme, onSelectCity]);

  const handleMapSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = mapSearch.trim();
    if (trimmed.length < 2) return;

    setSearchingMap(true);
    setMapSearchError(null);
    try {
      const results = await searchCities(trimmed);
      if (results.length > 0) {
        onSelectCity(results[0]);
        mapRef.current?.flyTo([results[0].latitude, results[0].longitude], 7, { duration: 0.8 });
        setMapSearch('');
      } else {
        setMapSearchError('Shahar topilmadi.');
      }
    } catch {
      setMapSearchError('Qidiruvda xatolik.');
    } finally {
      setSearchingMap(false);
    }
  };

  const featuredCities = worldSummaries.slice(0, 6);

  return (
    <section id="xarita" className="mx-auto max-w-[1320px] px-4 py-8 sm:px-6 lg:px-8">
      <div className="mb-5 flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
        <div>
          <h2 className="font-display text-2xl font-bold tracking-tight text-[#17191C] dark:text-[#F3F5F8]">
            Global ob-havo xaritasi
          </h2>
          <p className="mt-1 text-sm text-[#858B94] dark:text-[#8E96A2]">
            OpenStreetMap asosidagi interaktiv xarita orqali shaharlardagi real haroratni kuzating
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <form onSubmit={handleMapSearch} className="flex items-center gap-1.5">
            <div className="relative">
              <Search className="pointer-events-none absolute top-1/2 left-3 h-3.5 w-3.5 -translate-y-1/2 text-[#858B94]" />
              <input
                type="text"
                value={mapSearch}
                onChange={(e) => setMapSearch(e.target.value)}
                placeholder="Xaritada qidirish..."
                aria-label="Xaritada shahar qidirish"
                className="h-10 w-44 rounded-xl border border-[#E8EAED] bg-[#F5F6F7] pr-3 pl-8 text-xs font-medium text-[#17191C] placeholder-[#858B94] focus:border-[#6B9FD6] focus:outline-none sm:w-52 dark:border-[#2A313D] dark:bg-[#1C2129] dark:text-[#F3F5F8]"
              />
            </div>
            <button
              type="submit"
              disabled={searchingMap}
              className="flex h-10 items-center justify-center rounded-xl bg-[#6B9FD6] px-3.5 text-xs font-semibold text-white whitespace-nowrap transition-colors hover:bg-[#588EC8]"
            >
              {searchingMap ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : 'Topish'}
            </button>
          </form>

          <button
            type="button"
            onClick={() => setMapStyle((prev) => (prev === 'minimal' ? 'osm' : 'minimal'))}
            className="flex h-10 items-center gap-1.5 rounded-xl border border-[#E8EAED] bg-[#F5F6F7] px-3 text-xs font-semibold text-[#17191C] whitespace-nowrap transition-colors hover:border-[#6B9FD6] dark:border-[#2A313D] dark:bg-[#1C2129] dark:text-[#F3F5F8]"
          >
            <Layers className="h-3.5 w-3.5 text-[#6B9FD6]" />
            <span>{mapStyle === 'minimal' ? 'OSM ko‘rinishi' : 'Minimal ko‘rinish'}</span>
          </button>

          <button
            type="button"
            onClick={() => setShowRadar((prev) => !prev)}
            aria-pressed={showRadar}
            className={`flex h-10 items-center gap-1.5 rounded-xl border px-3 text-xs font-semibold whitespace-nowrap transition-colors ${
              showRadar
                ? 'border-[#6B9FD6] bg-[#EAF2FA] text-[#17191C] dark:bg-[#22344A] dark:text-[#F3F5F8]'
                : 'border-[#E8EAED] bg-[#F5F6F7] text-[#17191C] hover:border-[#6B9FD6] dark:border-[#2A313D] dark:bg-[#1C2129] dark:text-[#F3F5F8]'
            }`}
          >
            <span>Yog‘ingarchilik radari</span>
          </button>
        </div>
      </div>

      {(mapSearchError || radarInfo) && (
        <div className="mb-3 flex flex-wrap items-center gap-4 text-xs">
          {mapSearchError && <span className="text-[#DC2626]">{mapSearchError}</span>}
          {radarInfo && <span className="text-[#6B9FD6] font-medium">{radarInfo}</span>}
        </div>
      )}

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Interactive Leaflet Map Container */}
        <div className="relative overflow-hidden rounded-3xl border border-[#E8EAED] bg-[#F5F6F7] lg:col-span-8 dark:border-[#2A313D] dark:bg-[#1C2129]">
          <div ref={mapContainerRef} className="h-[420px] w-full sm:h-[460px]" />

          {/* Custom Map Zoom & Center Controls */}
          <div className="absolute right-4 bottom-4 z-[400] flex flex-col gap-2">
            <button
              type="button"
              onClick={() => mapRef.current?.zoomIn()}
              aria-label="Xaritani yaqinlashtirish"
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#E8EAED] bg-white text-[#17191C] shadow-sm transition-colors hover:bg-[#F5F6F7] dark:border-[#2A313D] dark:bg-[#1C2129] dark:text-[#F3F5F8]"
            >
              <Plus className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => mapRef.current?.zoomOut()}
              aria-label="Xaritani uzoqlashtirish"
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#E8EAED] bg-white text-[#17191C] shadow-sm transition-colors hover:bg-[#F5F6F7] dark:border-[#2A313D] dark:bg-[#1C2129] dark:text-[#F3F5F8]"
            >
              <Minus className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() =>
                mapRef.current?.flyTo([selectedCity.latitude, selectedCity.longitude], 6, {
                  duration: 0.7,
                })
              }
              aria-label="Tanlangan shaharga markazlash"
              title="Tanlangan shaharga qaytish"
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#6B9FD6] bg-[#6B9FD6] text-white shadow-sm transition-colors hover:bg-[#588EC8]"
            >
              <LocateFixed className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Side List: Major Global Cities */}
        <div className="flex flex-col justify-between rounded-3xl border border-[#E8EAED] bg-white p-5 lg:col-span-4 dark:border-[#2A313D] dark:bg-[#1C2129]">
          <div className="mb-3 flex items-center justify-between">
            <h3 className="font-display text-base font-bold text-[#17191C] dark:text-[#F3F5F8]">
              Yirik shaharlar
            </h3>
            <a
              href="#dunyo-shaharlari"
              className="text-xs font-semibold text-[#6B9FD6] hover:underline"
            >
              Barchasi
            </a>
          </div>

          <div className="flex flex-1 flex-col justify-between gap-2.5">
            {featuredCities.length === 0 ? (
              <div className="py-12 text-center text-sm text-[#858B94] dark:text-[#8E96A2]">
                Shaharlar ma’lumotlari yuklanmoqda...
              </div>
            ) : (
              featuredCities.map((item) => {
                const meta = decodeWeatherCode(item.weatherCode);
                const active = item.city.id === selectedCity.id;
                return (
                  <button
                    key={item.city.id}
                    type="button"
                    onClick={() => onSelectCity(item.city)}
                    className={`flex items-center justify-between gap-3 rounded-2xl border px-4 py-3 text-left transition-colors ${
                      active
                        ? 'border-[#6B9FD6] bg-[#EAF2FA] dark:bg-[#22344A]'
                        : 'border-[#E8EAED] bg-[#F5F6F7] hover:border-[#6B9FD6] dark:border-[#2A313D] dark:bg-[#15191F]'
                    }`}
                  >
                    <div className="min-w-0">
                      <p className="text-[11px] font-medium text-[#858B94] dark:text-[#8E96A2]">
                        {getCountryFlag(item.city.countryCode)} {item.city.country}
                      </p>
                      <p className="font-display truncate text-sm font-bold text-[#17191C] dark:text-[#F3F5F8]">
                        {item.city.name}
                      </p>
                      <p className="truncate text-xs text-[#858B94] dark:text-[#8E96A2]">
                        {meta.label}
                      </p>
                    </div>
                    <div className="flex shrink-0 items-center gap-2.5">
                      <WeatherIcon code={item.weatherCode} isDay={item.isDay} size={32} />
                      <span className="font-display tabular-nums text-lg font-bold text-[#17191C] dark:text-[#F3F5F8]">
                        {formatTemp(item.temperature, settings.tempUnit, false)}
                      </span>
                    </div>
                  </button>
                );
              })
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
