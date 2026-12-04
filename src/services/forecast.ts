import {
  CurrentWeather,
  DailyPoint,
  TempUnit,
  WeatherAdvisory,
  WeatherVisualKind,
} from '../types/weather';
import { convertTemp } from './settings';

export interface WeatherCodeMeta {
  kind: WeatherVisualKind;
  label: string;
  description: string;
}

const UZBEK_WEEKDAYS = [
  'Yakshanba',
  'Dushanba',
  'Seshanba',
  'Chorshanba',
  'Payshanba',
  'Juma',
  'Shanba',
];

const UZBEK_SHORT_WEEKDAYS = ['Yak', 'Dush', 'Sesh', 'Chor', 'Pay', 'Jum', 'Shan'];

const UZBEK_MONTHS = [
  'yanvar',
  'fevral',
  'mart',
  'aprel',
  'may',
  'iyun',
  'iyul',
  'avgust',
  'sentabr',
  'oktabr',
  'noyabr',
  'dekabr',
];

export function decodeWeatherCode(code: number): WeatherCodeMeta {
  if (code === 0) {
    return {
      kind: 'clear',
      label: 'Ochiq osmon',
      description: 'Havo musaffo va quyoshli, yog‘ingarchilik kutilmaydi.',
    };
  }
  if (code === 1) {
    return {
      kind: 'clear',
      label: 'Asosan ochiq',
      description: 'Kam bulutli, barqaror va yoqimli ob-havo.',
    };
  }
  if (code === 2) {
    return {
      kind: 'partly-cloudy',
      label: 'Qisman bulutli',
      description: 'Osmonda yengil bulutlar suzib yuradi.',
    };
  }
  if (code === 3) {
    return {
      kind: 'cloudy',
      label: 'Bulutli',
      description: 'Osmon asosan zich bulutlar bilan qoplangan.',
    };
  }
  if (code === 45 || code === 48) {
    return {
      kind: 'fog',
      label: 'Tumanli',
      description: 'Ko‘rinish masofasi pasaygan tuman kuzatilmoqda.',
    };
  }
  if (code === 51 || code === 53 || code === 55 || code === 56 || code === 57) {
    return {
      kind: 'drizzle',
      label: 'Mayda yomg‘ir',
      description: 'Vaqti-vaqti bilan yengil mayda yomg‘ir yog‘adi.',
    };
  }
  if (code === 61 || code === 63 || code === 80 || code === 81) {
    return {
      kind: 'rain',
      label: 'Yomg‘irli',
      description: 'O‘rtacha jadallikdagi yomg‘ir yog‘ishi kutilmoqda.',
    };
  }
  if (code === 65 || code === 66 || code === 67 || code === 82) {
    return {
      kind: 'heavy-rain',
      label: 'Kuchli yomg‘ir',
      description: 'Namgarchilik yuqori, jala va kuchli yomg‘ir ehtimoli bor.',
    };
  }
  if (
    code === 71 ||
    code === 73 ||
    code === 75 ||
    code === 77 ||
    code === 85 ||
    code === 86
  ) {
    return {
      kind: 'snow',
      label: 'Qor yog‘ishi',
      description: 'Harorat pasaygan va qor yog‘ishi kuzatilmoqda.',
    };
  }
  if (code === 95 || code === 96 || code === 99) {
    return {
      kind: 'thunderstorm',
      label: 'Momaqaldiroq',
      description: 'Chaqmoq, momaqaldiroq va kuchli shamol bo‘lishi mumkin.',
    };
  }

  return {
    kind: 'partly-cloudy',
    label: 'O‘zgaruvchan havo',
    description: 'Ob-havo sharoitlari kun davomida o‘zgarib turadi.',
  };
}

export function formatWindDirection(degrees: number): string {
  const dirs = [
    'Shimoliy',
    'Shimoli-sharqiy',
    'Sharqiy',
    'Janubi-sharqiy',
    'Janubiy',
    'Janubi-g‘arbiy',
    'G‘arbiy',
    'Shimoli-g‘arbiy',
  ];
  const index = Math.round((((degrees % 360) + 360) % 360) / 45) % 8;
  return dirs[index];
}

export function formatWindShort(degrees: number): string {
  const dirs = ['Sh', 'ShShq', 'Shq', 'JShq', 'J', 'JGb', 'Gb', 'ShGb'];
  const index = Math.round((((degrees % 360) + 360) % 360) / 45) % 8;
  return dirs[index];
}

export function formatUzbekDateInfo(isoDate: string): {
  dayName: string;
  shortDayName: string;
  formattedDate: string;
} {
  const [yearStr, monthStr, dayStr] = isoDate.split('-');
  const year = Number(yearStr);
  const month = Number(monthStr);
  const day = Number(dayStr);
  const dateObj = new Date(Date.UTC(year, month - 1, day, 12, 0, 0));
  const weekdayIdx = dateObj.getUTCDay();

  return {
    dayName: UZBEK_WEEKDAYS[weekdayIdx],
    shortDayName: UZBEK_SHORT_WEEKDAYS[weekdayIdx],
    formattedDate: `${day}-${UZBEK_MONTHS[month - 1]}`,
  };
}

export function formatClockTime(isoTimestamp: string): string {
  if (!isoTimestamp || !isoTimestamp.includes('T')) return '--:--';
  return isoTimestamp.split('T')[1].slice(0, 5);
}

export function getUvLabel(uv: number): string {
  if (uv < 3) return 'Past';
  if (uv < 6) return 'O‘rtacha';
  if (uv < 8) return 'Yuqori';
  if (uv < 11) return 'Juda yuqori';
  return 'Ekstremal';
}

export function evaluateWeatherAdvisories(
  current: CurrentWeather,
  today: DailyPoint | undefined,
  unit: TempUnit
): WeatherAdvisory[] {
  const advisories: WeatherAdvisory[] = [];

  const maxRain = Math.max(current.precipitation, today?.precipitationSum ?? 0);
  if (
    [65, 67, 82, 95, 96, 99].includes(current.weatherCode) ||
    maxRain >= 12
  ) {
    advisories.push({
      id: 'advisory-rain',
      type: 'rain',
      severity: maxRain >= 25 ? 'high' : 'moderate',
      title: 'Kuchli yomg‘ir haqida ogohlantirish',
      description:
        'Open-Meteo prognoz ma’lumotlariga ko‘ra yog‘ingarchilik miqdori oshgan. Soyabon va suv o‘tkazmaydigan kiyim tavsiya etiladi.',
      metricLabel: `${maxRain.toFixed(1)} mm`,
    });
  }

  const peakWind = Math.max(current.windSpeed, current.windGusts, today?.windSpeedMax ?? 0);
  if (peakWind >= 40) {
    advisories.push({
      id: 'advisory-wind',
      type: 'wind',
      severity: peakWind >= 60 ? 'high' : 'moderate',
      title: 'Kuchli shamol haqida ogohlantirish',
      description:
        'Ochiq hududlarda shamol tezligi yuqori ko‘rsatkichga yetmoqda. Harakatlanishda ehtiyot bo‘ling.',
      metricLabel: `${Math.round(peakWind)} km/soat`,
    });
  }

  if ([71, 73, 75, 77, 85, 86].includes(current.weatherCode)) {
    advisories.push({
      id: 'advisory-snow',
      type: 'snow',
      severity: current.weatherCode === 75 || current.weatherCode === 86 ? 'high' : 'moderate',
      title: 'Qor yog‘ishi haqida ogohlantirish',
      description:
        'Yo‘llarda sirpanchiq va qor qoplami hosil bo‘lishi mumkin. Issiq kiyining va yo‘l harakatida ehtiyotkor bo‘ling.',
      metricLabel: `${Math.round(convertTemp(current.temperature, unit))}°${unit}`,
    });
  }

  const peakTemp = Math.max(current.temperature, today?.tempMax ?? current.temperature);
  if (peakTemp >= 36) {
    advisories.push({
      id: 'advisory-heat',
      type: 'heat',
      severity: peakTemp >= 40 ? 'high' : 'moderate',
      title: 'Issiq ob-havo haqida ogohlantirish',
      description:
        'Harorat yuqori darajada saqlanmoqda. Ko‘proq suv iching va tushki quyosh nurlaridan saqlaning.',
      metricLabel: `${Math.round(convertTemp(peakTemp, unit))}°${unit}`,
    });
  }

  return advisories;
}
