import { useEffect, useMemo, useState } from 'react';
import { DuaLibraryView } from './components/DuaLibraryView';
import { AppTab, HeaderNav } from './components/HeaderNav';
import { HistoryView } from './components/HistoryView';
import { PrayerTrackerView } from './components/PrayerTrackerView';
import { SettingsView } from './components/SettingsView';
import { TasbihView } from './components/TasbihView';
import {
  AppStore,
  DayLog,
  PrayerId,
  PrayerMode,
  SunnahId,
  TasbihPreset,
  UserSettings,
} from './types/islam';
import { calculateStreakSummary, toLocalDateKey } from './utils/dates';
import { calculatePrayerTimes, getPrayerScheduleState } from './utils/prayerTimes';
import {
  createDefaultProfile,
  ensureDayLog,
  isValidImportedStore,
  loadStore,
  saveStore,
} from './utils/storage';

export default function App() {
  const [store, setStore] = useState<AppStore>(() => loadStore());
  const [activeTab, setActiveTab] = useState<AppTab>('prayers');
  const [selectedDate, setSelectedDate] = useState<string>(() => toLocalDateKey());
  const [nowTick, setNowTick] = useState<Date>(() => new Date());

  const activeProfile =
    store.profiles[store.activeProfileId] || Object.values(store.profiles)[0];

  // Persist changes to localStorage
  useEffect(() => {
    saveStore(store);
  }, [store]);

  // Apply light/dark theme attribute to root
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', activeProfile.settings.theme);
  }, [activeProfile.settings.theme]);

  // Update clock every 30 seconds for live next-prayer countdown
  useEffect(() => {
    const timer = window.setInterval(() => setNowTick(new Date()), 30000);
    return () => window.clearInterval(timer);
  }, []);

  const updateActiveProfile = (updater: (profile: typeof activeProfile) => typeof activeProfile) => {
    setStore((prev) => {
      const current = prev.profiles[prev.activeProfileId];
      if (!current) return prev;
      return {
        ...prev,
        profiles: {
          ...prev.profiles,
          [prev.activeProfileId]: updater(current),
        },
      };
    });
  };

  const updateDayLog = (dateKey: string, updater: (log: DayLog) => DayLog) => {
    updateActiveProfile((profile) => {
      const baseLog = ensureDayLog(profile, dateKey);
      return {
        ...profile,
        logs: {
          ...profile.logs,
          [dateKey]: updater(baseLog),
        },
      };
    });
  };

  const dayLog = useMemo(
    () => ensureDayLog(activeProfile, selectedDate),
    [activeProfile, selectedDate]
  );

  const timezoneOffset = activeProfile.settings.location.useDeviceTimezone
    ? -nowTick.getTimezoneOffset() / 60
    : activeProfile.settings.location.timezoneOffsetHours;

  const selectedDayTimes = useMemo(
    () =>
      calculatePrayerTimes({
        dateKey: selectedDate,
        latitude: activeProfile.settings.location.latitude,
        longitude: activeProfile.settings.location.longitude,
        timezoneOffsetHours: timezoneOffset,
        methodId: activeProfile.settings.calculationMethod,
        asrSchool: activeProfile.settings.asrSchool,
      }),
    [selectedDate, activeProfile.settings, timezoneOffset]
  );

  const todayTimes = useMemo(
    () =>
      calculatePrayerTimes({
        dateKey: toLocalDateKey(nowTick),
        latitude: activeProfile.settings.location.latitude,
        longitude: activeProfile.settings.location.longitude,
        timezoneOffsetHours: timezoneOffset,
        methodId: activeProfile.settings.calculationMethod,
        asrSchool: activeProfile.settings.asrSchool,
      }),
    [nowTick, activeProfile.settings, timezoneOffset]
  );

  const scheduleState = useMemo(
    () => getPrayerScheduleState(todayTimes, nowTick),
    [todayTimes, nowTick]
  );

  const streakSummary = useMemo(
    () => calculateStreakSummary(activeProfile.logs, toLocalDateKey(nowTick)),
    [activeProfile.logs, nowTick]
  );

  const handleTogglePrayerDone = (prayerId: PrayerId) => {
    const timeLabel = new Intl.DateTimeFormat('en-US', {
      hour: 'numeric',
      minute: '2-digit',
    }).format(new Date());

    updateDayLog(selectedDate, (log) => {
      const curr = log.prayers[prayerId];
      if (curr?.status === 'done') {
        return {
          ...log,
          prayers: {
            ...log.prayers,
            [prayerId]: { status: 'pending' },
          },
        };
      }
      return {
        ...log,
        prayers: {
          ...log.prayers,
          [prayerId]: {
            status: 'done',
            mode: curr?.status === 'missed' ? 'qada' : curr?.mode || 'on_time',
            completedAt: timeLabel,
          },
        },
      };
    });
  };

  const handleSetPrayerMode = (prayerId: PrayerId, mode: PrayerMode) => {
    updateDayLog(selectedDate, (log) => {
      const curr = log.prayers[prayerId];
      return {
        ...log,
        prayers: {
          ...log.prayers,
          [prayerId]: {
            ...curr,
            status: 'done',
            mode,
          },
        },
      };
    });
  };

  const handleMarkPrayerMissed = (prayerId: PrayerId) => {
    updateDayLog(selectedDate, (log) => ({
      ...log,
      prayers: {
        ...log.prayers,
        [prayerId]: { status: 'missed' },
      },
    }));
  };

  const handleResetPrayerPending = (prayerId: PrayerId) => {
    updateDayLog(selectedDate, (log) => ({
      ...log,
      prayers: {
        ...log.prayers,
        [prayerId]: { status: 'pending' },
      },
    }));
  };

  const handleToggleSunnah = (sunnahId: SunnahId) => {
    updateDayLog(selectedDate, (log) => ({
      ...log,
      sunnah: {
        ...log.sunnah,
        [sunnahId]: !log.sunnah[sunnahId],
      },
    }));
  };

  const handleToggleHabit = (habitId: string) => {
    updateDayLog(selectedDate, (log) => ({
      ...log,
      dailyHabits: {
        ...log.dailyHabits,
        [habitId]: !log.dailyHabits[habitId],
      },
    }));
  };

  const handleToggleFavoriteDua = (duaId: string) => {
    updateActiveProfile((profile) => {
      const exists = profile.favoriteDuaIds.includes(duaId);
      return {
        ...profile,
        favoriteDuaIds: exists
          ? profile.favoriteDuaIds.filter((id) => id !== duaId)
          : [...profile.favoriteDuaIds, duaId],
      };
    });
  };

  const handleIncrementDuaCount = (duaId: string, target: number = 1) => {
    updateDayLog(selectedDate, (log) => {
      const prev = log.duaCounts[duaId] || 0;
      const next = prev >= target ? target : prev + 1;
      return {
        ...log,
        duaCounts: {
          ...log.duaCounts,
          [duaId]: next,
        },
      };
    });
  };

  const handleResetDuaCount = (duaId: string) => {
    updateDayLog(selectedDate, (log) => ({
      ...log,
      duaCounts: {
        ...log.duaCounts,
        [duaId]: 0,
      },
    }));
  };

  const handleUpdateSettings = (patch: Partial<UserSettings>) => {
    updateActiveProfile((profile) => ({
      ...profile,
      settings: {
        ...profile.settings,
        ...patch,
        location: patch.location ? patch.location : profile.settings.location,
      },
    }));
  };

  const handleExportBackup = () => {
    const blob = new Blob([JSON.stringify(store, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `sakinah-backup-${toLocalDateKey()}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleImportBackup = async (file: File): Promise<boolean> => {
    try {
      const text = await file.text();
      const parsed: unknown = JSON.parse(text);
      if (isValidImportedStore(parsed)) {
        setStore(parsed);
        return true;
      }
      return false;
    } catch {
      return false;
    }
  };

  return (
    <div className="app-shell">
      <HeaderNav
        activeTab={activeTab}
        onSelectTab={setActiveTab}
        theme={activeProfile.settings.theme}
        onToggleTheme={() =>
          handleUpdateSettings({
            theme: activeProfile.settings.theme === 'light' ? 'dark' : 'light',
          })
        }
        scheduleState={scheduleState}
        profileName={activeProfile.name}
      />

      <main className="main-content">
        {activeTab === 'prayers' && (
          <PrayerTrackerView
            profile={activeProfile}
            selectedDate={selectedDate}
            onChangeDate={setSelectedDate}
            dayLog={dayLog}
            prayerTimes={selectedDayTimes}
            scheduleState={scheduleState}
            currentStreak={streakSummary.currentStreak}
            onTogglePrayerDone={handleTogglePrayerDone}
            onSetPrayerMode={handleSetPrayerMode}
            onMarkPrayerMissed={handleMarkPrayerMissed}
            onResetPrayerPending={handleResetPrayerPending}
            onToggleSunnah={handleToggleSunnah}
            onToggleHabit={handleToggleHabit}
            onOpenDuas={() => setActiveTab('duas')}
            onOpenTasbih={() => setActiveTab('tasbih')}
          />
        )}

        {activeTab === 'duas' && (
          <DuaLibraryView
            dayLog={dayLog}
            favoriteIds={activeProfile.favoriteDuaIds}
            showTransliteration={activeProfile.settings.showTransliteration}
            onToggleTransliteration={() =>
              handleUpdateSettings({
                showTransliteration: !activeProfile.settings.showTransliteration,
              })
            }
            onToggleFavorite={handleToggleFavoriteDua}
            onIncrementDuaCount={handleIncrementDuaCount}
            onResetDuaCount={handleResetDuaCount}
          />
        )}

        {activeTab === 'tasbih' && (
          <TasbihView
            profile={activeProfile}
            selectedDate={selectedDate}
            onChangeDate={setSelectedDate}
            dayLog={dayLog}
            onSelectTasbih={(id) =>
              updateActiveProfile((p) => ({ ...p, activeTasbihId: id }))
            }
            onIncrement={(id) =>
              updateDayLog(selectedDate, (log) => ({
                ...log,
                tasbihCounts: {
                  ...log.tasbihCounts,
                  [id]: (log.tasbihCounts[id] || 0) + 1,
                },
              }))
            }
            onDecrement={(id) =>
              updateDayLog(selectedDate, (log) => ({
                ...log,
                tasbihCounts: {
                  ...log.tasbihCounts,
                  [id]: Math.max(0, (log.tasbihCounts[id] || 0) - 1),
                },
              }))
            }
            onResetDayCount={(id) =>
              updateDayLog(selectedDate, (log) => ({
                ...log,
                tasbihCounts: {
                  ...log.tasbihCounts,
                  [id]: 0,
                },
              }))
            }
            onAddCustomTasbih={(preset: Omit<TasbihPreset, 'id' | 'isCustom'>) => {
              const id = `custom_${Date.now()}`;
              updateActiveProfile((p) => ({
                ...p,
                activeTasbihId: id,
                customTasbihPresets: [
                  ...(p.customTasbihPresets || []),
                  { ...preset, id, isCustom: true },
                ],
              }));
            }}
            onDeleteCustomTasbih={(id) => {
              updateActiveProfile((p) => ({
                ...p,
                activeTasbihId: p.activeTasbihId === id ? 'subhanallah' : p.activeTasbihId,
                customTasbihPresets: (p.customTasbihPresets || []).filter((t) => t.id !== id),
              }));
            }}
          />
        )}

        {activeTab === 'history' && (
          <HistoryView
            profile={activeProfile}
            selectedDate={selectedDate}
            onJumpToDate={(dateKey) => {
              setSelectedDate(dateKey);
              setActiveTab('prayers');
            }}
            onMarkQadaCompletedFromLog={(dateKey, prayerId) => {
              updateDayLog(dateKey, (log) => ({
                ...log,
                prayers: {
                  ...log.prayers,
                  [prayerId]: {
                    status: 'done',
                    mode: 'qada',
                    completedAt: 'Made up',
                  },
                },
              }));
            }}
            onAdjustQadaBacklog={(prayerId, delta) => {
              updateActiveProfile((p) => ({
                ...p,
                qadaBacklog: {
                  ...p.qadaBacklog,
                  [prayerId]: Math.max(0, (p.qadaBacklog[prayerId] || 0) + delta),
                },
              }));
            }}
          />
        )}

        {activeTab === 'settings' && (
          <SettingsView
            profiles={store.profiles}
            activeProfile={activeProfile}
            prayerTimes={todayTimes}
            onUpdateSettings={handleUpdateSettings}
            onSelectProfile={(id) =>
              setStore((prev) => ({ ...prev, activeProfileId: id }))
            }
            onCreateProfile={(name) => {
              const id = `profile_${Date.now()}`;
              const created = createDefaultProfile(id, name);
              setStore((prev) => ({
                ...prev,
                activeProfileId: id,
                profiles: {
                  ...prev.profiles,
                  [id]: created,
                },
              }));
            }}
            onExportBackup={handleExportBackup}
            onImportBackup={handleImportBackup}
            onResetProfile={() =>
              updateActiveProfile((p) => ({
                ...createDefaultProfile(p.id, p.name),
                settings: p.settings,
              }))
            }
          />
        )}
      </main>
    </div>
  );
}
