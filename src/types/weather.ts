export type TempUnit = 'C' | 'F';
export type WindUnit = 'kmh' | 'ms';
export type ThemeMode = 'light' | 'dark';

export type ContinentKey =
  | 'all'
  | 'asia'
  | 'europe'
  | 'africa'
  | 'north_america'
  | 'south_america'
  | 'oceania';

export type WeatherVisualKind =
  | 'clear'
  | 'partly-cloudy'
  | 'cloudy'
  | 'fog'
  | 'drizzle'
  | 'rain'
  | 'heavy-rain'
  | 'snow'
  | 'thunderstorm';

export interface City {
  id: string;
  name: string;
  country: string;
  countryCode: string;
  latitude: number;
  longitude: number;
  continent?: Exclude<ContinentKey, 'all'>;
  admin1?: string;
  timezone?: string;
  photoUrl?: string;
  sceneTheme?: 'sunny' | 'rainy' | 'snowy' | 'cloudy' | 'tropical' | 'skyline' | 'desert';
}

export interface CurrentWeather {
  temperature: number;
  apparentTemperature: number;
  humidity: number;
  isDay: boolean;
  precipitation: number;
  weatherCode: number;
  cloudCover: number;
  pressure: number;
  windSpeed: number;
  windDirection: number;
  windGusts: number;
  visibility: number;
  uvIndex: number;
  time: string;
}

export interface HourlyPoint {
  time: string;
  hourLabel: string;
  temperature: number;
  precipitationProbability: number;
  precipitation: number;
  weatherCode: number;
  humidity: number;
  windSpeed: number;
  visibility: number;
  uvIndex: number;
  isDay: boolean;
}

export interface DailyPoint {
  date: string;
  dayName: string;
  shortDayName: string;
  formattedDate: string;
  weatherCode: number;
  tempMax: number;
  tempMin: number;
  sunrise: string;
  sunset: string;
  uvIndexMax: number;
  precipitationSum: number;
  precipitationProbabilityMax: number;
  windSpeedMax: number;
}

export interface WeatherData {
  city: City;
  timezone: string;
  utcOffsetSeconds: number;
  fetchedAt: number;
  current: CurrentWeather;
  hourly: HourlyPoint[];
  daily: DailyPoint[];
}

export interface CityWeatherSummary {
  city: City;
  temperature: number;
  apparentTemperature: number;
  humidity: number;
  windSpeed: number;
  weatherCode: number;
  isDay: boolean;
  tempMax: number;
  tempMin: number;
}

export interface WeatherSettings {
  tempUnit: TempUnit;
  windUnit: WindUnit;
  theme: ThemeMode;
  preferredCityId: string;
  showAlerts: boolean;
  showCharts: boolean;
  autoRefresh: boolean;
}

export interface WeatherAdvisory {
  id: string;
  type: 'rain' | 'wind' | 'snow' | 'heat';
  severity: 'moderate' | 'high';
  title: string;
  description: string;
  metricLabel: string;
}

export interface ToastMessage {
  id: string;
  text: string;
  variant: 'info' | 'success' | 'error';
}
