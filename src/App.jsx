import { useState, useEffect, useMemo } from 'react';
import './styles/global.css';

import { useMeals, SIDEBAR_CATEGORIES } from './hooks/useMeals';

import { MealCard }      from './components/MealCard';
import { MealDetail }    from './components/MealDetail';
import { SearchBar }     from './components/SearchBar';
import { CategoryFilter } from './components/CategoryFilter';
import { Loader }        from './components/Loader';
import { Pagination }    from './components/Pagination';

function App() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [search, setSearch]                 = useState('');
  const [sortBy, setSortBy]                 = useState('default');
  const [selectedMeal, setSelectedMeal]     = useState(null);
  const [darkMode, setDarkMode]             = useState(
    () => localStorage.getItem('theme') === 'dark'
  );

  // Apply dark class to <html> and persist
  useEffect(() => {
    document.documentElement.classList.toggle('dark', darkMode);
    localStorage.setItem('theme', darkMode ? 'dark' : 'light');
  }, [darkMode]);

  const {
    meals, allMeals, loading, error,
    page, totalPages, totalItems, goToPage, retry,
  } = useMeals({ category: activeCategory, search, sortBy });

  // Category counts from full dataset (for sidebar badges)
  const categoryCounts = useMemo(() => {
    const counts = { All: allMeals.length };
    allMeals.forEach((m) => {
      counts[m.strCategory] = (counts[m.strCategory] || 0) + 1;
    });
    return counts;
  }, [allMeals]);

  const handleCategorySelect = (cat) => {
    setActiveCategory(cat);
    setSearch('');
    setSortBy('default');
  };

  const sectionTitle = search
    ? `Results for "${search}"`
    : activeCategory === 'All'
    ? '✨ All Recipes'
    : `${activeCategory} Recipes`;

  return (
    <div className="app">

      {/* ── Header ── */}
      <header className="header">
        <div className="header-inner">

          <div className="header-logo">
            <div className="header-logo-icon">🍳</div>
            <div>
              <h1 className="header-title">Meal<span>Book</span></h1>
              <p className="header-subtitle">Open Source Recipe Finder</p>
            </div>
          </div>

          <div className="header-search">
            <SearchBar
              value={search}
              onChange={setSearch}
              allMeals={allMeals}
            />
          </div>

          <div className="header-right">
            {!loading && (
              <span className="header-count-badge">
                {totalItems.toLocaleString()} recipes
              </span>
            )}
            <button
              className="theme-toggle"
              onClick={() => setDarkMode((d) => !d)}
              aria-label={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
              title={darkMode ? 'Light mode' : 'Dark mode'}
            >
              {darkMode ? '☀️' : '🌙'}
            </button>
          </div>

        </div>
      </header>

      {/* ── Body ── */}
      <div className="layout-body">

        {/* Sidebar */}
        <CategoryFilter
          categories={SIDEBAR_CATEGORIES}
          active={activeCategory}
          onSelect={handleCategorySelect}
          counts={categoryCounts}
        />

        {/* Main */}
        <main className="main-area">

          {error && (
            <div className="error-wrap">
              <span className="error-icon">😕</span>
              <p className="error-title">Couldn't load recipes</p>
              <p className="error-msg">{error}</p>
              <button className="retry-btn" onClick={retry}>Try Again</button>
            </div>
          )}

          {loading && !error && <Loader />}

          {!loading && !error && (
            <>
              <div className="section-header">
                <h2 className="section-title">{sectionTitle}</h2>
                <div className="section-meta">
                  <span className="section-count">{totalItems} shown</span>
                  <select
                    className="sort-select"
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    aria-label="Sort recipes"
                  >
                    <option value="default">Default</option>
                    <option value="az">A → Z</option>
                    <option value="za">Z → A</option>
                  </select>
                </div>
              </div>

              {meals.length === 0 ? (
                <div className="empty-wrap">
                  <span className="empty-icon">🔍</span>
                  <p className="empty-title">No recipes found</p>
                  <p className="empty-msg">
                    Try searching by dish name, ingredient, or cuisine
                  </p>
                </div>
              ) : (
                <div className="meal-grid">
                  {meals.map((meal) => (
                    <MealCard
                      key={meal.idMeal}
                      meal={meal}
                      searchQuery={search}
                      onClick={setSelectedMeal}
                    />
                  ))}
                </div>
              )}

              <Pagination
                page={page}
                totalPages={totalPages}
                onPageChange={goToPage}
              />
            </>
          )}
        </main>
      </div>

      {/* ── Detail Modal ── */}
      {selectedMeal && (
        <MealDetail
          meal={selectedMeal}
          onClose={() => setSelectedMeal(null)}
        />
      )}
    </div>
  );
}

export default App;
