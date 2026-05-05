import { useState, useEffect, useRef } from 'react';
import { getIngredients } from '../utils/helpers';

/**
 * Highlight the matched portion of text with a <mark> tag
 */
function highlight(text, query) {
  if (!query) return text;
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

export function SearchBar({ value, onChange, allMeals: meals = [] }) {
  const [inputVal, setInputVal] = useState(value);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const debounceRef = useRef(null);
  const wrapRef = useRef(null);

  // Sync external clear (e.g. category chip resets search)
  useEffect(() => {
    if (value === '') setInputVal('');
  }, [value]);

  // Debounce: fire onChange 300ms after user stops typing
  const handleInput = (e) => {
    const v = e.target.value;
    setInputVal(v);
    setShowSuggestions(v.length > 1);
    clearTimeout(debounceRef.current);
    debounceRef.current = setTimeout(() => {
      onChange(v);
    }, 300);
  };

  const handleClear = () => {
    setInputVal('');
    setShowSuggestions(false);
    clearTimeout(debounceRef.current);
    onChange('');
  };

  // Close suggestions on outside click
  useEffect(() => {
    const handler = (e) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target)) {
        setShowSuggestions(false);
      }
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  // Build suggestions: match name, category, area, or ingredients
  const suggestions = inputVal.length > 1
    ? meals
        .filter((meal) => {
          const q = inputVal.toLowerCase();
          const ingredients = getIngredients(meal).map((i) => i.name.toLowerCase());
          return (
            meal.strMeal.toLowerCase().includes(q) ||
            (meal.strCategory || '').toLowerCase().includes(q) ||
            (meal.strArea || '').toLowerCase().includes(q) ||
            ingredients.some((ing) => ing.includes(q))
          );
        })
        .slice(0, 5)
    : [];

  const handleSuggestionClick = (meal) => {
    setInputVal(meal.strMeal);
    setShowSuggestions(false);
    clearTimeout(debounceRef.current);
    onChange(meal.strMeal);
  };

  return (
    <div className="search-wrap" ref={wrapRef} style={{ position: 'relative' }}>
      <div className="search-box">
        <span className="search-icon">🔍</span>
        <input
          className="search-input"
          type="text"
          placeholder="Search by name, ingredient, cuisine…"
          value={inputVal}
          onChange={handleInput}
          onFocus={() => inputVal.length > 1 && setShowSuggestions(true)}
          aria-label="Search recipes"
          aria-autocomplete="list"
          aria-expanded={showSuggestions}
          autoComplete="off"
        />
        {!inputVal && (
          <span className="search-hint">⌘K</span>
        )}
        {inputVal && (
          <button
            className="search-clear"
            onClick={handleClear}
            aria-label="Clear search"
          >
            ✕
          </button>
        )}
      </div>

      {/* Suggestions dropdown */}
      {showSuggestions && suggestions.length > 0 && (
        <div className="search-suggestions" role="listbox">
          {suggestions.map((meal) => (
            <button
              key={meal.idMeal}
              className="suggestion-item"
              role="option"
              onClick={() => handleSuggestionClick(meal)}
            >
              <span className="suggestion-icon">🍽️</span>
              <span className="suggestion-text">
                <span className="suggestion-name">
                  {highlight(meal.strMeal, inputVal)}
                </span>
                <span className="suggestion-meta">
                  {meal.strCategory} · {meal.strArea}
                </span>
              </span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
