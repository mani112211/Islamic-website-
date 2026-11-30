import { Award, Check, Flame, Minus, Plus, TrendingUp, X } from 'lucide-react';
import { DAILY_HABITS, FARD_PRAYERS, PRAYER_ORDER, SUNNAH_PRAYERS } from '../data/prayers';
import { PrayerId, ProfileData } from '../types/islam';
import {
  calculateStreakSummary,
  countCompletedFard,
  countDayDuas,
  countDayHabits,
  countDaySunnah,
  countDayTasbih,
  formatShortDate,
  shiftDateKey,
  toLocalDateKey,
} from '../utils/dates';

interface HistoryViewProps {
  profile: ProfileData;
  selectedDate: string;
  onJumpToDate: (dateKey: string) => void;
  onMarkQadaCompletedFromLog: (dateKey: string, prayerId: PrayerId) => void;
  onAdjustQadaBacklog: (prayerId: PrayerId, delta: number) => void;
}

export function HistoryView({
  profile,
  selectedDate,
  onJumpToDate,
  onMarkQadaCompletedFromLog,
  onAdjustQadaBacklog,
}: HistoryViewProps) {
  const todayKey = toLocalDateKey();
  const streaks = calculateStreakSummary(profile.logs, todayKey);
  const last7Pct = Math.round((streaks.last7Completed / streaks.last7Total) * 100);

  // Build 35 days ending today
  const heatmapDays: string[] = [];
  for (let i = 34; i >= 0; i -= 1) {
    heatmapDays.push(shiftDateKey(todayKey, -i));
  }

  // Last 7 days ending today
  const last7Days: string[] = [];
  for (let i = 6; i >= 0; i -= 1) {
    last7Days.push(shiftDateKey(todayKey, -i));
  }

  // Collect all prayers explicitly marked as 'missed' in logs
  const missedEntries: { dateKey: string; prayerId: PrayerId; prayerName: string }[] = [];
  const sortedDatesDesc = Object.keys(profile.logs).sort().reverse();
  for (const dateKey of sortedDatesDesc) {
    const log = profile.logs[dateKey];
    for (const p of FARD_PRAYERS) {
      if (log?.prayers?.[p.id]?.status === 'missed') {
        missedEntries.push({ dateKey, prayerId: p.id, prayerName: p.name });
      }
    }
  }

  // Collect all dates that have any saved activity (prayers, sunnah, habits, duas, or tasbih)
  const recordedDays = sortedDatesDesc
    .map((dateKey) => profile.logs[dateKey])
    .filter((log) => {
      if (!log) return false;
      const fardDone = countCompletedFard(log);
      const sunnahDone = countDaySunnah(log);
      const habitsDone = countDayHabits(log);
      const duasDone = countDayDuas(log);
      const tasbihTotal = countDayTasbih(log);
      const hasMissed = Object.values(log.prayers || {}).some((p) => p?.status === 'missed');
      return fardDone > 0 || sunnahDone > 0 || habitsDone > 0 || duasDone > 0 || tasbihTotal > 0 || hasMissed;
    });

  const totalBacklog = PRAYER_ORDER.reduce((sum, p) => sum + (profile.qadaBacklog[p] || 0), 0);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
      <div className="section-header" style={{ marginBottom: 0 }}>
        <div>
          <h2 className="section-title" style={{ fontSize: '1.35rem' }}>
            Complete Saved Worship Record & Qada
          </h2>
          <p className="section-subtitle">
            Every prayer, Sunnah, Dua, and Tasbih you complete is saved automatically by date.
          </p>
        </div>
      </div>

      {/* KPI Summary */}
      <div className="stats-grid">
        <div className="card stat-card">
          <div className="field-label" style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
            <Flame size={15} style={{ color: 'var(--gold)' }} />
            Current 5/5 Streak
          </div>
          <div className="stat-value">
            {streaks.currentStreak} <span style={{ fontSize: '0.9rem', fontWeight: 500 }}>days</span>
          </div>
        </div>

        <div className="card stat-card">
          <div className="field-label" style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
            <Award size={15} style={{ color: 'var(--emerald)' }} />
            Best 5/5 Streak
          </div>
          <div className="stat-value">
            {streaks.bestStreak} <span style={{ fontSize: '0.9rem', fontWeight: 500 }}>days</span>
          </div>
        </div>

        <div className="card stat-card">
          <div className="field-label" style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
            <TrendingUp size={15} style={{ color: 'var(--emerald)' }} />
            Last 7 Days Completion
          </div>
          <div className="stat-value">
            {last7Pct}%{' '}
            <span style={{ fontSize: '0.85rem', fontWeight: 500, color: 'var(--text-muted)' }}>
              ({streaks.last7Completed}/35)
            </span>
          </div>
        </div>

        <div className="card stat-card">
          <div className="field-label">30-Day Full 5/5 Days</div>
          <div className="stat-value">
            {streaks.last30PerfectDays}{' '}
            <span style={{ fontSize: '0.9rem', fontWeight: 500 }}>/ 30</span>
          </div>
        </div>
      </div>

      {/* 35-Day Heatmap */}
      <section className="card card-padded">
        <div className="section-header">
          <div>
            <h3 className="section-title">Last 35 Days Overview</h3>
            <p className="section-subtitle">Click any day to open and edit its prayer checklist.</p>
          </div>
        </div>

        <div className="heatmap-grid">
          {heatmapDays.map((dateKey) => {
            const count = countCompletedFard(profile.logs[dateKey]);
            const dayNum = Number(dateKey.split('-')[2]);
            const isSelected = dateKey === selectedDate;

            return (
              <button
                key={dateKey}
                type="button"
                className={`heatmap-cell lvl-${count} ${isSelected ? 'is-selected' : ''}`}
                onClick={() => onJumpToDate(dateKey)}
                title={`${formatShortDate(dateKey)}: ${count}/5 prayers`}
              >
                <span style={{ fontWeight: 700 }}>{dayNum}</span>
                <span style={{ fontSize: '0.7rem', opacity: 0.9 }}>{count}/5</span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Complete Saved Daily Records Table */}
      <section className="card card-padded" style={{ overflowX: 'auto' }}>
        <div className="section-header">
          <div>
            <h3 className="section-title">All Saved Daily Records ({recordedDays.length} days)</h3>
            <p className="section-subtitle">
              Full log of your Fard, Sunnah, Habits, Duas, and Tasbih saved per day.
            </p>
          </div>
        </div>

        {recordedDays.length === 0 ? (
          <p style={{ margin: 0, color: 'var(--text-muted)', fontSize: '0.88rem' }}>
            No records saved yet. Check off a prayer, Sunnah, Dua, or Tasbih to begin building your
            record.
          </p>
        ) : (
          <table className="matrix-table">
            <thead>
              <tr>
                <th>Date</th>
                <th>Fard</th>
                <th>Sunnah</th>
                <th>Habits</th>
                <th>Duas Read</th>
                <th>Tasbih</th>
              </tr>
            </thead>
            <tbody>
              {recordedDays.map((log) => (
                <tr key={log.date}>
                  <td>
                    <button
                      type="button"
                      onClick={() => onJumpToDate(log.date)}
                      style={{
                        background: 'none',
                        border: 'none',
                        padding: 0,
                        fontWeight: 600,
                        textDecoration: 'underline',
                        textDecorationColor: 'var(--border-strong)',
                      }}
                    >
                      {log.date === todayKey ? 'Today' : formatShortDate(log.date)}
                    </button>
                  </td>
                  <td>
                    <strong>{countCompletedFard(log)}</strong>/5
                  </td>
                  <td>
                    {countDaySunnah(log)}/{SUNNAH_PRAYERS.length}
                  </td>
                  <td>
                    {countDayHabits(log)}/{DAILY_HABITS.length}
                  </td>
                  <td>{countDayDuas(log)}</td>
                  <td>
                    <strong>{countDayTasbih(log)}</strong>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </section>

      <div className="dashboard-grid">
        {/* Last 7 Days Matrix */}
        <section className="card card-padded" style={{ overflowX: 'auto' }}>
          <h3 className="section-title" style={{ marginBottom: '0.75rem' }}>
            Last 7 Days Fard Breakdown
          </h3>
          <table className="matrix-table">
            <thead>
              <tr>
                <th>Date</th>
                {FARD_PRAYERS.map((p) => (
                  <th key={p.id}>{p.name}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {last7Days.map((dateKey) => {
                const log = profile.logs[dateKey];
                return (
                  <tr key={dateKey}>
                    <td>
                      <button
                        type="button"
                        onClick={() => onJumpToDate(dateKey)}
                        style={{
                          background: 'none',
                          border: 'none',
                          padding: 0,
                          fontWeight: 600,
                          textDecoration: 'underline',
                          textDecorationColor: 'var(--border-strong)',
                        }}
                      >
                        {dateKey === todayKey ? 'Today' : formatShortDate(dateKey)}
                      </button>
                    </td>
                    {FARD_PRAYERS.map((p) => {
                      const st = log?.prayers?.[p.id]?.status || 'pending';
                      return (
                        <td key={p.id}>
                          {st === 'done' ? (
                            <span style={{ color: 'var(--emerald)', fontWeight: 700 }} title="Done">
                              <Check size={16} />
                            </span>
                          ) : st === 'missed' ? (
                            <span style={{ color: 'var(--danger)', fontWeight: 700 }} title="Missed">
                              <X size={16} />
                            </span>
                          ) : (
                            <span style={{ color: 'var(--text-subtle)' }} title="Pending">
                              ·
                            </span>
                          )}
                        </td>
                      );
                    })}
                  </tr>
                );
              })}
            </tbody>
          </table>
        </section>

        {/* Qada Makeup Tracker */}
        <section className="card card-padded">
          <div className="section-header" style={{ marginBottom: '0.75rem' }}>
            <div>
              <h3 className="section-title">Qada (Makeup Prayers)</h3>
              <p className="section-subtitle">
                Prayers marked missed in your log + manual past backlog ({totalBacklog} remaining)
              </p>
            </div>
          </div>

          {missedEntries.length > 0 && (
            <div style={{ marginBottom: '1rem' }}>
              <div className="field-label" style={{ marginBottom: '0.45rem' }}>
                From Your Daily Log ({missedEntries.length})
              </div>
              <div className="compact-check-list">
                {missedEntries.map((item) => (
                  <div
                    key={`${item.dateKey}-${item.prayerId}`}
                    className="compact-check-item"
                    style={{ justifyContent: 'space-between' }}
                  >
                    <div>
                      <strong style={{ fontSize: '0.9rem' }}>{item.prayerName}</strong>
                      <div className="compact-item-sub">{formatShortDate(item.dateKey)}</div>
                    </div>
                    <button
                      type="button"
                      className="btn-pill done"
                      onClick={() => onMarkQadaCompletedFromLog(item.dateKey, item.prayerId)}
                    >
                      <Check size={14} /> Made Up
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="field-label" style={{ marginBottom: '0.45rem' }}>
            Historical Qada Backlog Counter
          </div>
          <div className="compact-check-list">
            {FARD_PRAYERS.map((p) => {
              const count = profile.qadaBacklog[p.id] || 0;
              return (
                <div
                  key={p.id}
                  className="compact-check-item"
                  style={{ justifyContent: 'space-between' }}
                >
                  <span style={{ fontWeight: 600, fontSize: '0.9rem' }}>
                    {p.name}{' '}
                    <span className="arabic-text" style={{ color: 'var(--emerald)', marginLeft: 4 }}>
                      {p.arabicName}
                    </span>
                  </span>

                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                    <button
                      type="button"
                      className="date-nav-btn"
                      onClick={() => onAdjustQadaBacklog(p.id, -1)}
                      disabled={count === 0}
                      aria-label={`Decrease ${p.name} Qada backlog`}
                      title="Prayed 1 Qada"
                    >
                      <Minus size={14} />
                    </button>
                    <span style={{ minWidth: 32, textAlign: 'center', fontWeight: 700 }}>
                      {count}
                    </span>
                    <button
                      type="button"
                      className="date-nav-btn"
                      onClick={() => onAdjustQadaBacklog(p.id, 1)}
                      aria-label={`Increase ${p.name} Qada backlog`}
                      title="Add 1 to Qada backlog"
                    >
                      <Plus size={14} />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      </div>
    </div>
  );
}
