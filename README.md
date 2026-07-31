# 📡 PulseNews

> A modern, real-time news aggregation platform built with **Next.js 16**, **React 19**, and **TypeScript** — delivering breaking stories from across the globe with a sleek, dark-mode-first UI.

![PulseNews Banner](https://img.shields.io/badge/Next.js-16-black?style=for-the-badge&logo=next.js)
![React](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=for-the-badge&logo=typescript)
![TailwindCSS](https://img.shields.io/badge/TailwindCSS-4-06B6D4?style=for-the-badge&logo=tailwindcss)
![NewsAPI](https://img.shields.io/badge/Powered%20by-NewsAPI-orange?style=for-the-badge)

---

## 🌟 Overview

**PulseNews** is a feature-rich news reader that aggregates real-time articles from hundreds of global sources via the [NewsAPI](https://newsapi.org/). It provides an immersive reading experience with infinite scrolling, article bookmarking, live market data, real-time weather, and multiple layout views — all wrapped in a premium dark-mode interface.

---

## ✨ Features

### 📰 Core News Feed
- **Real-time Articles** — Fetches live news from the NewsAPI `/v2/everything` endpoint, sorted by publish date
- **Infinite Scroll** — Uses the `IntersectionObserver` API to seamlessly load more articles as you scroll; loads 12 articles per page
- **Featured Hero Card** — The top article is always displayed as a large, prominent hero card with full image coverage
- **Responsive Grid Layout** — Remaining articles are displayed in an adaptive 1 / 2 / 3 column grid (mobile → tablet → desktop)
- **Skeleton Loaders** — Animated placeholder cards shown while articles are being fetched, preventing layout shift
- **Empty & Error States** — Friendly UI states for no results and network/API failures, with a retry button

### 🔍 Search
- **Full-text Search Bar** — Search across all news sources by keyword; triggers a fresh article fetch automatically
- **Search Context Indicator** — Displays the active search term with a one-click "Clear search" option
- **Trending Tags Ticker** — A scrolling bar of clickable trending topic tags (e.g., AI, Climate, Markets) that instantly populate the search bar

### 🗂️ Category Filtering
Seven built-in categories with distinct icons, rendered as pill buttons:

| Category | Icon |
|---|---|
| All News | 🌐 Globe |
| Tech & AI | 💻 Laptop |
| Business | 💼 Briefcase |
| Science | ⚛️ Atom |
| Health | ❤️ HeartPulse |
| Sports | 🏆 Trophy |
| Entertainment | 🎬 Film |

Selecting a category resets the feed and fetches relevant articles. Active category has a glowing gradient highlight.

### 🪟 Dual View Modes
Switch between two article display layouts:

- **Grid View** (default) — Classic magazine-style layout with a featured hero card and a responsive multi-column grid below
- **Timeline View** — A vertical chronological timeline with a neon glowing center line. Articles alternate sides (left/right on desktop) and each node has a pulsing cyan marker

### 📖 Article Reader Modal
Clicking any article opens an immersive full-screen modal with:
- Full article thumbnail image
- Source name, author, and formatted publish date/time
- Full description and article content preview
- Direct link to the original source (`Read Full Article →`)
- **Bookmark toggle** button within the modal
- Smooth open/close animations with backdrop blur

### 🔖 Bookmarks
- **Save Stories** — Bookmark any article from the news card, timeline card, or article modal with a single click
- **Persistent Storage** — Bookmarks are saved to `localStorage` under the key `pulse_bookmarks`, surviving page refreshes and browser sessions
- **Bookmarks Drawer** — A slide-in side drawer (accessible from the Navbar) lists all saved articles with:
  - Article thumbnail and title
  - One-click article open
  - Individual remove button per article
  - "Clear All" to wipe all bookmarks at once
- **Badge Counter** — The Navbar's "Saved Stories" button shows a live count badge of current bookmarks

### 🧩 Perspectives Matrix (Coverage Matrix)
A dedicated panel below the search/filter area that lets you **compare how different global media streams are framing current stories**:
- Tabs: **All Stream**, **Tech Angle**, **Markets**
- Filters articles by keyword matches in titles (e.g., "AI", "crypto", "market") and source names
- Displays up to 3 top stories per tab in a mini-card grid with source name and headline
- Clicking a card opens the full Article Reader Modal

### 📈 Live Market Ticker (Navbar Top Bar)
A persistent top bar above the Navbar showing:
- **Financial Data** for: BTC, NVDA, ETH, S&P 500, TSLA — with price and % change (color-coded green/red with trend arrows)
- **Refresh Button** — Simulates a price update with subtle ±1% random fluctuation
- **Live Pulse** badge with an animated pinging dot
- **Real-time Local Weather** — Auto-detects user location via browser Geolocation API, fetches temperature from the free [Open-Meteo API](https://open-meteo.com/), and reverse-geocodes the city name via [BigDataCloud API](https://www.bigdatacloud.com/). Falls back to Delhi if location is unavailable

### 🌐 Next.js API Route (Backend Proxy)
The app uses a Next.js Route Handler (`/api/news`) as a secure server-side proxy to the NewsAPI:
- Keeps the `NEWS_API_KEY` secret and out of the browser bundle
- Accepts query parameters: `page`, `category`, `q` (search term)
- Maps category names to search keywords for the `/v2/everything` endpoint
- Filters out removed/broken articles (where title or description equals `[Removed]`)
- Uses Next.js `fetch` caching with `revalidate: 3600` (1 hour) for efficiency

---

## 🛠️ Tech Stack

| Technology | Version | Purpose |
|---|---|---|
| [Next.js](https://nextjs.org/) | 16.2.12 | React framework, App Router, API Routes |
| [React](https://react.dev/) | 19.2.4 | UI library |
| [TypeScript](https://www.typescriptlang.org/) | 5.x | Type safety |
| [Tailwind CSS](https://tailwindcss.com/) | 4.x | Utility-first styling |
| [Lucide React](https://lucide.dev/) | 1.28.0 | Icon library |
| [NewsAPI](https://newsapi.org/) | v2 | News data source |
| [Open-Meteo](https://open-meteo.com/) | — | Free weather API |
| [BigDataCloud](https://www.bigdatacloud.com/) | — | Reverse geocoding API |

---

## 📁 Project Structure

```
PulseNews/
├── src/
│   ├── app/
│   │   ├── api/
│   │   │   └── news/
│   │   │       └── route.ts        # Secure server-side NewsAPI proxy
│   │   ├── globals.css             # Global styles
│   │   ├── layout.tsx              # Root layout with metadata
│   │   └── page.tsx                # Main application page (all state & logic)
│   ├── components/
│   │   ├── AmbientBackground.tsx   # Animated gradient background
│   │   ├── ArticleModal.tsx        # Full-screen article reader modal
│   │   ├── BookmarksDrawer.tsx     # Slide-in saved articles drawer
│   │   ├── CategoryFilter.tsx      # Category pill filter buttons
│   │   ├── CoverageMatrix.tsx      # Perspectives matrix panel
│   │   ├── FeaturedCard.tsx        # Hero card for the top article
│   │   ├── MarketTicker.tsx        # Live market data + weather bar
│   │   ├── Navbar.tsx              # Top navigation bar
│   │   ├── NewsCard.tsx            # Standard article card
│   │   ├── NewsSkeleton.tsx        # Loading placeholder card
│   │   ├── ReadingProgressBar.tsx  # Reading progress indicator
│   │   ├── SearchBar.tsx           # Keyword search input
│   │   ├── TimelineView.tsx        # Chronological timeline layout
│   │   └── TrendingTags.tsx        # Scrolling trending topics ticker
│   └── types/
│       └── news.ts                 # TypeScript interfaces (Article, NewsResponse)
├── .env.local                      # Environment variables (NEWS_API_KEY)
├── next.config.ts                  # Next.js configuration
├── tailwind.config.ts              # Tailwind configuration
└── package.json
```

---

## 🚀 Getting Started

### Prerequisites

- **Node.js** 18.x or later
- A free [NewsAPI](https://newsapi.org/register) API key

### 1. Clone the Repository

```bash
git clone https://github.com/your-username/PulseNews.git
cd PulseNews
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Configure Environment Variables

Create a `.env.local` file in the root directory:

```env
NEWS_API_KEY=your_newsapi_key_here
```

> **Note:** Never commit your `.env.local` file. It is already listed in `.gitignore`.

### 4. Run the Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### 5. Build for Production

```bash
npm run build
npm run start
```

---

## 📜 Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start the development server with hot reload |
| `npm run build` | Build the optimized production bundle |
| `npm run start` | Start the production server |
| `npm run lint` | Run ESLint for code quality checks |

---

## 🔧 Environment Variables

| Variable | Required | Description |
|---|---|---|
| `NEWS_API_KEY` | ✅ Yes | Your API key from [newsapi.org](https://newsapi.org/) |

---

## ⚠️ Notes & Limitations

- **NewsAPI Free Tier**: The free developer plan only allows requests from `localhost`. To deploy to production, a paid NewsAPI plan is required, or you must switch to an alternative news API.
- **Weather & Geocoding**: Location and weather data are fetched client-side using free, no-auth APIs (Open-Meteo and BigDataCloud). These services have generous rate limits for personal/hobby projects.
- **Market Data**: The financial ticker currently uses static seed data with simulated price fluctuations on refresh. Integrating a real-time finance API (e.g., Alpha Vantage) is a potential future enhancement.

---

## 🚢 Deployment

The easiest way to deploy PulseNews is via [Vercel](https://vercel.com/):

1. Push your repository to GitHub
2. Import the project on [vercel.com/new](https://vercel.com/new)
3. Add `NEWS_API_KEY` as an Environment Variable in the Vercel project settings
4. Deploy!

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new)

---

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

---

<p align="center">
  Built with ❤️ using <strong>Next.js</strong> & <strong>NewsAPI</strong>
</p>
