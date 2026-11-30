import {
  ArrowRight,
  Award,
  BookOpen,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  Clock,
  Flame,
  MapPin,
  RotateCw,
  ShieldCheck,
  Sparkles,
  Sunrise,
  X,
} from 'lucide-react';
import { useState } from 'react';
import { DAILY_DUAS } from '../data/duas';
import { DAILY_HABITS, FARD_PRAYERS, SUNNAH_PRAYERS } from '../data/prayers';
import {
  DayLog,
  PrayerId,
  PrayerMode,
  PrayerTariqaGuide,
  ProfileData,
  SunnahId,
} from '../types/islam';
import {
  countCompletedFard,
  countDayTasbih,
  formatHijriDate,
  formatReadableDate,
  shiftDateKey,
  toLocalDateKey,
} from '../utils/dates';
import { DailyPrayerTimes, PrayerScheduleState, formatHourTo12h } from '../utils/prayerTimes';

interface PrayerTrackerViewProps {
  profile: ProfileData;
  selectedDate: string;
  onChangeDate: (dateKey: string) => void;
  dayLog: DayLog;
  prayerTimes: DailyPrayerTimes;
  scheduleState: PrayerScheduleState;
  currentStreak: number;
  onTogglePrayerDone: (prayerId: PrayerId) => void;
  onSetPrayerMode: (prayerId: PrayerId, mode: PrayerMode) => void;
  onMarkPrayerMissed: (prayerId: PrayerId) => void;
  onResetPrayerPending: (prayerId: PrayerId) => void;
  onToggleSunnah: (sunnahId: SunnahId) => void;
  onToggleHabit: (habitId: string) => void;
  onOpenDuas: () => void;
  onOpenTasbih: () => void;
}

const MODE_OPTIONS: { id: PrayerMode; label: string }[] = [
  { id: 'on_time', label: 'On Time' },
  { id: 'jamaah', label: "In Jama'ah" },
  { id: 'qada', label: 'Made Up (Qada)' },
];

function TariqaBox({ title, guide }: { title: string; guide: PrayerTariqaGuide }) {
  return (
    <div className="tariqa-panel" aria-label={`How to pray ${title}`}>
      <div className="tariqa-header">
        <strong>How to Pray {title} (Parhne ka Tariqa)</strong>
      </div>
      <div className="tariqa-meta">
        <div>
          <span className="tariqa-label">Niyyah (Intention):</span> {guide.niyyah}
        </div>
        <div>
          <span className="tariqa-label">Structure:</span> {guide.rakaatStructure}
        </div>
      </div>
      <ol className="tariqa-steps">
        {guide.steps.map((step, idx) => (
          <li key={idx}>{step}</li>
        ))}
      </ol>
      {guide.recommendedSurahs && (
        <div className="tariqa-note">
          <strong>Recommended Surahs:</strong> {guide.recommendedSurahs}
        </div>
      )}
      {guide.virtueNote && <div className="tariqa-virtue">{guide.virtueNote}</div>}
    </div>
  );
}

export function PrayerTrackerView({
  profile,
  selectedDate,
  onChangeDate,
  dayLog,
  prayerTimes,
  scheduleState,
  currentStreak,
  onTogglePrayerDone,
  onSetPrayerMode,
  onMarkPrayerMissed,
  onResetPrayerPending,
  onToggleSunnah,
  onToggleHabit,
  onOpenDuas,
  onOpenTasbih,
}: PrayerTrackerViewProps) {
  const [expandedTariqa, setExpandedTariqa] = useState<Record<string, boolean>>({});
  const todayKey = toLocalDateKey();
  const isToday = selectedDate === todayKey;
  const completedCount = countCompletedFard(dayLog);
  const dayTasbihTotal = countDayTasbih(dayLog);
  const progressRatio = completedCount / 5;
  const ringRadius = 44;
  const ringCircumference = 2 * Math.PI * ringRadius;
  const strokeDashoffset = ringCircumference * (1 - progressRatio);
  const hijriLabel = formatHijriDate(selectedDate);

  const toggleTariqa = (key: string) => {
    setExpandedTariqa((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  // Pick contextual spotlight duas relevant to time of day
  const spotlightDuaIds =
    scheduleState.currentPrayer === 'fajr'
      ? ['wake-up', 'morning-knowledge-rizq', 'sayyid-istighfar']
      : scheduleState.currentPrayer === 'isha'
      ? ['before-sleep', 'after-salah-salam', 'rabbana-hasanah']
      : ['after-salah-salam', 'leaving-home', 'before-eating'];

  const spotlightDuas = DAILY_DUAS.filter((d) => spotlightDuaIds.includes(d.id));

  return (
    <div>
      {/* Hero Summary */}
      <section className="hero-card" aria-label="Daily prayer summary">
        <svg className="hero-pattern" viewBox="0 0 200 200" fill="currentColor" aria-hidden="true">
          <path d="M100 10 L122 72 L188 72 L135 112 L155 178 L100 138 L45 178 L65 112 L12 72 L78 72 Z" />
          <circle cx="100" cy="100" r="88" fill="none" stroke="currentColor" strokeWidth="6" />
        </svg>

        <div>
          <div className="date-bar">
            <button
              type="button"
              className="date-nav-btn"
              onClick={() => onChangeDate(shiftDateKey(selectedDate, -1))}
              aria-label="Previous day"
              title="Previous day"
            >
              <ChevronLeft size={18} />
            </button>

            <input
              type="date"
              className="date-input-pill"
              value={selectedDate}
              onChange={(e) => {
                if (e.target.value) onChangeDate(e.target.value);
              }}
              aria-label="Choose date"
            />

            <button
              type="button"
              className="date-nav-btn"
              onClick={() => onChangeDate(shiftDateKey(selectedDate, 1))}
              aria-label="Next day"
              title="Next day"
            >
              <ChevronRight size={18} />
            </button>

            {!isToday && (
              <button type="button" className="today-pill" onClick={() => onChangeDate(todayKey)}>
                Jump to Today
              </button>
            )}
          </div>

          <h2 className="hero-heading">
            {isToday ? 'Today — ' : ''}
            {formatReadableDate(selectedDate)}
          </h2>
          {hijriLabel && <p className="hero-hijri">{hijriLabel}</p>}

          <div className="hero-meta-row">
            <span className="meta-badge">
              <MapPin size={14} />
              {profile.settings.location.name}
            </span>
            <span className="meta-badge">
              <Sunrise size={14} />
              Sunrise {formatHourTo12h(prayerTimes.sunrise)}
            </span>
            <span className="meta-badge gold">
              <Flame size={14} />
              {currentStreak} day{currentStreak === 1 ? '' : 's'} 5/5 streak
            </span>
            <button
              type="button"
              className="meta-badge"
              onClick={onOpenTasbih}
              title="Open Tasbih saved for this day"
            >
              <RotateCw size={13} />
              Tasbih: {dayTasbihTotal} saved
            </button>
            <span className="meta-badge emerald" title="All prayers, sunnah, duas and tasbih auto-save per date">
              <ShieldCheck size={14} />
              Record Auto-Saved
            </span>
            {completedCount === 5 && (
              <span className="meta-badge emerald">
                <Award size={14} />
                Alhamdulillah! All 5 completed
              </span>
            )}
          </div>
        </div>

        <div className="progress-ring-box">
          <div className="progress-ring-wrap">
            <svg width="108" height="108" viewBox="0 0 108 108" aria-hidden="true">
              <circle
                cx="54"
                cy="54"
                r={ringRadius}
                fill="none"
                stroke="var(--border)"
                strokeWidth="9"
              />
              <circle
                cx="54"
                cy="54"
                r={ringRadius}
                fill="none"
                stroke="var(--emerald)"
                strokeWidth="9"
                strokeLinecap="round"
                strokeDasharray={ringCircumference}
                strokeDashoffset={strokeDashoffset}
                transform="rotate(-90 54 54)"
                style={{ transition: 'stroke-dashoffset 0.3s ease' }}
              />
            </svg>
            <div className="progress-ring-text">
              <span className="progress-ring-count">{completedCount}/5</span>
              <span className="progress-ring-label">Fard Done</span>
            </div>
          </div>
        </div>
      </section>

      <div className="dashboard-grid">
        {/* Left Column: 5 Daily Fard Prayers Checklist */}
        <section>
          <div className="section-header">
            <div>
              <h3 className="section-title">Daily Obligatory Prayers (Fard)</h3>
              <p className="section-subtitle">
                Check the box once you have prayed, or click &ldquo;How to Pray&rdquo; for step-by-step Tariqa.
              </p>
            </div>
          </div>

          <div className="prayer-list">
            {FARD_PRAYERS.map((prayer) => {
              const record = dayLog.prayers[prayer.id] || { status: 'pending' };
              const isDone = record.status === 'done';
              const isMissed = record.status === 'missed';
              const isCurrentWindow = isToday && scheduleState.currentPrayer === prayer.id;
              const isNextWindow = isToday && scheduleState.nextPrayer === prayer.id;
              const prayerHour = prayerTimes[prayer.id];
              const tariqaKey = `fard_${prayer.id}`;
              const isTariqaOpen = Boolean(expandedTariqa[tariqaKey]);

              return (
                <article
                  key={prayer.id}
                  className={`prayer-card ${isDone ? 'is-done' : ''} ${
                    isMissed ? 'is-missed' : ''
                  } ${isCurrentWindow && !isDone ? 'is-current' : ''}`}
                >
                  <div className="prayer-main-row">
                    <button
                      type="button"
                      className={`prayer-checkbox ${isDone ? 'checked' : ''} ${
                        isMissed ? 'missed' : ''
                      }`}
                      onClick={() => onTogglePrayerDone(prayer.id)}
                      aria-pressed={isDone}
                      aria-label={
                        isDone
                          ? `${prayer.name} completed — click to uncheck`
                          : `Check ${prayer.name} prayer as done`
                      }
                      title={isDone ? 'Prayed (click to undo)' : 'Check box when prayer is done'}
                    >
                      {isDone ? <Check size={24} strokeWidth={3} /> : isMissed ? <X size={20} /> : null}
                    </button>

                    <div className="prayer-info">
                      <div className="prayer-title-line">
                        <div className="prayer-name-group">
                          <span className="prayer-name">{prayer.name}</span>
                          <span className="prayer-arabic arabic-text">{prayer.arabicName}</span>
                          {isCurrentWindow && !isDone && (
                            <span className="meta-badge gold" style={{ padding: '0.15rem 0.5rem' }}>
                              Current Window
                            </span>
                          )}
                          {isNextWindow && !isCurrentWindow && (
                            <span className="meta-badge" style={{ padding: '0.15rem 0.5rem' }}>
                              Up Next
                            </span>
                          )}
                        </div>

                        <span className="prayer-time-badge">
                          <Clock size={13} />
                          {formatHourTo12h(prayerHour)}
                        </span>
                      </div>

                      <div className="prayer-details">
                        <span>
                          <strong>{prayer.fardRakaat} Rakaat Fard</strong> · {prayer.sunnahSummary}
                        </span>
                        {isDone && record.completedAt && (
                          <span style={{ color: 'var(--emerald)', fontWeight: 600 }}>
                            ✓ Checked at {record.completedAt}
                          </span>
                        )}
                        {isMissed && (
                          <span style={{ color: 'var(--danger)', fontWeight: 600 }}>
                            Marked as missed (needs Qada)
                          </span>
                        )}
                      </div>
                    </div>
                  </div>

                  <div className="prayer-controls-row">
                    {isDone ? (
                      <div className="mode-pills" role="group" aria-label={`${prayer.name} prayer mode`}>
                        {MODE_OPTIONS.map((opt) => (
                          <button
                            key={opt.id}
                            type="button"
                            className={`mode-chip ${
                              (record.mode || 'on_time') === opt.id ? 'active' : ''
                            }`}
                            onClick={() => onSetPrayerMode(prayer.id, opt.id)}
                          >
                            {opt.label}
                          </button>
                        ))}
                      </div>
                    ) : (
                      <span style={{ fontSize: '0.78rem', color: 'var(--text-subtle)' }}>
                        {prayer.description}
                      </span>
                    )}

                    <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap' }}>
                      <button
                        type="button"
                        className={`status-action-btn ${isTariqaOpen ? 'active-tariqa' : ''}`}
                        onClick={() => toggleTariqa(tariqaKey)}
                        aria-expanded={isTariqaOpen}
                      >
                        <BookOpen size={12} style={{ marginRight: 4, verticalAlign: '-1px' }} />
                        How to Pray
                        {isTariqaOpen ? (
                          <ChevronUp size={12} style={{ marginLeft: 3, verticalAlign: '-1px' }} />
                        ) : (
                          <ChevronDown size={12} style={{ marginLeft: 3, verticalAlign: '-1px' }} />
                        )}
                      </button>
                      {!isDone && !isMissed && (
                        <button
                          type="button"
                          className="status-action-btn danger"
                          onClick={() => onMarkPrayerMissed(prayer.id)}
                        >
                          Mark Missed
                        </button>
                      )}
                      {(isDone || isMissed) && (
                        <button
                          type="button"
                          className="status-action-btn"
                          onClick={() => onResetPrayerPending(prayer.id)}
                        >
                          Reset
                        </button>
                      )}
                    </div>
                  </div>

                  {isTariqaOpen && <TariqaBox title={`${prayer.name} Fard`} guide={prayer.tariqa} />}
                </article>
              );
            })}
          </div>
        </section>

        {/* Right Column: Voluntary & Sunnah Prayers (with Tariqa!), Daily Habits & Dua Spotlight */}
        <aside style={{ display: 'flex', flexDirection: 'column', gap: '1.15rem' }}>
          {/* Optional Sunnah Prayers — right near top/visible with Tariqa guide */}
          {profile.settings.showSunnahSection && (
            <div className="card card-padded">
              <div className="section-header" style={{ marginBottom: '0.75rem' }}>
                <div>
                  <h3 className="section-title">Voluntary & Sunnah Prayers</h3>
                  <p className="section-subtitle">
                    Check off extra prayers & click <strong>Tariqa</strong> to see how to pray each one
                  </p>
                </div>
              </div>

              <div className="compact-check-list">
                {SUNNAH_PRAYERS.map((sunnah) => {
                  const checked = Boolean(dayLog.sunnah[sunnah.id]);
                  const tariqaKey = `sunnah_${sunnah.id}`;
                  const isTariqaOpen = Boolean(expandedTariqa[tariqaKey]);

                  return (
                    <div
                      key={sunnah.id}
                      className={`sunnah-row-card ${checked ? 'checked' : ''}`}
                    >
                      <div className="sunnah-row-top">
                        <button
                          type="button"
                          className="sunnah-check-btn"
                          onClick={() => onToggleSunnah(sunnah.id)}
                          aria-pressed={checked}
                        >
                          <span className="mini-box">
                            <Check size={14} strokeWidth={3} />
                          </span>
                          <span className="compact-item-text">
                            <span className="compact-item-title">
                              <span>{sunnah.name}</span>
                              <span className="arabic-text" style={{ color: 'var(--emerald)' }}>
                                {sunnah.arabicName}
                              </span>
                            </span>
                            <span className="compact-item-sub">
                              {sunnah.rakaatLabel} · {sunnah.timing}
                            </span>
                          </span>
                        </button>

                        <button
                          type="button"
                          className={`tariqa-toggle-btn ${isTariqaOpen ? 'open' : ''}`}
                          onClick={() => toggleTariqa(tariqaKey)}
                          aria-expanded={isTariqaOpen}
                          title={`See how to pray ${sunnah.name}`}
                        >
                          <BookOpen size={13} />
                          <span>Tariqa</span>
                          {isTariqaOpen ? <ChevronUp size={13} /> : <ChevronDown size={13} />}
                        </button>
                      </div>

                      {isTariqaOpen && <TariqaBox title={sunnah.name} guide={sunnah.tariqa} />}
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* Daily Islamic Habits */}
          <div className="card card-padded">
            <div className="section-header" style={{ marginBottom: '0.75rem' }}>
              <div>
                <h3 className="section-title">
                  <BookOpen size={17} style={{ color: 'var(--emerald)' }} />
                  Daily Sunnah & Adhkar Habits
                </h3>
                <p className="section-subtitle">Check off your daily remembrance & good deeds</p>
              </div>
            </div>

            <div className="compact-check-list">
              {DAILY_HABITS.map((habit) => {
                const checked = Boolean(dayLog.dailyHabits[habit.id]);
                return (
                  <button
                    key={habit.id}
                    type="button"
                    className={`compact-check-item ${checked ? 'checked' : ''}`}
                    onClick={() => onToggleHabit(habit.id)}
                    aria-pressed={checked}
                  >
                    <span className="mini-box">
                      <Check size={14} strokeWidth={3} />
                    </span>
                    <span className="compact-item-text">
                      <span className="compact-item-title">
                        <span>{habit.label}</span>
                        <span className="arabic-text" style={{ color: 'var(--emerald)' }}>
                          {habit.arabicLabel}
                        </span>
                      </span>
                      <span className="compact-item-sub">{habit.subtitle}</span>
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Daily Dua Spotlight */}
          <div className="card card-padded">
            <div className="section-header" style={{ marginBottom: '0.75rem' }}>
              <div>
                <h3 className="section-title">
                  <Sparkles size={17} style={{ color: 'var(--gold)' }} />
                  Duas for Right Now
                </h3>
                <p className="section-subtitle">Authentic supplications for your daily routine</p>
              </div>
              <button type="button" className="btn-pill" onClick={onOpenDuas}>
                All Duas <ArrowRight size={14} />
              </button>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              {spotlightDuas.map((dua) => (
                <div
                  key={dua.id}
                  style={{
                    padding: '0.85rem',
                    borderRadius: '12px',
                    background: 'var(--bg-soft)',
                    border: '1px solid var(--border)',
                  }}
                >
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      gap: '0.5rem',
                      marginBottom: '0.45rem',
                    }}
                  >
                    <strong style={{ fontSize: '0.88rem' }}>{dua.title}</strong>
                    <span className="dua-source">{dua.category}</span>
                  </div>
                  <div
                    className="arabic-text"
                    style={{ fontSize: '1.22rem', lineHeight: 1.95, marginBottom: '0.35rem' }}
                  >
                    {dua.arabic}
                  </div>
                  {profile.settings.showTransliteration && (
                    <p className="dua-translit" style={{ fontSize: '0.8rem', marginBottom: '0.2rem' }}>
                      {dua.transliteration}
                    </p>
                  )}
                  <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-muted)' }}>
                    {dua.translation}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
