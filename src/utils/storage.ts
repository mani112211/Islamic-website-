import { PRAYER_ORDER } from '../data/prayers';
import { AppStore, DayLog, PrayerId, ProfileData, UserSettings } from '../types/islam';
import { createEmptyDayLog, toLocalDateKey } from './dates';

const STORAGE_KEY = 'sakinah_platform_store_v1';

export function getDeviceTimezoneOffsetHours(): number {
  // JS getTimezoneOffset returns minutes behind UTC (e.g., +240 for UTC-4)
  return -new Date().getTimezoneOffset() / 60;
}

export function createDefaultSettings(): UserSettings {
  return {
    theme: 'light',
    showTransliteration: true,
    showArabicDiacriticsNote: true,
    showSunnahSection: true,
    calculationMethod: 'ISNA',
    asrSchool: 'shafi',
    location: {
      name: 'New York, USA',
      latitude: 40.7128,
      longitude: -74.006,
      useDeviceTimezone: true,
      timezoneOffsetHours: getDeviceTimezoneOffsetHours(),
    },
  };
}

export function createDefaultProfile(id: string, name: string): ProfileData {
  const qadaBacklog = {} as Record<PrayerId, number>;
  for (const p of PRAYER_ORDER) {
    qadaBacklog[p] = 0;
  }

  return {
    id,
    name,
    logs: {},
    favoriteDuaIds: ['wake-up', 'leaving-home', 'sayyid-istighfar', 'rabbana-hasanah'],
    qadaBacklog,
    tasbihCounts: {
      subhanallah: 0,
      alhamdulillah: 0,
      allahuakbar: 0,
      astaghfirullah: 0,
      la_ilaha_illallah: 0,
      subhanallahi_wa_bihamdihi: 0,
    },
    customTasbihPresets: [],
    activeTasbihId: 'subhanallah',
    settings: createDefaultSettings(),
  };
}

export function createInitialStore(): AppStore {
  const defaultProfile = createDefaultProfile('personal', 'My Worship Log');
  return {
    version: 1,
    activeProfileId: 'personal',
    profiles: {
      personal: defaultProfile,
    },
  };
}

export function loadStore(): AppStore {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return createInitialStore();
    const parsed = JSON.parse(raw) as Partial<AppStore>;
    if (!parsed || typeof parsed !== 'object' || !parsed.profiles) {
      return createInitialStore();
    }
    const profileIds = Object.keys(parsed.profiles);
    if (profileIds.length === 0) {
      return createInitialStore();
    }
    const activeId =
      parsed.activeProfileId && parsed.profiles[parsed.activeProfileId]
        ? parsed.activeProfileId
        : profileIds[0];

    const normalizedProfiles: Record<string, ProfileData> = {};
    for (const pid of profileIds) {
      const p = parsed.profiles[pid];
      if (!p) continue;
      const base = createDefaultProfile(pid, p.name || 'My Log');
      const normalizedLogs: Record<string, DayLog> = {};
      if (p.logs) {
        for (const [dateKey, rawLog] of Object.entries(p.logs)) {
          const empty = createEmptyDayLog(dateKey);
          normalizedLogs[dateKey] = {
            ...empty,
            ...rawLog,
            prayers: { ...empty.prayers, ...(rawLog?.prayers || {}) },
            sunnah: { ...empty.sunnah, ...(rawLog?.sunnah || {}) },
            dailyHabits: { ...(rawLog?.dailyHabits || {}) },
            duaCounts: { ...(rawLog?.duaCounts || {}) },
            tasbihCounts: { ...(rawLog?.tasbihCounts || {}) },
          };
        }
      }

      // Migrate legacy profile-level tasbihCounts into today's DayLog if no daily tasbih logs exist yet
      const hasDailyTasbih = Object.values(normalizedLogs).some(
        (log) => Object.values(log.tasbihCounts || {}).some((v) => v > 0)
      );
      if (!hasDailyTasbih && p.tasbihCounts) {
        const hasLegacy = Object.values(p.tasbihCounts).some((v) => v > 0);
        if (hasLegacy) {
          const todayKey = toLocalDateKey();
          const todayLog = normalizedLogs[todayKey] || createEmptyDayLog(todayKey);
          normalizedLogs[todayKey] = {
            ...todayLog,
            tasbihCounts: { ...p.tasbihCounts },
          };
        }
      }

      normalizedProfiles[pid] = {
        ...base,
        ...p,
        logs: normalizedLogs,
        customTasbihPresets: Array.isArray(p.customTasbihPresets) ? p.customTasbihPresets : [],
        settings: {
          ...base.settings,
          ...(p.settings || {}),
          location: {
            ...base.settings.location,
            ...(p.settings?.location || {}),
          },
        },
        qadaBacklog: {
          ...base.qadaBacklog,
          ...(p.qadaBacklog || {}),
        },
        tasbihCounts: {
          ...base.tasbihCounts,
          ...(p.tasbihCounts || {}),
        },
      };
    }

    return {
      version: 1,
      activeProfileId: activeId,
      profiles: normalizedProfiles,
    };
  } catch {
    return createInitialStore();
  }
}

export function saveStore(store: AppStore): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(store));
  } catch {
    // Ignore quota errors gracefully
  }
}

export function ensureDayLog(profile: ProfileData, dateKey: string): DayLog {
  const existing = profile.logs[dateKey];
  if (existing) {
    const base = createEmptyDayLog(dateKey);
    return {
      date: dateKey,
      prayers: { ...base.prayers, ...existing.prayers },
      sunnah: { ...base.sunnah, ...existing.sunnah },
      dailyHabits: { ...base.dailyHabits, ...existing.dailyHabits },
      duaCounts: { ...base.duaCounts, ...existing.duaCounts },
      tasbihCounts: { ...base.tasbihCounts, ...(existing.tasbihCounts || {}) },
    };
  }
  return createEmptyDayLog(dateKey);
}

export function isValidImportedStore(data: unknown): data is AppStore {
  if (!data || typeof data !== 'object') return false;
  const candidate = data as Partial<AppStore>;
  if (typeof candidate.activeProfileId !== 'string') return false;
  if (!candidate.profiles || typeof candidate.profiles !== 'object') return false;
  return Object.keys(candidate.profiles).length > 0;
}
