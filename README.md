# Fav App - Items List with Favorites

A Next.js application for browsing, filtering, sorting, and managing favorite items. Built with Next.js 16, React 19, TypeScript, and Tailwind CSS.

## Features

- 📋 **Browse Items**: View a paginated list of items with name, category, price, and rating
- ⭐ **Favorites Management**: Mark items as favorites with persistent storage in localStorage
- 🔍 **Search**: Real-time search by item name with debouncing (300ms delay)
- 🏷️ **Category Filtering**: Filter items by category (Home, Outdoors, Sports, Electronics)
- 🔄 **Sorting**: Sort items by price or rating in ascending/descending order
- 📄 **Pagination**: Navigate through items with 10 items per page
- 💾 **Persistent Storage**: Favorites are saved in localStorage and persist across sessions

## How to Run the App

### Prerequisites

- Node.js 16.x or higher
- npm, yarn, pnpm, or bun package manager

### Installation & Running

1. **Clone the repository** (if applicable):
```bash
git clone https://github.com/hamza-dev886/bullshark-assessment.git
cd fav-app
```

2. **Install dependencies**:
```bash
npm install
# or
yarn install
# or
pnpm install
```

3. **Run the development server**:
```bash
npm run dev
# or
yarn dev
# or
pnpm dev
```

4. **Open your browser** and navigate to [http://localhost:3000](http://localhost:3000)

### Production Build

To run the production build:

```bash
npm run build
npm start
```

## Project Structure

```
fav-app/
├── src/
│   ├── app/
│   │   ├── page.tsx              # Main page component
│   │   ├── layout.tsx            # Root layout
│   │   ├── globals.css           # Global styles
│   │   └── api/
│   │       ├── items/route.ts    # Items API endpoint
│   │       └── categories/route.ts  # Categories API endpoint
│   ├── components/
│   │   ├── item-card.tsx         # Item display card
│   │   ├── categories-dropdown.tsx  # Category filter dropdown
│   │   ├── sorting-dropdown.tsx  # Sorting options dropdown
│   │   └── favorite-toggle.tsx   # Show favorites toggle
│   ├── data/
│   │   └── items.json            # Static items data (15 items)
│   └── helper/
│       └── local-db.ts           # localStorage helpers for favorites
├── public/                        # Static assets
└── [config files]                 # Next.js, TypeScript, Tailwind, ESLint configs
```

## Assumptions

- **Client-Side Storage**: Favorites are stored in browser localStorage, meaning they are device/browser-specific and not synced across devices
- **Static Data**: Items are loaded from a static JSON file (`items.json`) with 15 pre-defined items
- **Modern Browser**: Application requires a modern browser with JavaScript enabled and localStorage support
- **No Authentication**: No user authentication is implemented; favorites are stored anonymously per browser
- **Single Category Selection**: The category filter allows selecting one category at a time (or "All Categories")
- **No Database**: No backend database is used; all data is served from static files and API routes


## Technologies Used

- **Framework**: Next.js 16.0.1
- **UI Library**: React 19.2.0
- **Language**: TypeScript 5.x
- **Styling**: Tailwind CSS 4.x with PostCSS
- **Icons**: Lucide React 0.553.0
- **Linting**: ESLint 9.x with Next.js config
- **Package Manager**: pnpm (or npm/yarn/bun)

## API Endpoints

### GET `/api/items`
Query parameters:
- `name` - Filter by item name (partial match, case-insensitive)
- `category` - Filter by category (comma-separated for multiple)
- `sort` - Sort items (format: `field-order`, e.g., `price-asc`, `rating-desc`)
- `page` - Page number (default: 1)
- `limit` - Items per page (default: 10, max: 100)

### GET `/api/categories`
Returns an array of unique categories from the items dataset.
