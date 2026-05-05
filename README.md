# MealBook 🍳

A simple recipe finder app built with React and Vite, powered by the [FreeAPI Meals API](https://api.freeapi.app).

## Features

- Browse recipes across 13 categories (Chicken, Pasta, Seafood, Vegan, and more)
- Search by dish name, ingredient, cuisine, or tags
- Sort recipes A→Z or Z→A
- Paginated results (12 per page)
- Click any recipe card to view full details
- Dark / light mode with preference saved to localStorage

## Tech Stack

- **React 19** with hooks
- **Vite** for bundling and dev server
- Plain CSS (no UI library)

## Getting Started

```bash
# Install dependencies
yarn

# Start dev server
yarn dev

# Build for production
yarn build
```

## Project Structure

```
src/
├── components/     # UI components (MealCard, MealDetail, SearchBar, etc.)
├── hooks/          # useMeals — data fetching, filtering, pagination
├── styles/         # global.css
└── utils/          # helper functions
```

## Data

All meal data is fetched from `https://api.freeapi.app/api/v1/public/meals` and cached in memory for the session. Filtering, sorting, and pagination are handled client-side.
