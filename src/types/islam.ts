export type PrayerId = 'fajr' | 'dhuhr' | 'asr' | 'maghrib' | 'isha';

export type SunnahId =
  | 'fajr_sunnah'
  | 'duha'
  | 'dhuhr_sunnah'
  | 'maghrib_sunnah'
  | 'isha_sunnah'
  | 'witr'
  | 'tahajjud';

export type PrayerStatus = 'pending' | 'done' | 'missed';

export type PrayerMode = 'on_time' | 'jamaah' | 'qada';

export interface PrayerRecord {
  status: PrayerStatus;
  mode?: PrayerMode;
  completedAt?: string;
  note?: string;
}

export interface DayLog {
  date: string; // YYYY-MM-DD in local calendar
  prayers: Record<PrayerId, PrayerRecord>;
  sunnah: Record<SunnahId, boolean>;
  dailyHabits: Record<string, boolean>;
  duaCounts: Record<string, number>;
  tasbihCounts: Record<string, number>;
}

export interface PrayerTariqaGuide {
  niyyah: string;
  rakaatStructure: string;
  steps: string[];
  recommendedSurahs?: string;
  virtueNote?: string;
}

export interface PrayerDefinition {
  id: PrayerId;
  name: string;
  arabicName: string;
  windowLabel: string;
  fardRakaat: number;
  sunnahSummary: string;
  description: string;
  tariqa: PrayerTariqaGuide;
}

export interface SunnahDefinition {
  id: SunnahId;
  name: string;
  arabicName: string;
  rakaatLabel: string;
  timing: string;
  tariqa: PrayerTariqaGuide;
}

export interface TasbihPreset {
  id: string;
  arabic: string;
  transliteration: string;
  meaning: string;
  target: number;
  isCustom?: boolean;
}

export type DuaCategory =
  | 'Waking & Sleeping'
  | 'Purity & Wudu'
  | 'Home & Family'
  | 'Mosque & Salah'
  | 'Food & Clothing'
  | 'Morning & Evening'
  | 'Travel & Work'
  | 'Hardship & Gratitude';

export interface DuaItem {
  id: string;
  title: string;
  category: DuaCategory;
  occasion: string;
  arabic: string;
  transliteration: string;
  translation: string;
  source: string;
  recommendedCount?: number;
  tags: string[];
}

export type CalculationMethodId = 'ISNA' | 'MWL' | 'UMM_AL_QURA' | 'EGYPT' | 'KARACHI';
export type AsrSchool = 'shafi' | 'hanafi';

export interface CityPreset {
  name: string;
  country: string;
  latitude: number;
  longitude: number;
  timezoneOffsetHours: number;
  method: CalculationMethodId;
}

export interface UserSettings {
  theme: 'light' | 'dark';
  showTransliteration: boolean;
  showArabicDiacriticsNote: boolean;
  showSunnahSection: boolean;
  calculationMethod: CalculationMethodId;
  asrSchool: AsrSchool;
  location: {
    name: string;
    latitude: number;
    longitude: number;
    useDeviceTimezone: boolean;
    timezoneOffsetHours: number;
  };
}

export interface ProfileData {
  id: string;
  name: string;
  logs: Record<string, DayLog>;
  favoriteDuaIds: string[];
  qadaBacklog: Record<PrayerId, number>;
  tasbihCounts: Record<string, number>;
  customTasbihPresets: TasbihPreset[];
  activeTasbihId: string;
  settings: UserSettings;
}

export interface AppStore {
  version: number;
  activeProfileId: string;
  profiles: Record<string, ProfileData>;
}
