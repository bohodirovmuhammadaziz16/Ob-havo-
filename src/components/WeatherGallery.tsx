import React, { useState } from 'react';
import { POPULAR_CITIES } from '../services/geocoding';
import { City } from '../types/weather';

interface WeatherGalleryProps {
  onSelectCity: (city: City) => void;
}

type GalleryCategory =
  | 'all'
  | 'sunny'
  | 'rainy'
  | 'snowy'
  | 'cloudy'
  | 'mountains'
  | 'tropical'
  | 'skyline';

interface GalleryItem {
  id: string;
  category: Exclude<GalleryCategory, 'all'>;
  categoryLabel: string;
  title: string;
  location: string;
  caption: string;
  imageUrl?: string;
  cityQuery?: City;
}

const CATEGORIES: { key: GalleryCategory; label: string }[] = [
  { key: 'all', label: 'Barchasi' },
  { key: 'sunny', label: 'Quyoshli ob-havo' },
  { key: 'rainy', label: 'Yomg‘irli ob-havo' },
  { key: 'snowy', label: 'Qorli ob-havo' },
  { key: 'cloudy', label: 'Bulutli osmon' },
  { key: 'mountains', label: 'Tog‘lar' },
  { key: 'tropical', label: 'Tropik manzaralar' },
  { key: 'skyline', label: 'Shahar panoramasi' },
];

const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-sunny',
    category: 'sunny',
    categoryLabel: 'Quyoshli ob-havo',
    title: 'Toshkent uzra musaffo tong',
    location: 'Toshkent, O‘zbekiston',
    caption: 'Moviy osmon va Chimyon tog‘ tizmasi fonida tiniq quyoshli kun.',
    imageUrl: '/src/assets/images/photo_sunny_tashkent_1796378898339.jpg',
    cityQuery: POPULAR_CITIES[0],
  },
  {
    id: 'gal-rainy',
    category: 'rainy',
    categoryLabel: 'Yomg‘irli ob-havo',
    title: 'Temza bo‘yidagi yomg‘irli oqshom',
    location: 'London, Buyuk Britaniya',
    caption: 'Nam tosh yo‘laklar va kulrang bulutlar orasidagi sokin yomg‘ir.',
    imageUrl: '/src/assets/images/photo_rainy_london_1796378898433.jpg',
    cityQuery: POPULAR_CITIES[2],
  },
  {
    id: 'gal-snowy',
    category: 'snowy',
    categoryLabel: 'Qorli ob-havo',
    title: 'Alp cho‘qqilarida qish nafasi',
    location: 'Shveysariya Alplari',
    caption: 'Sovuq va tiniq tog‘ havosi hamda oppoq qor qoplami.',
    imageUrl: '/src/assets/images/photo_snowy_mountains_1796378898364.jpg',
    cityQuery: {
      id: 'syurix',
      name: 'Syurix',
      country: 'Shveysariya',
      countryCode: 'CH',
      latitude: 47.3769,
      longitude: 8.5417,
    },
  },
  {
    id: 'gal-cloudy',
    category: 'cloudy',
    categoryLabel: 'Bulutli osmon',
    title: 'Tokio ustidagi qatlamli bulutlar',
    location: 'Tokio, Yaponiya',
    caption: 'Kechki shahar chiroqlari va osmonni qoplagan zich bulutlar.',
    imageUrl: '/src/assets/images/photo_cloudy_tokyo_1796378898969.jpg',
    cityQuery: POPULAR_CITIES[3],
  },
  {
    id: 'gal-tropical',
    category: 'tropical',
    categoryLabel: 'Tropik manzaralar',
    title: 'Okean sohili va iliq shabada',
    location: 'Tropik sohil',
    caption: 'Moviy suvlar, palma daraxtlari va yengil oq bulutlar.',
    imageUrl: '/src/assets/images/photo_tropical_coast_1796378898700.jpg',
    cityQuery: {
      id: 'singapur',
      name: 'Singapur',
      country: 'Singapur',
      countryCode: 'SG',
      latitude: 1.3521,
      longitude: 103.8198,
    },
  },
  {
    id: 'gal-skyline',
    category: 'skyline',
    categoryLabel: 'Shahar panoramasi',
    title: 'Parij tomlarida oltin soat',
    location: 'Parij, Fransiya',
    caption: 'Kechki quyosh nurlari ostida tarixiy shahar manzarasi.',
    imageUrl: '/src/assets/images/photo_skyline_paris_1796378898728.jpg',
    cityQuery: POPULAR_CITIES[7],
  },
  {
    id: 'gal-mountains',
    category: 'mountains',
    categoryLabel: 'Tog‘lar',
    title: 'Baland tog‘ dovonida tonggi tuman',
    location: 'Tyan-Shan tizmasi',
    caption: 'Vodiylar uzra suzib yurgan tuman va quyosh nurlari.',
    cityQuery: POPULAR_CITIES[1],
  },
];

export const WeatherGallery: React.FC<WeatherGalleryProps> = ({ onSelectCity }) => {
  const [selectedCategory, setSelectedCategory] = useState<GalleryCategory>('all');
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const visibleItems =
    selectedCategory === 'all'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === selectedCategory);

  return (
    <section className="mx-auto max-w-[1320px] px-4 py-8 sm:px-6 lg:px-8">
      <div className="mb-5 flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
        <div>
          <h2 className="font-display text-2xl font-bold tracking-tight text-[#17191C] dark:text-[#F3F5F8]">
            Ob-havo fotografiyasi va ilhom
          </h2>
          <p className="mt-1 text-sm text-[#858B94] dark:text-[#8E96A2]">
            Turli iqlim mintaqalari va ob-havo holatlarining saralangan vizual manzaralari
          </p>
        </div>
      </div>

      <div
        role="tablist"
        aria-label="Fotografiya toifalari"
        className="mb-6 flex flex-wrap gap-2"
      >
        {CATEGORIES.map((cat) => {
          const active = selectedCategory === cat.key;
          return (
            <button
              key={cat.key}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setSelectedCategory(cat.key)}
              className={`h-9 rounded-xl border px-3.5 text-xs font-semibold whitespace-nowrap transition-colors ${
                active
                  ? 'border-[#6B9FD6] bg-[#6B9FD6] text-white'
                  : 'border-[#E8EAED] bg-[#F5F6F7] text-[#17191C] hover:border-[#6B9FD6] dark:border-[#2A313D] dark:bg-[#1C2129] dark:text-[#F3F5F8]'
              }`}
            >
              {cat.label}
            </button>
          );
        })}
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {visibleItems.map((item, idx) => {
          const isWide = selectedCategory === 'all' && idx === 0;
          const showPhoto = Boolean(item.imageUrl) && !failedImages[item.id];

          return (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                if (item.cityQuery) {
                  onSelectCity(item.cityQuery);
                  document.getElementById('ob-havo')?.scrollIntoView({ behavior: 'smooth' });
                }
              }}
              className={`group relative overflow-hidden rounded-3xl border border-[#E8EAED] bg-[#F5F6F7] text-left dark:border-[#2A313D] dark:bg-[#1C2129] ${
                isWide ? 'sm:col-span-2 aspect-[16/9] sm:aspect-[21/9]' : 'aspect-[4/3]'
              }`}
            >
              {showPhoto ? (
                <img
                  src={item.imageUrl}
                  alt={item.title}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  onError={() => setFailedImages((prev) => ({ ...prev, [item.id]: true }))}
                  className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                />
              ) : (
                <div className="h-full w-full bg-gradient-to-br from-[#2B4865] via-[#6B9FD6] to-[#EAF2FA]">
                  <svg
                    viewBox="0 0 600 400"
                    preserveAspectRatio="xMidYMid slice"
                    className="h-full w-full transition-transform duration-500 ease-out group-hover:scale-105"
                    aria-hidden="true"
                  >
                    <circle cx="470" cy="105" r="42" fill="#FDE68A" fillOpacity="0.9" />
                    <path
                      d="M0 300L115 190L215 265L345 140L475 255L600 175V400H0V300Z"
                      fill="#334E68"
                      fillOpacity="0.72"
                    />
                    <path
                      d="M0 340L155 245L280 315L420 215L600 310V400H0V340Z"
                      fill="#1E293B"
                    />
                  </svg>
                </div>
              )}

              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-transparent" />

              <div className="absolute right-5 bottom-4 left-5 text-white">
                <p className="text-xs font-medium text-white/80">
                  {item.categoryLabel} · {item.location}
                </p>
                <h3 className="font-display mt-1 text-lg font-bold leading-snug sm:text-xl">
                  {item.title}
                </h3>
                <p className="mt-1 line-clamp-2 text-xs text-white/85">{item.caption}</p>
              </div>
            </button>
          );
        })}
      </div>
    </section>
  );
};
