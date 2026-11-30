import { describe, expect, it } from 'vitest';
import { DAILY_DUAS, DUA_CATEGORIES } from '../data/duas';
import { FARD_PRAYERS, PRAYER_ORDER, SUNNAH_PRAYERS } from '../data/prayers';
import { DayLog } from '../types/islam';
import {
  calculateStreakSummary,
  countDayTasbih,
  createEmptyDayLog,
  getAllTimeTasbihTotals,
  shiftDateKey,
} from './dates';
import { calculatePrayerTimes, CITY_PRESETS, formatHourTo12h } from './prayerTimes';
import { createDefaultProfile, createInitialStore, isValidImportedStore } from './storage';

function makeFullDay(dateKey: string): DayLog {
  const log = createEmptyDayLog(dateKey);
  for (const p of PRAYER_ORDER) {
    log.prayers[p] = { status: 'done', mode: 'on_time', completedAt: '12:00 PM' };
  }
  return log;
}

describe('Solar Prayer Times Calculator', () => {
  it('computes strictly ascending prayer times for global presets', () => {
    for (const city of CITY_PRESETS) {
      const times = calculatePrayerTimes({
        dateKey: '2026-11-30',
        latitude: city.latitude,
        longitude: city.longitude,
        timezoneOffsetHours: city.timezoneOffsetHours,
        methodId: city.method,
        asrSchool: 'shafi',
      });

      expect(times.fajr).toBeLessThan(times.sunrise);
      expect(times.sunrise).toBeLessThan(times.dhuhr);
      expect(times.dhuhr).toBeLessThan(times.asr);
      expect(times.asr).toBeLessThan(times.maghrib);
      expect(times.maghrib).toBeLessThan(times.isha);
      expect(formatHourTo12h(times.dhuhr)).toMatch(/AM|PM/);
    }
  });

  it('computes Hanafi Asr later than Shafi Asr', () => {
    const shafi = calculatePrayerTimes({
      dateKey: '2026-06-15',
      latitude: 40.7128,
      longitude: -74.006,
      timezoneOffsetHours: -4,
      methodId: 'ISNA',
      asrSchool: 'shafi',
    });
    const hanafi = calculatePrayerTimes({
      dateKey: '2026-06-15',
      latitude: 40.7128,
      longitude: -74.006,
      timezoneOffsetHours: -4,
      methodId: 'ISNA',
      asrSchool: 'hanafi',
    });

    expect(hanafi.asr).toBeGreaterThan(shafi.asr);
  });
});

describe('Streak and Log Summaries', () => {
  it('computes current streak, best streak, and 7-day totals accurately', () => {
    const today = '2026-11-30';
    const logs: Record<string, DayLog> = {};

    // Past 4-day streak 10 days ago
    for (let i = 13; i >= 10; i -= 1) {
      const k = shiftDateKey(today, -i);
      logs[k] = makeFullDay(k);
    }

    // Current 3-day streak ending today
    for (let i = 2; i >= 0; i -= 1) {
      const k = shiftDateKey(today, -i);
      logs[k] = makeFullDay(k);
    }

    // 1 partial day 4 days ago (2 prayers)
    const partialKey = shiftDateKey(today, -4);
    const partial = createEmptyDayLog(partialKey);
    partial.prayers.fajr = { status: 'done' };
    partial.prayers.dhuhr = { status: 'done' };
    logs[partialKey] = partial;

    const summary = calculateStreakSummary(logs, today);
    expect(summary.currentStreak).toBe(3);
    expect(summary.bestStreak).toBe(4);
    expect(summary.last7Completed).toBe(17);
    expect(summary.last30PerfectDays).toBe(7);
  });
});

describe('Daily Duas Dataset Integrity', () => {
  it('contains unique IDs and valid authentic fields for all duas', () => {
    const ids = new Set<string>();
    for (const dua of DAILY_DUAS) {
      expect(dua.id.length).toBeGreaterThan(0);
      expect(ids.has(dua.id)).toBe(false);
      ids.add(dua.id);

      expect(DUA_CATEGORIES).toContain(dua.category);
      expect(dua.title.trim().length).toBeGreaterThan(2);
      expect(dua.arabic.trim().length).toBeGreaterThan(3);
      expect(dua.transliteration.trim().length).toBeGreaterThan(3);
      expect(dua.translation.trim().length).toBeGreaterThan(5);
      expect(dua.source.trim().length).toBeGreaterThan(3);
    }
  });
});

describe('Store Validation', () => {
  it('validates legitimate exports and rejects invalid objects', () => {
    const store = createInitialStore();
    expect(isValidImportedStore(store)).toBe(true);
    expect(isValidImportedStore(null)).toBe(false);
    expect(isValidImportedStore({ activeProfileId: 'x', profiles: {} })).toBe(false);
  });
});

describe('Prayer Tariqa Guides & Daily Tasbih Records', () => {
  it('provides complete Tariqa guides for all Fard and Sunnah prayers', () => {
    for (const p of FARD_PRAYERS) {
      expect(p.tariqa.niyyah.length).toBeGreaterThan(10);
      expect(p.tariqa.rakaatStructure.length).toBeGreaterThan(10);
      expect(p.tariqa.steps.length).toBeGreaterThanOrEqual(3);
    }
    for (const s of SUNNAH_PRAYERS) {
      expect(s.tariqa.niyyah.length).toBeGreaterThan(10);
      expect(s.tariqa.rakaatStructure.length).toBeGreaterThan(10);
      expect(s.tariqa.steps.length).toBeGreaterThanOrEqual(2);
    }
  });

  it('tracks and totals Tasbih counts across multiple saved dates', () => {
    const profile = createDefaultProfile('test', 'Test');
    const day1 = createEmptyDayLog('2026-11-29');
    day1.tasbihCounts = { subhanallah: 33, alhamdulillah: 33 };
    const day2 = createEmptyDayLog('2026-11-30');
    day2.tasbihCounts = { subhanallah: 33, allahuakbar: 34 };

    profile.logs['2026-11-29'] = day1;
    profile.logs['2026-11-30'] = day2;

    expect(countDayTasbih(day1)).toBe(66);
    expect(countDayTasbih(day2)).toBe(67);

    const totals = getAllTimeTasbihTotals(profile);
    expect(totals.subhanallah).toBe(66);
    expect(totals.alhamdulillah).toBe(33);
    expect(totals.allahuakbar).toBe(34);
  });
});
