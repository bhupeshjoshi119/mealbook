import { useEffect } from 'react';
import { getIngredients, parseTags, getAreaFlag, getCategoryEmoji } from '../utils/helpers';

export function MealDetail({ meal, onClose }) {
  const ingredients = getIngredients(meal);
  const tags = parseTags(meal.strTags);

  // Lock body scroll when modal is open
  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = ''; };
  }, []);

  // Close on Escape key
  useEffect(() => {
    const handler = (e) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [onClose]);

  return (
    <div
      className="modal-overlay"
      onClick={(e) => e.target === e.currentTarget && onClose()}
      role="dialog"
      aria-modal="true"
      aria-label={`Recipe: ${meal.strMeal}`}
    >
      <div className="modal-sheet">
        {/* Drag handle */}
        <div className="modal-handle" />

        {/* Hero image */}
        <div className="modal-hero">
          <img
            className="modal-hero-img"
            src={meal.strMealThumb}
            alt={meal.strMeal}
          />
          <div className="modal-hero-overlay" />
          <div className="modal-hero-info">
            <h1 className="modal-hero-name">{meal.strMeal}</h1>
            <div className="modal-hero-badges">
              {meal.strCategory && (
                <span className="modal-badge">
                  {getCategoryEmoji(meal.strCategory)} {meal.strCategory}
                </span>
              )}
              {meal.strArea && (
                <span className="modal-badge">
                  {getAreaFlag(meal.strArea)} {meal.strArea}
                </span>
              )}
            </div>
          </div>
          <button
            className="modal-close"
            onClick={onClose}
            aria-label="Close recipe"
          >
            ✕
          </button>
        </div>

        {/* Body */}
        <div className="modal-body">

          {/* Tags */}
          {tags.length > 0 && (
            <div>
              <p className="modal-section-title">🏷️ Tags</p>
              <div className="modal-tags">
                {tags.map((tag) => (
                  <span key={tag} className="tag">{tag}</span>
                ))}
              </div>
            </div>
          )}

          {/* Ingredients */}
          <div>
            <p className="modal-section-title">
              🧂 Ingredients
              <span style={{ fontSize: '13px', fontWeight: 500, color: 'var(--text-muted)' }}>
                ({ingredients.length})
              </span>
            </p>
            <div className="ingredients-grid">
              {ingredients.map((ing, i) => (
                <div key={i} className="ingredient-item">
                  <div className="ingredient-dot" />
                  <div className="ingredient-info">
                    <p className="ingredient-name">{ing.name}</p>
                    {ing.measure && (
                      <p className="ingredient-measure">{ing.measure}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Instructions */}
          {meal.strInstructions && (
            <div>
              <p className="modal-section-title">📋 Instructions</p>
              <p className="instructions-text">{meal.strInstructions}</p>
            </div>
          )}

          {/* Links */}
          {(meal.strYoutube || meal.strSource) && (
            <div>
              <p className="modal-section-title">🔗 More</p>
              <div className="modal-links">
                {meal.strYoutube && (
                  <a
                    href={meal.strYoutube}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="modal-link-btn modal-link-youtube"
                  >
                    ▶ Watch on YouTube
                  </a>
                )}
                {meal.strSource && (
                  <a
                    href={meal.strSource}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="modal-link-btn modal-link-source"
                  >
                    📖 Full Recipe
                  </a>
                )}
              </div>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}
