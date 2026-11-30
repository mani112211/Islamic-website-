import {
  BookOpen,
  CalendarDays,
  CheckSquare,
  Clock,
  Moon,
  RotateCw,
  Settings,
  Sun,
} from 'lucide-react';
import { FARD_PRAYERS } from '../data/prayers';
import { PrayerScheduleState, formatMinutesCountdown } from '../utils/prayerTimes';

export type AppTab = 'prayers' | 'duas' | 'tasbih' | 'history' | 'settings';

interface HeaderNavProps {
  activeTab: AppTab;
  onSelectTab: (tab: AppTab) => void;
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
  scheduleState: PrayerScheduleState;
  profileName: string;
}

const NAV_ITEMS: { id: AppTab; label: string; icon: typeof CheckSquare }[] = [
  { id: 'prayers', label: 'Prayers', icon: CheckSquare },
  { id: 'duas', label: 'Daily Duas', icon: BookOpen },
  { id: 'tasbih', label: 'Tasbih', icon: RotateCw },
  { id: 'history', label: 'History', icon: CalendarDays },
  { id: 'settings', label: 'Settings', icon: Settings },
];

export function HeaderNav({
  activeTab,
  onSelectTab,
  theme,
  onToggleTheme,
  scheduleState,
  profileName,
}: HeaderNavProps) {
  const nextPrayerDef = FARD_PRAYERS.find((p) => p.id === scheduleState.nextPrayer);

  return (
    <>
      <header className="top-header">
        <div className="header-inner">
          <div className="brand-group">
            <div className="brand-mark" aria-hidden="true">
              <Moon size={20} strokeWidth={2.2} />
            </div>
            <div>
              <div className="brand-title-row">
                <h1 className="brand-title">Sakinah</h1>
                <span className="brand-arabic arabic-text">سكينة</span>
              </div>
              <div className="brand-subtitle">{profileName}</div>
            </div>
          </div>

          <nav className="nav-pills" aria-label="Main navigation">
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.id}
                  type="button"
                  className={`nav-pill ${activeTab === item.id ? 'active' : ''}`}
                  onClick={() => onSelectTab(item.id)}
                >
                  <Icon size={16} />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>

          <div className="header-actions">
            {nextPrayerDef && (
              <div className="next-prayer-chip" title="Estimated next prayer window">
                <Clock size={14} />
                <span>
                  Next: {nextPrayerDef.name} in {formatMinutesCountdown(scheduleState.minutesUntilNext)}
                </span>
              </div>
            )}

            <button
              type="button"
              className="icon-btn"
              onClick={onToggleTheme}
              aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
              title={`Switch to ${theme === 'light' ? 'Night' : 'Daylight'} theme`}
            >
              {theme === 'light' ? <Moon size={18} /> : <Sun size={18} />}
            </button>
          </div>
        </div>
      </header>

      <nav className="mobile-bottom-nav" aria-label="Mobile navigation">
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          return (
            <button
              key={item.id}
              type="button"
              className={`mobile-nav-btn ${activeTab === item.id ? 'active' : ''}`}
              onClick={() => onSelectTab(item.id)}
            >
              <Icon size={19} />
              <span>{item.label}</span>
            </button>
          );
        })}
      </nav>
    </>
  );
}
