import { AsrSchool, CalculationMethodId, CityPreset, PrayerId } from '../types/islam';
import { parseLocalDateKey } from './dates';

export interface CalculationMethodConfig {
  id: CalculationMethodId;
  name: string;
  fajrAngle: number;
  ishaAngle?: number;
  ishaMinutesAfterMaghrib?: number;
}

export const CALCULATION_METHODS: Record<CalculationMethodId, CalculationMethodConfig> = {
  ISNA: {
    id: 'ISNA',
    name: 'ISNA (North America)',
    fajrAngle: 15,
    ishaAngle: 15,
  },
  MWL: {
    id: 'MWL',
    name: 'Muslim World League',
    fajrAngle: 18,
    ishaAngle: 17,
  },
  UMM_AL_QURA: {
    id: 'UMM_AL_QURA',
    name: 'Umm al-Qura (Makkah)',
    fajrAngle: 18.5,
    ishaMinutesAfterMaghrib: 90,
  },
  EGYPT: {
    id: 'EGYPT',
    name: 'Egyptian General Authority',
    fajrAngle: 19.5,
    ishaAngle: 17.5,
  },
  KARACHI: {
    id: 'KARACHI',
    name: 'Univ. of Islamic Sciences, Karachi',
    fajrAngle: 18,
    ishaAngle: 18,
  },
};

export const CITY_PRESETS: CityPreset[] = [
  {
    name: 'Makkah',
    country: 'Saudi Arabia',
    latitude: 21.4225,
    longitude: 39.8262,
    timezoneOffsetHours: 3,
    method: 'UMM_AL_QURA',
  },
  {
    name: 'Madinah',
    country: 'Saudi Arabia',
    latitude: 24.4672,
    longitude: 39.6111,
    timezoneOffsetHours: 3,
    method: 'UMM_AL_QURA',
  },
  {
    name: 'New York',
    country: 'USA',
    latitude: 40.7128,
    longitude: -74.006,
    timezoneOffsetHours: -5,
    method: 'ISNA',
  },
  {
    name: 'Toronto',
    country: 'Canada',
    latitude: 43.6532,
    longitude: -79.3832,
    timezoneOffsetHours: -5,
    method: 'ISNA',
  },
  {
    name: 'London',
    country: 'UK',
    latitude: 51.5074,
    longitude: -0.1278,
    timezoneOffsetHours: 0,
    method: 'MWL',
  },
  {
    name: 'Istanbul',
    country: 'Turkey',
    latitude: 41.0082,
    longitude: 28.9784,
    timezoneOffsetHours: 3,
    method: 'MWL',
  },
  {
    name: 'Cairo',
    country: 'Egypt',
    latitude: 30.0444,
    longitude: 31.2357,
    timezoneOffsetHours: 2,
    method: 'EGYPT',
  },
  {
    name: 'Dubai',
    country: 'UAE',
    latitude: 25.2048,
    longitude: 55.2708,
    timezoneOffsetHours: 4,
    method: 'UMM_AL_QURA',
  },
  {
    name: 'Karachi',
    country: 'Pakistan',
    latitude: 24.8607,
    longitude: 67.0011,
    timezoneOffsetHours: 5,
    method: 'KARACHI',
  },
  {
    name: 'Kuala Lumpur',
    country: 'Malaysia',
    latitude: 3.139,
    longitude: 101.6869,
    timezoneOffsetHours: 8,
    method: 'MWL',
  },
  {
    name: 'Jakarta',
    country: 'Indonesia',
    latitude: -6.2088,
    longitude: 106.8456,
    timezoneOffsetHours: 7,
    method: 'MWL',
  },
  {
    name: 'Sydney',
    country: 'Australia',
    latitude: -33.8688,
    longitude: 151.2093,
    timezoneOffsetHours: 11,
    method: 'MWL',
  },
];

export interface DailyPrayerTimes {
  fajr: number; // Decimal hours in local timezone
  sunrise: number;
  dhuhr: number;
  asr: number;
  maghrib: number;
  isha: number;
}

const D2R = Math.PI / 180;
const R2D = 180 / Math.PI;

function sinDeg(deg: number): number {
  return Math.sin(deg * D2R);
}
function cosDeg(deg: number): number {
  return Math.cos(deg * D2R);
}
function tanDeg(deg: number): number {
  return Math.tan(deg * D2R);
}
function asinDeg(val: number): number {
  return Math.asin(Math.max(-1, Math.min(1, val))) * R2D;
}
function acosDeg(val: number): number {
  return Math.acos(Math.max(-1, Math.min(1, val))) * R2D;
}
function atanDeg(val: number): number {
  return Math.atan(val) * R2D;
}
function atan2Deg(y: number, x: number): number {
  return Math.atan2(y, x) * R2D;
}

function fixAngle(angle: number): number {
  const res = angle % 360;
  return res < 0 ? res + 360 : res;
}

function fixHour(hour: number): number {
  const res = hour % 24;
  return res < 0 ? res + 24 : res;
}

function julianDate(year: number, month: number, day: number): number {
  let y = year;
  let m = month;
  if (m <= 2) {
    y -= 1;
    m += 12;
  }
  const A = Math.floor(y / 100);
  const B = 2 - A + Math.floor(A / 4);
  return Math.floor(365.25 * (y + 4716)) + Math.floor(30.6001 * (m + 1)) + day + B - 1524.5;
}

function sunPosition(jd: number): { declination: number; equationOfTime: number } {
  const D = jd - 2451545.0;
  const g = fixAngle(357.529 + 0.98560028 * D);
  const q = fixAngle(280.459 + 0.98564736 * D);
  const L = fixAngle(q + 1.915 * sinDeg(g) + 0.02 * sinDeg(2 * g));
  const e = 23.439 - 0.00000036 * D;
  const RA = fixHour(atan2Deg(cosDeg(e) * sinDeg(L), cosDeg(L)) / 15);
  const declination = asinDeg(sinDeg(e) * sinDeg(L));
  let equationOfTime = q / 15 - RA;
  if (equationOfTime > 12) equationOfTime -= 24;
  if (equationOfTime < -12) equationOfTime += 24;
  return { declination, equationOfTime };
}

function computeHourAngle(latitude: number, declination: number, targetAltitudeDeg: number): number {
  const cosH =
    (sinDeg(targetAltitudeDeg) - sinDeg(latitude) * sinDeg(declination)) /
    (cosDeg(latitude) * cosDeg(declination));

  if (cosH < -1 || cosH > 1) {
    // High-latitude safe clamp so prayer schedule never returns NaN
    const clamped = Math.max(-0.98, Math.min(0.98, cosH));
    return acosDeg(clamped) / 15;
  }
  return acosDeg(cosH) / 15;
}

export function calculatePrayerTimes(params: {
  dateKey: string;
  latitude: number;
  longitude: number;
  timezoneOffsetHours: number;
  methodId: CalculationMethodId;
  asrSchool: AsrSchool;
}): DailyPrayerTimes {
  const dt = parseLocalDateKey(params.dateKey);
  const baseJd = julianDate(dt.getFullYear(), dt.getMonth() + 1, dt.getDate());
  const method = CALCULATION_METHODS[params.methodId];

  // Estimate solar position near local noon for each prayer calculation
  const noonJd = baseJd + 0.5 - params.longitude / 360;
  const sunNoon = sunPosition(noonJd);
  const dhuhr = fixHour(12 + params.timezoneOffsetHours - params.longitude / 15 - sunNoon.equationOfTime);

  const sunSunrise = sunPosition(baseJd + 0.25 - params.longitude / 360);
  const sunrise = fixHour(
    12 +
      params.timezoneOffsetHours -
      params.longitude / 15 -
      sunSunrise.equationOfTime -
      computeHourAngle(params.latitude, sunSunrise.declination, -0.833)
  );

  const fajrSun = sunPosition(baseJd + 0.2 - params.longitude / 360);
  const fajr = fixHour(
    12 +
      params.timezoneOffsetHours -
      params.longitude / 15 -
      fajrSun.equationOfTime -
      computeHourAngle(params.latitude, fajrSun.declination, -method.fajrAngle)
  );

  const asrSun = sunPosition(baseJd + 0.65 - params.longitude / 360);
  const shadowFactor = params.asrSchool === 'hanafi' ? 2 : 1;
  const asrAlt = atanDeg(1 / (shadowFactor + tanDeg(Math.abs(params.latitude - asrSun.declination))));
  const asr = fixHour(
    12 +
      params.timezoneOffsetHours -
      params.longitude / 15 -
      asrSun.equationOfTime +
      computeHourAngle(params.latitude, asrSun.declination, asrAlt)
  );

  const maghribSun = sunPosition(baseJd + 0.75 - params.longitude / 360);
  const maghrib = fixHour(
    12 +
      params.timezoneOffsetHours -
      params.longitude / 15 -
      maghribSun.equationOfTime +
      computeHourAngle(params.latitude, maghribSun.declination, -0.833)
  );

  let isha: number;
  if (method.ishaMinutesAfterMaghrib !== undefined) {
    isha = fixHour(maghrib + method.ishaMinutesAfterMaghrib / 60);
  } else {
    const ishaSun = sunPosition(baseJd + 0.82 - params.longitude / 360);
    isha = fixHour(
      12 +
        params.timezoneOffsetHours -
        params.longitude / 15 -
        ishaSun.equationOfTime +
        computeHourAngle(params.latitude, ishaSun.declination, -(method.ishaAngle ?? 17))
    );
  }

  return { fajr, sunrise, dhuhr, asr, maghrib, isha };
}

export function formatHourTo12h(decimalHours: number): string {
  const totalMinutes = Math.round(fixHour(decimalHours) * 60) % 1440;
  const h24 = Math.floor(totalMinutes / 60);
  const mins = totalMinutes % 60;
  const period = h24 >= 12 ? 'PM' : 'AM';
  const h12 = h24 % 12 === 0 ? 12 : h24 % 12;
  return `${h12}:${String(mins).padStart(2, '0')} ${period}`;
}

export interface PrayerScheduleState {
  currentPrayer: PrayerId | 'none';
  nextPrayer: PrayerId;
  minutesUntilNext: number;
}

export function getPrayerScheduleState(
  times: DailyPrayerTimes,
  now: Date = new Date()
): PrayerScheduleState {
  const nowHours = now.getHours() + now.getMinutes() / 60 + now.getSeconds() / 3600;

  if (nowHours < times.fajr) {
    return {
      currentPrayer: 'isha',
      nextPrayer: 'fajr',
      minutesUntilNext: Math.max(1, Math.round((times.fajr - nowHours) * 60)),
    };
  }
  if (nowHours < times.sunrise) {
    return {
      currentPrayer: 'fajr',
      nextPrayer: 'dhuhr',
      minutesUntilNext: Math.max(1, Math.round((times.dhuhr - nowHours) * 60)),
    };
  }
  if (nowHours < times.dhuhr) {
    return {
      currentPrayer: 'none',
      nextPrayer: 'dhuhr',
      minutesUntilNext: Math.max(1, Math.round((times.dhuhr - nowHours) * 60)),
    };
  }
  if (nowHours < times.asr) {
    return {
      currentPrayer: 'dhuhr',
      nextPrayer: 'asr',
      minutesUntilNext: Math.max(1, Math.round((times.asr - nowHours) * 60)),
    };
  }
  if (nowHours < times.maghrib) {
    return {
      currentPrayer: 'asr',
      nextPrayer: 'maghrib',
      minutesUntilNext: Math.max(1, Math.round((times.maghrib - nowHours) * 60)),
    };
  }
  if (nowHours < times.isha) {
    return {
      currentPrayer: 'maghrib',
      nextPrayer: 'isha',
      minutesUntilNext: Math.max(1, Math.round((times.isha - nowHours) * 60)),
    };
  }

  return {
    currentPrayer: 'isha',
    nextPrayer: 'fajr',
    minutesUntilNext: Math.max(1, Math.round((24 - nowHours + times.fajr) * 60)),
  };
}

export function formatMinutesCountdown(totalMinutes: number): string {
  const hrs = Math.floor(totalMinutes / 60);
  const mins = totalMinutes % 60;
  if (hrs === 0) return `${mins}m`;
  if (mins === 0) return `${hrs}h`;
  return `${hrs}h ${mins}m`;
}
