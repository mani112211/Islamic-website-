import { Check, Copy, Eye, EyeOff, Plus, RotateCcw, Search, Star } from 'lucide-react';
import { useMemo, useState } from 'react';
import { DAILY_DUAS, DUA_CATEGORIES } from '../data/duas';
import { DayLog, DuaCategory, DuaItem } from '../types/islam';

interface DuaLibraryViewProps {
  dayLog: DayLog;
  favoriteIds: string[];
  showTransliteration: boolean;
  onToggleTransliteration: () => void;
  onToggleFavorite: (duaId: string) => void;
  onIncrementDuaCount: (duaId: string, recommendedTarget?: number) => void;
  onResetDuaCount: (duaId: string) => void;
}

type CategoryFilter = 'All' | 'Favorites' | DuaCategory;

export function DuaLibraryView({
  dayLog,
  favoriteIds,
  showTransliteration,
  onToggleTransliteration,
  onToggleFavorite,
  onIncrementDuaCount,
  onResetDuaCount,
}: DuaLibraryViewProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<CategoryFilter>('All');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const filteredDuas = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return DAILY_DUAS.filter((dua) => {
      if (selectedCategory === 'Favorites' && !favoriteIds.includes(dua.id)) {
        return false;
      }
      if (
        selectedCategory !== 'All' &&
        selectedCategory !== 'Favorites' &&
        dua.category !== selectedCategory
      ) {
        return false;
      }
      if (!q) return true;
      return (
        dua.title.toLowerCase().includes(q) ||
        dua.occasion.toLowerCase().includes(q) ||
        dua.translation.toLowerCase().includes(q) ||
        dua.transliteration.toLowerCase().includes(q) ||
        dua.arabic.includes(q) ||
        dua.category.toLowerCase().includes(q) ||
        dua.tags.some((t) => t.toLowerCase().includes(q))
      );
    });
  }, [searchQuery, selectedCategory, favoriteIds]);

  const handleCopy = async (dua: DuaItem) => {
    const text = `${dua.title}\n${dua.arabic}\n${dua.transliteration}\n"${dua.translation}"\n— ${dua.source}`;
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(dua.id);
      window.setTimeout(() => {
        setCopiedId((prev) => (prev === dua.id ? null : prev));
      }, 1800);
    } catch {
      // Clipboard fallback ignored if blocked
    }
  };

  const totalReadToday = Object.values(dayLog.duaCounts).filter((n) => n > 0).length;

  return (
    <div>
      <div className="section-header">
        <div>
          <h2 className="section-title" style={{ fontSize: '1.35rem' }}>
            Duas for Every Daily Life
          </h2>
          <p className="section-subtitle">
            Authentic Quranic & Prophetic supplications for waking, eating, leaving home, prayer,
            travel, and hardship. ({totalReadToday} recited today)
          </p>
        </div>

        <button type="button" className="btn-secondary" onClick={onToggleTransliteration}>
          {showTransliteration ? <EyeOff size={15} /> : <Eye size={15} />}
          {showTransliteration ? 'Hide Transliteration' : 'Show Transliteration'}
        </button>
      </div>

      <div className="dua-toolbar">
        <div className="search-row">
          <div className="search-input-wrap">
            <Search size={17} className="search-icon" />
            <input
              type="search"
              className="search-input"
              placeholder="Search daily moments (e.g. waking up, eating, travel, anxiety, parents, wudu)..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </div>

        <div className="category-chips" role="tablist" aria-label="Dua categories">
          <button
            type="button"
            className={`category-chip ${selectedCategory === 'All' ? 'active' : ''}`}
            onClick={() => setSelectedCategory('All')}
          >
            All ({DAILY_DUAS.length})
          </button>
          <button
            type="button"
            className={`category-chip ${selectedCategory === 'Favorites' ? 'active' : ''}`}
            onClick={() => setSelectedCategory('Favorites')}
          >
            ★ Favorites ({favoriteIds.length})
          </button>
          {DUA_CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              className={`category-chip ${selectedCategory === cat ? 'active' : ''}`}
              onClick={() => setSelectedCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {filteredDuas.length === 0 ? (
        <div className="card card-padded" style={{ textAlign: 'center', padding: '2.5rem 1rem' }}>
          <p style={{ margin: 0, fontWeight: 600 }}>No matching duas found.</p>
          <p style={{ margin: '0.35rem 0 1rem', color: 'var(--text-muted)', fontSize: '0.88rem' }}>
            Try another keyword or clear your category filter.
          </p>
          <button
            type="button"
            className="btn-secondary"
            onClick={() => {
              setSearchQuery('');
              setSelectedCategory('All');
            }}
          >
            Show All Duas
          </button>
        </div>
      ) : (
        <div className="dua-grid">
          {filteredDuas.map((dua) => {
            const isFav = favoriteIds.includes(dua.id);
            const currentCount = dayLog.duaCounts[dua.id] || 0;
            const target = dua.recommendedCount || 1;
            const isRecited = currentCount >= target;

            return (
              <article key={dua.id} className="dua-card">
                <div>
                  <div className="dua-card-top">
                    <div>
                      <span className="dua-category-tag">{dua.category}</span>
                      <h3 className="dua-title">{dua.title}</h3>
                      <p className="dua-occasion">{dua.occasion}</p>
                    </div>

                    <div style={{ display: 'flex', gap: '0.35rem', flexShrink: 0 }}>
                      <button
                        type="button"
                        className="icon-btn"
                        onClick={() => onToggleFavorite(dua.id)}
                        aria-label={isFav ? 'Remove from favorites' : 'Save to favorites'}
                        title={isFav ? 'Remove from favorites' : 'Save to favorites'}
                        style={{
                          color: isFav ? 'var(--gold)' : 'var(--text-muted)',
                          borderColor: isFav ? 'var(--gold-border)' : 'var(--border)',
                          background: isFav ? 'var(--gold-soft)' : 'var(--surface)',
                        }}
                      >
                        <Star size={16} fill={isFav ? 'currentColor' : 'none'} />
                      </button>

                      <button
                        type="button"
                        className="icon-btn"
                        onClick={() => handleCopy(dua)}
                        aria-label="Copy dua"
                        title="Copy Arabic & English"
                      >
                        {copiedId === dua.id ? (
                          <Check size={16} style={{ color: 'var(--emerald)' }} />
                        ) : (
                          <Copy size={16} />
                        )}
                      </button>
                    </div>
                  </div>

                  <div className="dua-arabic-box arabic-text" style={{ marginTop: '0.85rem' }}>
                    {dua.arabic}
                  </div>

                  {showTransliteration && (
                    <p className="dua-translit" style={{ marginTop: '0.75rem' }}>
                      {dua.transliteration}
                    </p>
                  )}

                  <p className="dua-translation" style={{ marginTop: '0.55rem' }}>
                    {dua.translation}
                  </p>
                </div>

                <div className="dua-footer">
                  <span className="dua-source">{dua.source}</span>

                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                    {dua.recommendedCount && dua.recommendedCount > 1 ? (
                      <>
                        <button
                          type="button"
                          className={`btn-pill ${isRecited ? 'done' : ''}`}
                          onClick={() => onIncrementDuaCount(dua.id, dua.recommendedCount)}
                        >
                          {isRecited ? <Check size={14} /> : <Plus size={14} />}
                          <span>
                            Recited {currentCount}/{dua.recommendedCount}
                          </span>
                        </button>
                        {currentCount > 0 && (
                          <button
                            type="button"
                            className="btn-pill"
                            onClick={() => onResetDuaCount(dua.id)}
                            title="Reset count"
                            aria-label="Reset count"
                          >
                            <RotateCcw size={13} />
                          </button>
                        )}
                      </>
                    ) : (
                      <button
                        type="button"
                        className={`btn-pill ${isRecited ? 'done' : ''}`}
                        onClick={() =>
                          isRecited
                            ? onResetDuaCount(dua.id)
                            : onIncrementDuaCount(dua.id, 1)
                        }
                      >
                        <Check size={14} />
                        <span>{isRecited ? 'Recited Today' : 'Check Read'}</span>
                      </button>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
