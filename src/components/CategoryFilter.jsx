import { getCategoryEmoji } from '../utils/helpers';

export function CategoryFilter({ categories, active, onSelect, counts = {} }) {
  return (
    <aside className="sidebar" aria-label="Filter by category">
      <p className="sidebar-title">Categories</p>
      <div className="sidebar-list" role="list">
        {categories.map((cat) => (
          <button
            key={cat}
            role="listitem"
            className={`sidebar-chip${active === cat ? ' active' : ''}`}
            onClick={() => onSelect(cat)}
            aria-pressed={active === cat}
          >
            <span className="sidebar-chip-emoji">
              {cat === 'All' ? '✨' : getCategoryEmoji(cat)}
            </span>
            {cat === 'All' ? 'All' : cat}
            {counts[cat] !== undefined && (
              <span className="sidebar-count">{counts[cat]}</span>
            )}
          </button>
        ))}
      </div>
    </aside>
  );
}
