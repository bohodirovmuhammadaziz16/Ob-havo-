import { City, CityWeatherSummary, DailyPoint, HourlyPoint, WeatherData } from '../types/weather';
import { formatClockTime, formatUzbekDateInfo } from './forecast';

interface OpenMeteoResponse {
  latitude: number;
  longitude: number;
  utc_offset_seconds: number;
  timezone: string;
  current: {
    time: string;
    temperature_2m: number;
    relative_humidity_2m: number;
    apparent_temperature: number;
    is_day: number;
    precipitation: number;
    weather_code: number;
    cloud_cover: number;
    pressure_msl: number;
    wind_speed_10m: number;
    wind_direction_10m: number;
    wind_gusts_10m: number;
  };
  hourly: {
    time: string[];
    temperature_2m: number[];
    precipitation_probability: number[];
    precipitation: number[];
    weather_code: number[];
    relative_humidity_2m: number[];
    wind_speed_10m: number[];
    visibility: number[];
    uv_index: number[];
    is_day: number[];
  };
  daily: {
    time: string[];
    weather_code: number[];
    temperature_2m_max: number[];
    temperature_2m_min: number[];
    sunrise: string[];
    sunset: string[];
    uv_index_max: number[];
    precipitation_sum: number[];
    precipitation_probability_max: number[];
    wind_speed_10m_max: number[];
  };
}

export async function fetchCityWeather(city: City, signal?: AbortSignal): Promise<WeatherData> {
  const params = new URLSearchParams({
    latitude: city.latitude.toString(),
    longitude: city.longitude.toString(),
    current: [
      'temperature_2m',
      'relative_humidity_2m',
      'apparent_temperature',
      'is_day',
      'precipitation',
      'weather_code',
      'cloud_cover',
      'pressure_msl',
      'wind_speed_10m',
      'wind_direction_10m',
      'wind_gusts_10m',
    ].join(','),
    hourly: [
      'temperature_2m',
      'precipitation_probability',
      'precipitation',
      'weather_code',
      'relative_humidity_2m',
      'wind_speed_10m',
      'visibility',
      'uv_index',
      'is_day',
    ].join(','),
    daily: [
      'weather_code',
      'temperature_2m_max',
      'temperature_2m_min',
      'sunrise',
      'sunset',
      'uv_index_max',
      'precipitation_sum',
      'precipitation_probability_max',
      'wind_speed_10m_max',
    ].join(','),
    timezone: 'auto',
    forecast_days: '7',
  });

  const response = await fetch(`https://api.open-meteo.com/v1/forecast?${params.toString()}`, {
    signal,
  });

  if (!response.ok) {
    throw new Error('Ob-havo ma’lumotlarini yuklab bo‘lmadi. Keyinroq urinib ko‘ring.');
  }

  const raw = (await response.json()) as OpenMeteoResponse;

  // Match the current hour index in hourly arrays for visibility & UV index
  const currentHourPrefix = raw.current.time.slice(0, 13);
  let startIdx = raw.hourly.time.findIndex((t) => t.startsWith(currentHourPrefix));
  if (startIdx < 0) startIdx = 0;

  const hourly: HourlyPoint[] = raw.hourly.time
    .slice(startIdx, startIdx + 24)
    .map((time, offset) => {
      const idx = startIdx + offset;
      return {
        time,
        hourLabel: offset === 0 ? 'Hozir' : formatClockTime(time),
        temperature: raw.hourly.temperature_2m[idx] ?? raw.current.temperature_2m,
        precipitationProbability: raw.hourly.precipitation_probability[idx] ?? 0,
        precipitation: raw.hourly.precipitation[idx] ?? 0,
        weatherCode: raw.hourly.weather_code[idx] ?? raw.current.weather_code,
        humidity: raw.hourly.relative_humidity_2m[idx] ?? raw.current.relative_humidity_2m,
        windSpeed: raw.hourly.wind_speed_10m[idx] ?? raw.current.wind_speed_10m,
        visibility: raw.hourly.visibility[idx] ?? 10000,
        uvIndex: raw.hourly.uv_index[idx] ?? 0,
        isDay: (raw.hourly.is_day[idx] ?? raw.current.is_day) === 1,
      };
    });

  const daily: DailyPoint[] = raw.daily.time.map((date, idx) => {
    const { dayName, shortDayName, formattedDate } = formatUzbekDateInfo(date);
    return {
      date,
      dayName: idx === 0 ? 'Bugun' : idx === 1 ? 'Ertaga' : dayName,
      shortDayName: idx === 0 ? 'Bugun' : shortDayName,
      formattedDate,
      weatherCode: raw.daily.weather_code[idx] ?? 0,
      tempMax: raw.daily.temperature_2m_max[idx] ?? raw.current.temperature_2m,
      tempMin: raw.daily.temperature_2m_min[idx] ?? raw.current.temperature_2m,
      sunrise: raw.daily.sunrise[idx] ?? '',
      sunset: raw.daily.sunset[idx] ?? '',
      uvIndexMax: raw.daily.uv_index_max[idx] ?? 0,
      precipitationSum: raw.daily.precipitation_sum[idx] ?? 0,
      precipitationProbabilityMax: raw.daily.precipitation_probability_max[idx] ?? 0,
      windSpeedMax: raw.daily.wind_speed_10m_max[idx] ?? 0,
    };
  });

  const currentVisibility = raw.hourly.visibility[startIdx] ?? 10000;
  const currentUv = raw.hourly.uv_index[startIdx] ?? 0;

  return {
    city: {
      ...city,
      timezone: raw.timezone,
    },
    timezone: raw.timezone,
    utcOffsetSeconds: raw.utc_offset_seconds,
    fetchedAt: Date.now(),
    current: {
      temperature: raw.current.temperature_2m,
      apparentTemperature: raw.current.apparent_temperature,
      humidity: raw.current.relative_humidity_2m,
      isDay: raw.current.is_day === 1,
      precipitation: raw.current.precipitation,
      weatherCode: raw.current.weather_code,
      cloudCover: raw.current.cloud_cover,
      pressure: raw.current.pressure_msl,
      windSpeed: raw.current.wind_speed_10m,
      windDirection: raw.current.wind_direction_10m,
      windGusts: raw.current.wind_gusts_10m,
      visibility: currentVisibility,
      uvIndex: currentUv,
      time: raw.current.time,
    },
    hourly,
    daily,
  };
}

interface BatchResponseItem {
  current: {
    temperature_2m: number;
    apparent_temperature: number;
    relative_humidity_2m: number;
    wind_speed_10m: number;
    weather_code: number;
    is_day: number;
  };
  daily: {
    temperature_2m_max: number[];
    temperature_2m_min: number[];
  };
}

export async function fetchBatchCitiesWeather(
  cities: City[],
  signal?: AbortSignal
): Promise<CityWeatherSummary[]> {
  if (cities.length === 0) return [];

  const params = new URLSearchParams({
    latitude: cities.map((c) => c.latitude.toFixed(4)).join(','),
    longitude: cities.map((c) => c.longitude.toFixed(4)).join(','),
    current: [
      'temperature_2m',
      'apparent_temperature',
      'relative_humidity_2m',
      'wind_speed_10m',
      'weather_code',
      'is_day',
    ].join(','),
    daily: ['temperature_2m_max', 'temperature_2m_min'].join(','),
    timezone: 'auto',
    forecast_days: '1',
  });

  const response = await fetch(`https://api.open-meteo.com/v1/forecast?${params.toString()}`, {
    signal,
  });

  if (!response.ok) {
    throw new Error('Shaharlar ob-havosini yuklashda xatolik yuz berdi.');
  }

  const payload = (await response.json()) as BatchResponseItem | BatchResponseItem[];
  const list = Array.isArray(payload) ? payload : [payload];

  return cities.map((city, idx) => {
    const item = list[idx];
    return {
      city,
      temperature: item?.current?.temperature_2m ?? 0,
      apparentTemperature: item?.current?.apparent_temperature ?? 0,
      humidity: item?.current?.relative_humidity_2m ?? 0,
      windSpeed: item?.current?.wind_speed_10m ?? 0,
      weatherCode: item?.current?.weather_code ?? 0,
      isDay: (item?.current?.is_day ?? 1) === 1,
      tempMax: item?.daily?.temperature_2m_max?.[0] ?? 0,
      tempMin: item?.daily?.temperature_2m_min?.[0] ?? 0,
    };
  });
}
