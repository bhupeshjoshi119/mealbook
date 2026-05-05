/**
 * Extract non-empty ingredients with their measures from a meal object
 */
export function getIngredients(meal) {
  const ingredients = [];
  for (let i = 1; i <= 20; i++) {
    const name = meal[`strIngredient${i}`];
    const measure = meal[`strMeasure${i}`];
    if (name && name.trim()) {
      ingredients.push({
        name: name.trim(),
        measure: measure ? measure.trim() : '',
      });
    }
  }
  return ingredients;
}

/**
 * Parse comma-separated tags string into an array
 */
export function parseTags(tagsStr) {
  if (!tagsStr) return [];
  return tagsStr.split(',').map((t) => t.trim()).filter(Boolean);
}

/**
 * Extract unique categories from a list of meals
 */
export function getCategories(meals) {
  const cats = new Set(meals.map((m) => m.strCategory).filter(Boolean));
  return ['All', ...Array.from(cats).sort()];
}

/**
 * Get a flag emoji for a cuisine area (best-effort)
 */
export function getAreaFlag(area) {
  const flags = {
    American: '🇺🇸',
    British: '🇬🇧',
    Canadian: '🇨🇦',
    Chinese: '🇨🇳',
    Croatian: '🇭🇷',
    Dutch: '🇳🇱',
    Egyptian: '🇪🇬',
    Filipino: '🇵🇭',
    French: '🇫🇷',
    Greek: '🇬🇷',
    Indian: '🇮🇳',
    Irish: '🇮🇪',
    Italian: '🇮🇹',
    Jamaican: '🇯🇲',
    Japanese: '🇯🇵',
    Kenyan: '🇰🇪',
    Malaysian: '🇲🇾',
    Mexican: '🇲🇽',
    Moroccan: '🇲🇦',
    Polish: '🇵🇱',
    Portuguese: '🇵🇹',
    Russian: '🇷🇺',
    Spanish: '🇪🇸',
    Thai: '🇹🇭',
    Tunisian: '🇹🇳',
    Turkish: '🇹🇷',
    Ukrainian: '🇺🇦',
    Vietnamese: '🇻🇳',
  };
  return flags[area] || '🌍';
}

/**
 * Get a category emoji
 */
export function getCategoryEmoji(category) {
  const emojis = {
    Onion: '🧅',
    Breakfast: '🍳',
    Chicken: '🍗',
    Dessert: '🍰',
    Goat: '🐐',
    Lamb: '🍖',
    Miscellaneous: '🍽️',
    Pasta: '🍝',
    Pork: '🥓',
    Seafood: '🦞',
    Side: '🥗',
    Starter: '🥣',
    Vegan: '🌱',
    Vegetarian: '🥦',
  };
  return emojis[category] || '🍴';
}
