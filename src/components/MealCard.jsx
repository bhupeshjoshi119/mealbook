import { getIngredients, parseTags, getAreaFlag } from '../utils/helpers';

function highlight(text, query) {
  if (!query || !text) return text;
  const idx = text.toLowerCase().indexOf(query.toLowerCase());
  if (idx === -1) return text;
  return (
    <>
      {text.slice(0, idx)}
      <mark>{text.slice(idx, idx + query.length)}</mark>
      {text.slice(idx + query.length)}
    </>
  );
}

export function MealCard({ meal, onClick, searchQuery = '' }) {
  const ingredients = getIngredients(meal);
  const tags = parseTags(meal.strTags);

  // Show matched ingredient in subtitle when searching
  const matchedIngredient = searchQuery
    ? ingredients.find((i) =>
        i.name.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : null;

  return (
    <article
      className="meal-card"
      onClick={() => onClick(meal)}
      role="button"
      tabIndex={0}
      aria-label={`View recipe for ${meal.strMeal}`}
      onKeyDown={(e) => e.key === 'Enter' && onClick(meal)}
    >
      {/* Image */}
      <div className="meal-card-image-wrap">
        <img
          className="meal-card-image"
          src={meal.strMealThumb}
          alt={meal.strMeal}
          loading="lazy"
        />
        {meal.strCategory && (
          <span className="meal-card-badge">{meal.strCategory}</span>
        )}
        {meal.strArea && (
          <span className="meal-card-area">
            {getAreaFlag(meal.strArea)} {meal.strArea}
          </span>
        )}
      </div>

      {/* Body */}
      <div className="meal-card-body">
        <h2 className="meal-card-name">
          {highlight(meal.strMeal, searchQuery)}
        </h2>

        <div className="meal-card-meta">
          <span className="meal-card-meta-item">
            🧂 {ingredients.length} ingredients
          </span>
          {matchedIngredient && (
            <span className="meal-card-meta-item" style={{ color: 'var(--primary)' }}>
              contains {highlight(matchedIngredient.name, searchQuery)}
            </span>
          )}
          {!matchedIngredient && meal.strYoutube && (
            <span className="meal-card-meta-item">▶ Video</span>
          )}
        </div>

        {tags.length > 0 && (
          <div className="meal-card-tags">
            {tags.slice(0, 3).map((tag) => (
              <span key={tag} className="tag">{tag}</span>
            ))}
          </div>
        )}

        <div className="meal-card-footer">
          <span className="ingredient-count">
            🌍 {meal.strArea || 'World'} cuisine
          </span>
          <button className="view-btn" tabIndex={-1}>
            View Recipe →
          </button>
        </div>
      </div>
    </article>
  );
}
