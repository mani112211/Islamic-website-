import {
  ArrowRight,
  Calendar,
  Check,
  ChevronLeft,
  ChevronRight,
  Minus,
  Plus,
  RotateCcw,
  ShieldCheck,
  Trash2,
} from 'lucide-react';
import { FormEvent, useEffect, useMemo, useState } from 'react';
import { TASBIH_PRESETS } from '../data/prayers';
import { DayLog, ProfileData, TasbihPreset } from '../types/islam';
import {
  countDayTasbih,
  formatReadableDate,
  formatShortDate,
  getAllTimeTasbihTotals,
  shiftDateKey,
  toLocalDateKey,
} from '../utils/dates';

interface TasbihViewProps {
  profile: ProfileData;
  selectedDate: string;
  onChangeDate: (dateKey: string) => void;
  dayLog: DayLog;
  onSelectTasbih: (id: string) => void;
  onIncrement: (id: string) => void;
  onDecrement: (id: string) => void;
  onResetDayCount: (id: string) => void;
  onAddCustomTasbih: (preset: Omit<TasbihPreset, 'id' | 'isCustom'>) => void;
  onDeleteCustomTasbih: (id: string) => void;
}

export function TasbihView({
  profile,
  selectedDate,
  onChangeDate,
  dayLog,
  onSelectTasbih,
  onIncrement,
  onDecrement,
  onResetDayCount,
  onAddCustomTasbih,
  onDeleteCustomTasbih,
}: TasbihViewProps) {
  const [roundOffsets, setRoundOffsets] = useState<Record<string, number>>({});
  const [showAddForm, setShowAddForm] = useState(false);
  const [customTitle, setCustomTitle] = useState('');
  const [customArabic, setCustomArabic] = useState('');
  const [customMeaning, setCustomMeaning] = useState('');
  const [customTarget, setCustomTarget] = useState('33');

  const todayKey = toLocalDateKey();
  const isToday = selectedDate === todayKey;

  const allPresets = useMemo(
    () => [...TASBIH_PRESETS, ...(profile.customTasbihPresets || [])],
    [profile.customTasbihPresets]
  );

  const activePreset = allPresets.find((t) => t.id === profile.activeTasbihId) || allPresets[0];
  const dayCount = dayLog.tasbihCounts[activePreset.id] || 0;
  const roundBaseline = Math.min(roundOffsets[activePreset.id] || 0, dayCount);
  const roundCount = dayCount - roundBaseline;
  const completedRound = roundCount >= activePreset.target;

  const allTimeTotals = useMemo(() => getAllTimeTasbihTotals(profile), [profile]);
  const activeAllTime = allTimeTotals[activePreset.id] || 0;
  const totalDayTasbih = countDayTasbih(dayLog);

  // Build chronological date history of saved Tasbih records
  const savedHistoryRows = useMemo(() => {
    return Object.values(profile.logs)
      .filter((log) => countDayTasbih(log) > 0)
      .sort((a, b) => b.date.localeCompare(a.date));
  }, [profile.logs]);

  // Support Space key tapping when on the Tasbih screen
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const targetEl = e.target as HTMLElement | null;
      const isTyping =
        targetEl &&
        (targetEl.tagName === 'INPUT' ||
          targetEl.tagName === 'TEXTAREA' ||
          targetEl.tagName === 'SELECT');
      if (e.code === 'Space' && !isTyping) {
        e.preventDefault();
        onIncrement(activePreset.id);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activePreset.id, onIncrement]);

  const currentIdx = allPresets.findIndex((t) => t.id === activePreset.id);
  const nextPreset = allPresets[(currentIdx + 1) % allPresets.length];

  const handleStartNewRound = () => {
    setRoundOffsets((prev) => ({
      ...prev,
      [activePreset.id]: dayCount,
    }));
  };

  const handleCreateCustom = (e: FormEvent) => {
    e.preventDefault();
    if (!customTitle.trim()) return;
    const parsedTarget = Math.max(1, Number.parseInt(customTarget, 10) || 33);
    onAddCustomTasbih({
      transliteration: customTitle.trim(),
      arabic: customArabic.trim() || customTitle.trim(),
      meaning: customMeaning.trim() || 'Custom daily dhikr',
      target: parsedTarget,
    });
    setCustomTitle('');
    setCustomArabic('');
    setCustomMeaning('');
    setCustomTarget('33');
    setShowAddForm(false);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
      <div className="section-header" style={{ marginBottom: 0 }}>
        <div>
          <h2 className="section-title" style={{ fontSize: '1.35rem' }}>
            Digital Tasbih & Daily Dhikr Log
          </h2>
          <p className="section-subtitle">
            Every tap is automatically saved to the selected date&apos;s permanent record.
          </p>
        </div>

        <span className="meta-badge emerald">
          <ShieldCheck size={14} />
          Saved for {isToday ? 'Today' : formatShortDate(selectedDate)}: {totalDayTasbih} total
        </span>
      </div>

      {/* Date selector bar so user can save/review Tasbih for any day */}
      <div className="card card-padded" style={{ padding: '0.85rem 1.1rem' }}>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '0.75rem',
            flexWrap: 'wrap',
          }}
        >
          <div className="date-bar" style={{ marginBottom: 0 }}>
            <button
              type="button"
              className="date-nav-btn"
              onClick={() => onChangeDate(shiftDateKey(selectedDate, -1))}
              aria-label="Previous day"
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
              aria-label="Choose Tasbih date"
            />
            <button
              type="button"
              className="date-nav-btn"
              onClick={() => onChangeDate(shiftDateKey(selectedDate, 1))}
              aria-label="Next day"
            >
              <ChevronRight size={18} />
            </button>
            {!isToday && (
              <button type="button" className="today-pill" onClick={() => onChangeDate(todayKey)}>
                Jump to Today
              </button>
            )}
          </div>

          <div style={{ fontSize: '0.86rem', color: 'var(--text-muted)', fontWeight: 600 }}>
            <Calendar size={14} style={{ marginRight: 5, verticalAlign: '-2px' }} />
            Recording for: <strong style={{ color: 'var(--text)' }}>{formatReadableDate(selectedDate)}</strong>
          </div>
        </div>
      </div>

      <div className="tasbih-layout">
        {/* Tap Stage */}
        <div className="card tasbih-stage">
          <p className="tasbih-arabic arabic-text">{activePreset.arabic}</p>
          <h3 style={{ margin: '0.35rem 0 0.15rem', fontSize: '1.2rem' }}>
            {activePreset.transliteration}
          </h3>
          <p style={{ margin: 0, color: 'var(--text-muted)', fontSize: '0.9rem' }}>
            {activePreset.meaning}
          </p>

          <button
            type="button"
            className="tasbih-tap-circle"
            onClick={() => onIncrement(activePreset.id)}
            aria-label={`Count ${activePreset.transliteration}`}
          >
            <span className="tasbih-count-num">{roundCount}</span>
            <span style={{ fontSize: '0.84rem', color: 'var(--text-muted)', marginTop: '0.35rem' }}>
              Round Target: {activePreset.target}
            </span>
          </button>

          <div
            style={{
              display: 'flex',
              gap: '0.6rem',
              flexWrap: 'wrap',
              justifyContent: 'center',
              marginBottom: '0.95rem',
            }}
          >
            <span className="meta-badge emerald">
              Saved on {isToday ? 'Today' : formatShortDate(selectedDate)}: {dayCount}
            </span>
            <span className="meta-badge gold">All-Time Total: {activeAllTime}</span>
          </div>

          {completedRound && (
            <div
              className="meta-badge emerald"
              style={{ marginBottom: '0.9rem', padding: '0.45rem 0.9rem' }}
            >
              <Check size={15} />
              Round of {activePreset.target} completed & saved!
            </div>
          )}

          <div style={{ display: 'flex', gap: '0.55rem', flexWrap: 'wrap', justifyContent: 'center' }}>
            <button
              type="button"
              className="btn-secondary"
              onClick={() => onDecrement(activePreset.id)}
              disabled={dayCount === 0}
            >
              <Minus size={15} /> Undo 1
            </button>
            <button
              type="button"
              className="btn-secondary"
              onClick={handleStartNewRound}
              disabled={roundCount === 0}
              title="Reset round counter back to 0 while keeping your saved daily record"
            >
              <RotateCcw size={15} /> New Round (Keep Saved)
            </button>
            <button
              type="button"
              className="btn-primary"
              onClick={() => onSelectTasbih(nextPreset.id)}
            >
              Next: {nextPreset.transliteration} <ArrowRight size={15} />
            </button>
          </div>

          {dayCount > 0 && (
            <button
              type="button"
              className="status-action-btn danger"
              style={{ marginTop: '0.85rem' }}
              onClick={() => {
                onResetDayCount(activePreset.id);
                setRoundOffsets((prev) => ({ ...prev, [activePreset.id]: 0 }));
              }}
            >
              Clear {isToday ? "Today's" : formatShortDate(selectedDate)} Saved Count ({dayCount})
            </button>
          )}
        </div>

        {/* Presets + Custom Dhikr */}
        <div className="card card-padded">
          <div className="section-header" style={{ marginBottom: '0.75rem' }}>
            <h3 className="section-title">Select Dhikr</h3>
            <button
              type="button"
              className="btn-pill"
              onClick={() => setShowAddForm((v) => !v)}
            >
              <Plus size={14} /> Add Custom
            </button>
          </div>

          {showAddForm && (
            <form
              onSubmit={handleCreateCustom}
              style={{
                padding: '0.85rem',
                borderRadius: '12px',
                background: 'var(--bg-soft)',
                border: '1px solid var(--border)',
                marginBottom: '0.9rem',
                display: 'flex',
                flexDirection: 'column',
                gap: '0.55rem',
              }}
            >
              <input
                type="text"
                className="input-control"
                placeholder="Dhikr name (e.g. Durood Shareef)"
                value={customTitle}
                onChange={(e) => setCustomTitle(e.target.value)}
                required
              />
              <input
                type="text"
                className="input-control arabic-text"
                placeholder="Arabic text (optional)"
                value={customArabic}
                onChange={(e) => setCustomArabic(e.target.value)}
              />
              <div style={{ display: 'flex', gap: '0.5rem' }}>
                <input
                  type="text"
                  className="input-control"
                  style={{ flex: 1 }}
                  placeholder="Meaning (optional)"
                  value={customMeaning}
                  onChange={(e) => setCustomMeaning(e.target.value)}
                />
                <input
                  type="number"
                  min={1}
                  max={10000}
                  className="input-control"
                  style={{ width: 90 }}
                  placeholder="Target"
                  value={customTarget}
                  onChange={(e) => setCustomTarget(e.target.value)}
                />
              </div>
              <div style={{ display: 'flex', gap: '0.5rem', justifyContent: 'flex-end' }}>
                <button
                  type="button"
                  className="btn-secondary"
                  onClick={() => setShowAddForm(false)}
                >
                  Cancel
                </button>
                <button type="submit" className="btn-primary">
                  Save Dhikr
                </button>
              </div>
            </form>
          )}

          <div className="compact-check-list">
            {allPresets.map((preset) => {
              const countForDay = dayLog.tasbihCounts[preset.id] || 0;
              const totalAllTime = allTimeTotals[preset.id] || 0;
              const isSelected = preset.id === activePreset.id;

              return (
                <div
                  key={preset.id}
                  className={`sunnah-row-card ${isSelected ? 'checked' : ''}`}
                >
                  <div className="sunnah-row-top">
                    <button
                      type="button"
                      className="sunnah-check-btn"
                      onClick={() => onSelectTasbih(preset.id)}
                    >
                      <span className="compact-item-text">
                        <span className="compact-item-title">
                          <span>{preset.transliteration}</span>
                          <span className="arabic-text" style={{ color: 'var(--emerald)' }}>
                            {preset.arabic}
                          </span>
                        </span>
                        <span className="compact-item-sub">
                          {preset.meaning} · Day: <strong>{countForDay}</strong>/{preset.target} ·
                          All-time: <strong>{totalAllTime}</strong>
                        </span>
                      </span>
                    </button>

                    {preset.isCustom && (
                      <button
                        type="button"
                        className="icon-btn"
                        style={{ width: 32, height: 32 }}
                        onClick={() => onDeleteCustomTasbih(preset.id)}
                        title="Remove custom dhikr"
                        aria-label={`Remove ${preset.transliteration}`}
                      >
                        <Trash2 size={14} />
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Saved Daily Tasbih History */}
      <section className="card card-padded">
        <div className="section-header" style={{ marginBottom: '0.75rem' }}>
          <div>
            <h3 className="section-title">Saved Tasbih Record (Day by Day)</h3>
            <p className="section-subtitle">
              All Tasbih counts saved across dates. Click any date to inspect or add more.
            </p>
          </div>
        </div>

        {savedHistoryRows.length === 0 ? (
          <p style={{ margin: 0, color: 'var(--text-muted)', fontSize: '0.88rem' }}>
            Start tapping your Tasbih above — every day&apos;s counts will appear and stay saved here.
          </p>
        ) : (
          <div className="compact-check-list">
            {savedHistoryRows.map((log) => {
              const total = countDayTasbih(log);
              const breakdown = allPresets
                .filter((p) => (log.tasbihCounts[p.id] || 0) > 0)
                .map((p) => `${p.transliteration}: ${log.tasbihCounts[p.id]}`)
                .join(' · ');

              return (
                <button
                  key={log.date}
                  type="button"
                  className={`compact-check-item ${log.date === selectedDate ? 'checked' : ''}`}
                  onClick={() => onChangeDate(log.date)}
                >
                  <span className="compact-item-text">
                    <span className="compact-item-title">
                      <span>{log.date === todayKey ? `Today (${formatShortDate(log.date)})` : formatReadableDate(log.date)}</span>
                      <span className="meta-badge emerald" style={{ padding: '0.15rem 0.55rem' }}>
                        {total} total
                      </span>
                    </span>
                    <span className="compact-item-sub">{breakdown}</span>
                  </span>
                </button>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}
