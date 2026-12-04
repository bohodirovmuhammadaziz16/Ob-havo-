import { City, ContinentKey } from '../types/weather';

const COUNTRY_NAMES_UZ: Record<string, string> = {
  UZ: 'O‘zbekiston',
  GB: 'Buyuk Britaniya',
  JP: 'Yaponiya',
  US: 'AQSH',
  AE: 'BAA',
  TR: 'Turkiya',
  FR: 'Fransiya',
  DE: 'Germaniya',
  IT: 'Italiya',
  ES: 'Ispaniya',
  KR: 'Janubiy Koreya',
  CN: 'Xitoy',
  IN: 'Hindiston',
  SG: 'Singapur',
  KZ: 'Qozog‘iston',
  RU: 'Rossiya',
  EG: 'Misr',
  MA: 'Marokash',
  ZA: 'Janubiy Afrika',
  KE: 'Keniya',
  CA: 'Kanada',
  MX: 'Meksika',
  BR: 'Braziliya',
  AR: 'Argentina',
  CL: 'Chili',
  CO: 'Kolumbiya',
  AU: 'Avstraliya',
  NZ: 'Yangi Zelandiya',
  CH: 'Shveysariya',
  NO: 'Norvegiya',
  SE: 'Shvetsiya',
  TH: 'Tailand',
  SA: 'Saudiya Arabistoni',
  ID: 'Indoneziya',
};

export function getCountryFlag(countryCode?: string): string {
  if (!countryCode || countryCode.length !== 2) return '🌍';
  const code = countryCode.toUpperCase();
  const offset = 127397;
  return String.fromCodePoint(code.charCodeAt(0) + offset, code.charCodeAt(1) + offset);
}

export function translateCountryName(countryCode: string, fallbackName: string): string {
  return COUNTRY_NAMES_UZ[countryCode.toUpperCase()] || fallbackName || 'Noma’lum hudud';
}

export const POPULAR_CITIES: City[] = [
  {
    id: 'toshkent',
    name: 'Toshkent',
    country: 'O‘zbekiston',
    countryCode: 'UZ',
    latitude: 41.2995,
    longitude: 69.2401,
    continent: 'asia',
    photoUrl: '/src/assets/images/photo_sunny_tashkent_1796378898339.jpg',
    sceneTheme: 'sunny',
  },
  {
    id: 'samarqand',
    name: 'Samarqand',
    country: 'O‘zbekiston',
    countryCode: 'UZ',
    latitude: 39.6542,
    longitude: 66.9597,
    continent: 'asia',
    sceneTheme: 'sunny',
  },
  {
    id: 'london',
    name: 'London',
    country: 'Buyuk Britaniya',
    countryCode: 'GB',
    latitude: 51.5074,
    longitude: -0.1278,
    continent: 'europe',
    photoUrl: '/src/assets/images/photo_rainy_london_1796378898433.jpg',
    sceneTheme: 'rainy',
  },
  {
    id: 'tokio',
    name: 'Tokio',
    country: 'Yaponiya',
    countryCode: 'JP',
    latitude: 35.6762,
    longitude: 139.6503,
    continent: 'asia',
    photoUrl: '/src/assets/images/photo_cloudy_tokyo_1796378898969.jpg',
    sceneTheme: 'cloudy',
  },
  {
    id: 'nyu-york',
    name: 'Nyu-York',
    country: 'AQSH',
    countryCode: 'US',
    latitude: 40.7128,
    longitude: -74.006,
    continent: 'north_america',
    sceneTheme: 'skyline',
  },
  {
    id: 'dubay',
    name: 'Dubay',
    country: 'BAA',
    countryCode: 'AE',
    latitude: 25.2048,
    longitude: 55.2708,
    continent: 'asia',
    sceneTheme: 'desert',
  },
  {
    id: 'istanbul',
    name: 'Istanbul',
    country: 'Turkiya',
    countryCode: 'TR',
    latitude: 41.0082,
    longitude: 28.9784,
    continent: 'europe',
    sceneTheme: 'skyline',
  },
  {
    id: 'parij',
    name: 'Parij',
    country: 'Fransiya',
    countryCode: 'FR',
    latitude: 48.8566,
    longitude: 2.3522,
    continent: 'europe',
    photoUrl: '/src/assets/images/photo_skyline_paris_1796378898728.jpg',
    sceneTheme: 'skyline',
  },
];

export const WORLD_CITIES: City[] = [
  ...POPULAR_CITIES,
  {
    id: 'seul',
    name: 'Seul',
    country: 'Janubiy Koreya',
    countryCode: 'KR',
    latitude: 37.5665,
    longitude: 126.978,
    continent: 'asia',
    sceneTheme: 'skyline',
  },
  {
    id: 'singapur',
    name: 'Singapur',
    country: 'Singapur',
    countryCode: 'SG',
    latitude: 1.3521,
    longitude: 103.8198,
    continent: 'asia',
    photoUrl: '/src/assets/images/photo_tropical_coast_1796378898700.jpg',
    sceneTheme: 'tropical',
  },
  {
    id: 'syurix',
    name: 'Syurix',
    country: 'Shveysariya',
    countryCode: 'CH',
    latitude: 47.3769,
    longitude: 8.5417,
    continent: 'europe',
    photoUrl: '/src/assets/images/photo_snowy_mountains_1796378898364.jpg',
    sceneTheme: 'snowy',
  },
  {
    id: 'berlin',
    name: 'Berlin',
    country: 'Germaniya',
    countryCode: 'DE',
    latitude: 52.52,
    longitude: 13.405,
    continent: 'europe',
    sceneTheme: 'cloudy',
  },
  {
    id: 'qohira',
    name: 'Qohira',
    country: 'Misr',
    countryCode: 'EG',
    latitude: 30.0444,
    longitude: 31.2357,
    continent: 'africa',
    sceneTheme: 'desert',
  },
  {
    id: 'keyptaun',
    name: 'Keyptaun',
    country: 'Janubiy Afrika',
    countryCode: 'ZA',
    latitude: -33.9249,
    longitude: 18.4241,
    continent: 'africa',
    sceneTheme: 'tropical',
  },
  {
    id: 'kasablanka',
    name: 'Kasablanka',
    country: 'Marokash',
    countryCode: 'MA',
    latitude: 33.5731,
    longitude: -7.5898,
    continent: 'africa',
    sceneTheme: 'sunny',
  },
  {
    id: 'toronto',
    name: 'Toronto',
    country: 'Kanada',
    countryCode: 'CA',
    latitude: 43.6532,
    longitude: -79.3832,
    continent: 'north_america',
    sceneTheme: 'snowy',
  },
  {
    id: 'mexiko',
    name: 'Mexiko',
    country: 'Meksika',
    countryCode: 'MX',
    latitude: 19.4326,
    longitude: -99.1332,
    continent: 'north_america',
    sceneTheme: 'sunny',
  },
  {
    id: 'rio-de-janeyro',
    name: 'Rio-de-Janeyro',
    country: 'Braziliya',
    countryCode: 'BR',
    latitude: -22.9068,
    longitude: -43.1729,
    continent: 'south_america',
    sceneTheme: 'tropical',
  },
  {
    id: 'buenos-ayres',
    name: 'Buenos-Ayres',
    country: 'Argentina',
    countryCode: 'AR',
    latitude: -34.6037,
    longitude: -58.3816,
    continent: 'south_america',
    sceneTheme: 'cloudy',
  },
  {
    id: 'santyago',
    name: 'Santyago',
    country: 'Chili',
    countryCode: 'CL',
    latitude: -33.4489,
    longitude: -70.6693,
    continent: 'south_america',
    sceneTheme: 'snowy',
  },
  {
    id: 'sidney',
    name: 'Sidney',
    country: 'Avstraliya',
    countryCode: 'AU',
    latitude: -33.8688,
    longitude: 151.2093,
    continent: 'oceania',
    sceneTheme: 'tropical',
  },
  {
    id: 'oklend',
    name: 'Oklend',
    country: 'Yangi Zelandiya',
    countryCode: 'NZ',
    latitude: -36.8485,
    longitude: 174.7633,
    continent: 'oceania',
    sceneTheme: 'cloudy',
  },
];

export const CONTINENT_LABELS: Record<ContinentKey, string> = {
  all: 'Barchasi',
  asia: 'Osiyo',
  europe: 'Yevropa',
  africa: 'Afrika',
  north_america: 'Shimoliy Amerika',
  south_america: 'Janubiy Amerika',
  oceania: 'Okeaniya',
};

interface OpenMeteoGeoResult {
  id: number;
  name: string;
  latitude: number;
  longitude: number;
  country_code?: string;
  country?: string;
  admin1?: string;
  timezone?: string;
}

export async function searchCities(query: string, signal?: AbortSignal): Promise<City[]> {
  const trimmed = query.trim();
  if (trimmed.length < 2) return [];

  const url = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(
    trimmed
  )}&count=8&language=en&format=json`;

  const response = await fetch(url, { signal });
  if (!response.ok) {
    throw new Error('Shahar qidirish xizmatida xatolik yuz berdi.');
  }

  const data = (await response.json()) as { results?: OpenMeteoGeoResult[] };
  if (!data.results || data.results.length === 0) {
    return [];
  }

  return data.results.map((item) => {
    const code = (item.country_code || 'UN').toUpperCase();
    return {
      id: `${item.name.toLowerCase().replace(/\s+/g, '-')}-${item.latitude.toFixed(2)}-${item.longitude.toFixed(2)}`,
      name: item.name,
      country: translateCountryName(code, item.country || ''),
      countryCode: code,
      latitude: item.latitude,
      longitude: item.longitude,
      admin1: item.admin1,
      timezone: item.timezone,
    };
  });
}
