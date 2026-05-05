import { useState, useEffect, useRef } from 'react';

const BASE_URL = 'https://api.freeapi.app/api/v1/public/meals';
const PAGE_SIZE = 12;

/** Categories blocked from the app entirely */
export const BLOCKED_CATEGORIES = ['Beef'];

/** All valid categories (confirmed from API, minus blocked) */
export const ALLOWED_CATEGORIES = [
  'Breakfast',
  'Chicken',
  'Dessert',
  'Goat',
  'Lamb',
  'Miscellaneous',
  'Pasta',
  'Pork',
  'Seafood',
  'Side',
  'Starter',
  'Vegan',
  'Vegetarian',
];

export const SIDEBAR_CATEGORIES = ['All', ...ALLOWED_CATEGORIES];

// Module-level cache — survives re-renders, cleared on page refresh
let _allMealsCache = null;

/**
 * Fetch ALL meals from the API in one shot (API max is 300).
 * Results are cached in memory so subsequent calls are instant.
 */
async function fetchAllMeals() {
  if (_allMealsCache) return _allMealsCache;

  const res = await fetch(`${BASE_URL}?page=1&limit=300`);
  if (!res.ok) throw new Error(`HTTP error: ${res.status}`);
  const json = await res.json();
  if (!json.success) throw new Error(json.message || 'Failed to fetch meals');

  // Strip blocked categories at the source
  _allMealsCache = json.data.data.filter(
    (m) => !BLOCKED_CATEGORIES.includes(m.strCategory)
  );
  return _allMealsCache;
}

/**
 * Main hook.
 * - Fetches all meals once, caches them
 * - All filtering (category, search) and pagination done client-side
 * - Returns a paginated slice of the filtered results
 */
export function useMeals({ category = 'All', search = '', sortBy = 'default' } = {}) {
  const [allMeals, setAllMeals] = useState(_allMealsCache || []);
  const [loading, setLoading] = useState(!_allMealsCache);
  const [error, setError] = useState(null);
  const [page, setPage] = useState(1);
  const abortRef = useRef(null);

  // Fetch once on mount (skipped if cache already populated)
  useEffect(() => {
    if (_allMealsCache) return;
    setLoading(true);
    fetchAllMeals()
      .then((meals) => {
        setAllMeals(meals);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message || 'Something went wrong');
        setLoading(false);
      });
  }, []);

  // Reset to page 1 whenever filters change
  useEffect(() => {
    setPage(1);
  }, [category, search, sortBy]);

  // --- Client-side filter + sort ---
  const q = search.toLowerCase().trim();

  let filtered = allMeals.filter((meal) => {
    const matchesCat = category === 'All' || meal.strCategory === category;
    if (!matchesCat) return false;
    if (!q) return true;

    // Search: name, category, area, tags, ingredients
    const ingNames = [];
    for (let i = 1; i <= 20; i++) {
      const ing = meal[`strIngredient${i}`];
      if (ing && ing.trim()) ingNames.push(ing.toLowerCase());
    }

    return (
      meal.strMeal.toLowerCase().includes(q) ||
      (meal.strCategory || '').toLowerCase().includes(q) ||
      (meal.strArea || '').toLowerCase().includes(q) ||
      (meal.strTags || '').toLowerCase().includes(q) ||
      ingNames.some((ing) => ing.includes(q))
    );
  });

  if (sortBy === 'az') filtered = [...filtered].sort((a, b) => a.strMeal.localeCompare(b.strMeal));
  if (sortBy === 'za') filtered = [...filtered].sort((a, b) => b.strMeal.localeCompare(a.strMeal));

  // --- Client-side pagination ---
  const totalItems = filtered.length;
  const totalPages = Math.max(1, Math.ceil(totalItems / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const start = (safePage - 1) * PAGE_SIZE;
  const meals = filtered.slice(start, start + PAGE_SIZE);

  const goToPage = (p) => {
    if (p < 1 || p > totalPages) return;
    setPage(p);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return {
    meals,           // current page slice
    allMeals,        // full list (for search suggestions)
    loading,
    error,
    page: safePage,
    totalPages,
    totalItems,
    pageSize: PAGE_SIZE,
    goToPage,
    retry: () => {
      _allMealsCache = null;
      setAllMeals([]);
      setLoading(true);
      fetchAllMeals()
        .then((m) => { setAllMeals(m); setLoading(false); })
        .catch((e) => { setError(e.message); setLoading(false); });
    },
  };
}
