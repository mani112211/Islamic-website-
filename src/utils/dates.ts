import { PRAYER_ORDER } from '../data/prayers';
import { DayLog, PrayerId, PrayerRecord, ProfileData, SunnahId } from '../types/islam';

export function toLocalDateKey(date: Date = new Date()): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function parseLocalDateKey(dateKey: string): Date {
  const [y, m, d] = dateKey.split('-').map(Number);
  return new Date(y, (m || 1) - 1, d || 1, 12, 0, 0, 0);
}

export function shiftDateKey(dateKey: string, deltaDays: number): string {
  const dt = parseLocalDateKey(dateKey);
  dt.setDate(dt.getDate() + deltaDays);
  return toLocalDateKey(dt);
}

export function formatReadableDate(dateKey: string): string {
  const dt = parseLocalDateKey(dateKey);
  return new Intl.DateTimeFormat('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  }).format(dt);
}

export function formatShortDate(dateKey: string): string {
  const dt = parseLocalDateKey(dateKey);
  return new Intl.DateTimeFormat('en-US', {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
  }).format(dt);
}

export function formatHijriDate(dateKey: string): string {
  const dt = parseLocalDateKey(dateKey);
  const locales = ['en-u-ca-islamic-umalqura', 'en-u-ca-islamic-civil', 'en-u-ca-islamic'];
  for (const locale of locales) {
    try {
      const formatted = new Intl.DateTimeFormat(locale, {
        day: 'numeric',
        month: 'long',
        year: 'numeric',
      }).format(dt);
      if (formatted && !formatted.includes('Invalid')) {
        return formatted;
      }
    } catch {
      // Try next Islamic calendar variant
    }
  }
  return '';
}

export function createEmptyDayLog(dateKey: string): DayLog {
  const prayers = {} as Record<PrayerId, PrayerRecord>;
  for (const id of PRAYER_ORDER) {
    prayers[id] = { status: 'pending' };
  }

  const sunnah: Record<SunnahId, boolean> = {
    fajr_sunnah: false,
    duha: false,
    dhuhr_sunnah: false,
    maghrib_sunnah: false,
    isha_sunnah: false,
    witr: false,
    tahajjud: false,
  };

  return {
    date: dateKey,
    prayers,
    sunnah,
    dailyHabits: {},
    duaCounts: {},
    tasbihCounts: {},
  };
}

export function countDayTasbih(log?: DayLog): number {
  if (!log || !log.tasbihCounts) return 0;
  return Object.values(log.tasbihCounts).reduce((sum, n) => sum + (n || 0), 0);
}

export function countDaySunnah(log?: DayLog): number {
  if (!log || !log.sunnah) return 0;
  return Object.values(log.sunnah).filter(Boolean).length;
}

export function countDayHabits(log?: DayLog): number {
  if (!log || !log.dailyHabits) return 0;
  return Object.values(log.dailyHabits).filter(Boolean).length;
}

export function countDayDuas(log?: DayLog): number {
  if (!log || !log.duaCounts) return 0;
  return Object.values(log.duaCounts).filter((n) => n > 0).length;
}

export function getAllTimeTasbihTotals(profile: ProfileData): Record<string, number> {
  const totals: Record<string, number> = {};
  for (const log of Object.values(profile.logs)) {
    if (!log?.tasbihCounts) continue;
    for (const [id, val] of Object.entries(log.tasbihCounts)) {
      totals[id] = (totals[id] || 0) + (val || 0);
    }
  }
  return totals;
}

export function countCompletedFard(log?: DayLog): number {
  if (!log) return 0;
  return PRAYER_ORDER.reduce((acc, id) => {
    return acc + (log.prayers[id]?.status === 'done' ? 1 : 0);
  }, 0);
}

export function countMissedFard(log?: DayLog): number {
  if (!log) return 0;
  return PRAYER_ORDER.reduce((acc, id) => {
    return acc + (log.prayers[id]?.status === 'missed' ? 1 : 0);
  }, 0);
}

export function isPerfectPrayerDay(log?: DayLog): boolean {
  return countCompletedFard(log) === PRAYER_ORDER.length;
}

export interface StreakSummary {
  currentStreak: number;
  bestStreak: number;
  last7Completed: number;
  last7Total: number;
  last30PerfectDays: number;
}

export function calculateStreakSummary(
  logs: Record<string, DayLog>,
  referenceDateKey: string = toLocalDateKey()
): StreakSummary {
  // Current streak counts consecutive 5/5 days ending today or yesterday
  let currentStreak = 0;
  let cursor = isPerfectPrayerDay(logs[referenceDateKey])
    ? referenceDateKey
    : shiftDateKey(referenceDateKey, -1);

  while (isPerfectPrayerDay(logs[cursor])) {
    currentStreak += 1;
    cursor = shiftDateKey(cursor, -1);
  }

  // Best streak across all recorded dates sorted ascending
  const sortedDates = Object.keys(logs).sort();
  let bestStreak = 0;
  let running = 0;
  let prevDate: string | null = null;

  for (const dateKey of sortedDates) {
    if (isPerfectPrayerDay(logs[dateKey])) {
      if (prevDate && shiftDateKey(prevDate, 1) === dateKey) {
        running += 1;
      } else {
        running = 1;
      }
      prevDate = dateKey;
      if (running > bestStreak) bestStreak = running;
    } else {
      running = 0;
      prevDate = null;
    }
  }

  let last7Completed = 0;
  for (let i = 0; i < 7; i += 1) {
    const k = shiftDateKey(referenceDateKey, -i);
    last7Completed += countCompletedFard(logs[k]);
  }

  let last30PerfectDays = 0;
  for (let i = 0; i < 30; i += 1) {
    const k = shiftDateKey(referenceDateKey, -i);
    if (isPerfectPrayerDay(logs[k])) {
      last30PerfectDays += 1;
    }
  }

  return {
    currentStreak,
    bestStreak: Math.max(bestStreak, currentStreak),
    last7Completed,
    last7Total: 35,
    last30PerfectDays,
  };
}
