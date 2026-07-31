'use client';

import { useState, useEffect, useRef, useCallback } from 'react';
import Navbar from '@/components/Navbar';
import CategoryFilter from '@/components/CategoryFilter';
import SearchBar from '@/components/SearchBar';
import TrendingTags from '@/components/TrendingTags';
import FeaturedCard from '@/components/FeaturedCard';
import NewsCard from '@/components/NewsCard';
import NewsSkeleton from '@/components/NewsSkeleton';
import ArticleModal from '@/components/ArticleModal';
import BookmarksDrawer from '@/components/BookmarksDrawer';
import TimelineView from '@/components/TimelineView';
import CoverageMatrix from '@/components/CoverageMatrix';

import { Article } from '@/types/news';
import { Loader2, AlertCircle, CheckCircle2, LayoutGrid, GitCommit } from 'lucide-react';

export default function Home() {
  const [articles, setArticles] = useState<Article[]>([]);
  const [category, setCategory] = useState<string>('general');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(true);
  const [loadingMore, setLoadingMore] = useState<boolean>(false);
  const [hasMore, setHasMore] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  // Feature States
  const [selectedArticle, setSelectedArticle] = useState<Article | null>(null);
  const [bookmarks, setBookmarks] = useState<Article[]>([]);
  const [isBookmarksOpen, setIsBookmarksOpen] = useState<boolean>(false);
  const [viewMode, setViewMode] = useState<'grid' | 'timeline'>('grid');

  const pageRef = useRef<number>(1);
  const loadingRef = useRef<boolean>(false);
  const hasMoreRef = useRef<boolean>(true);
  const observer = useRef<IntersectionObserver | null>(null);

  // Load Saved Bookmarks from localStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem('pulse_bookmarks');
    if (saved) {
      try {
        setBookmarks(JSON.parse(saved));
      } catch (e) {
        console.error('Failed to load bookmarks', e);
      }
    }
  }, []);

  // Bookmark Toggle Function
  const toggleBookmark = (article: Article) => {
    setBookmarks((prev) => {
      const exists = prev.some((b) => b.url === article.url);
      const updated = exists
        ? prev.filter((b) => b.url !== article.url)
        : [...prev, article];
      localStorage.setItem('pulse_bookmarks', JSON.stringify(updated));
      return updated;
    });
  };

  // Core fetch function
  const fetchArticles = async (pageNum: number, isReset = false) => {
    if (loadingRef.current) return;
    loadingRef.current = true;

    if (isReset) {
      setLoading(true);
    } else {
      setLoadingMore(true);
    }
    setError(null);

    try {
      const params = new URLSearchParams();
      params.append('page', pageNum.toString());

      if (searchQuery) {
        params.append('q', searchQuery);
      } else {
        params.append('category', category);
      }

      const res = await fetch(`/api/news?${params.toString()}`);
      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || 'Failed to fetch news');
      }

      const newArticles = data.articles || [];

      if (isReset) {
        setArticles(newArticles);
      } else {
        setArticles((prev) => [...prev, ...newArticles]);
      }

      const canLoadMore = newArticles.length > 0;
      setHasMore(canLoadMore);
      hasMoreRef.current = canLoadMore;
      pageRef.current = pageNum;
    } catch (err: any) {
      setError(err.message || 'Something went wrong');
    } finally {
      setLoading(false);
      setLoadingMore(false);
      loadingRef.current = false;
    }
  };

  // Fetch Page 1 when category or search changes
  useEffect(() => {
    pageRef.current = 1;
    hasMoreRef.current = true;
    setHasMore(true);
    fetchArticles(1, true);
  }, [category, searchQuery]);

  // Callback Ref attached directly to the scroll-detector element
  const observerTargetRef = useCallback(
    (node: HTMLDivElement | null) => {
      if (loading) return;
      if (observer.current) observer.current.disconnect();

      observer.current = new IntersectionObserver((entries) => {
        if (entries[0].isIntersecting && hasMoreRef.current && !loadingRef.current) {
          const nextPage = pageRef.current + 1;
          fetchArticles(nextPage, false);
        }
      });

      if (node) observer.current.observe(node);
    },
    [loading, category, searchQuery]
  );

  const handleCategorySelect = (cat: string) => {
    setSearchQuery('');
    setCategory(cat);
  };

  const handleSearch = (query: string) => {
    setSearchQuery(query);
  };

  const bookmarkedUrls = bookmarks.map((b) => b.url);

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 flex flex-col font-sans relative">
      {/* Navbar */}
      <Navbar
        onOpenBookmarks={() => setIsBookmarksOpen(true)}
        bookmarkCount={bookmarks.length}
      />

      <main className="flex-grow max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full">
        {/* Header Hero Section */}
        <div className="text-center mb-8 space-y-3">
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white">
            Stay Informed with <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-cyan-400">PulseNews</span>
          </h1>
          <p className="text-zinc-400 max-w-xl mx-auto text-sm sm:text-base">
            Discover breaking news, explore tech trends, and stay updated on world events.
          </p>
        </div>

        {/* Search Bar */}
        <SearchBar onSearch={handleSearch} />

        {/* Trending Tags Ticker */}
        <div className="mt-4">
          <TrendingTags onSelectTag={handleSearch} />
        </div>

        {/* Category Filter Pills & View Switcher */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 my-6">
          {!searchQuery && (
            <CategoryFilter selectedCategory={category} onSelectCategory={handleCategorySelect} />
          )}

          {/* View Toggle Button */}
          <div className="flex items-center gap-1 bg-zinc-900 border border-zinc-800 p-1 rounded-xl text-xs ml-auto shrink-0">
            <button
              onClick={() => setViewMode('grid')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg font-semibold transition-all ${
                viewMode === 'grid'
                  ? 'bg-emerald-500 text-zinc-950 shadow-md shadow-emerald-500/20'
                  : 'text-zinc-400 hover:text-zinc-200'
              }`}
            >
              <LayoutGrid className="w-3.5 h-3.5" />
              Grid
            </button>
            <button
              onClick={() => setViewMode('timeline')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg font-semibold transition-all ${
                viewMode === 'timeline'
                  ? 'bg-emerald-500 text-zinc-950 shadow-md shadow-emerald-500/20'
                  : 'text-zinc-400 hover:text-zinc-200'
              }`}
            >
              <GitCommit className="w-3.5 h-3.5" />
              Timeline
            </button>
          </div>
        </div>

        {/* Search Context Indicator */}
        {searchQuery && (
          <div className="flex items-center justify-between my-6 px-1">
            <p className="text-sm text-zinc-400">
              Showing search results for: <span className="text-emerald-400 font-semibold">"{searchQuery}"</span>
            </p>
            <button
              onClick={() => setSearchQuery('')}
              className="text-xs text-emerald-400 hover:underline"
            >
              Clear search
            </button>
          </div>
        )}

        {/* Coverage Perspectives Matrix */}
        {!loading && !error && articles.length > 3 && (
          <CoverageMatrix articles={articles} onSelectArticle={(a) => setSelectedArticle(a)} />
        )}

        {/* Skeleton Loader */}
        {loading && (
          <div className="my-8">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {Array.from({ length: 6 }).map((_, i) => (
                <NewsSkeleton key={i} />
              ))}
            </div>
          </div>
        )}

        {/* Error State */}
        {!loading && error && (
          <div className="flex flex-col items-center justify-center min-h-[300px] text-center p-6 bg-zinc-900/50 rounded-2xl border border-rose-900/30 my-8">
            <AlertCircle className="w-12 h-12 text-rose-500 mb-3" />
            <h3 className="text-lg font-semibold text-zinc-200">Failed to load articles</h3>
            <p className="text-sm text-zinc-400 mt-1 max-w-md">{error}</p>
            <button
              onClick={() => fetchArticles(1, true)}
              className="mt-4 px-4 py-2 bg-emerald-600 hover:bg-emerald-500 rounded-xl text-sm font-medium transition"
            >
              Try Again
            </button>
          </div>
        )}

        {/* Empty State */}
        {!loading && !error && articles.length === 0 && (
          <div className="text-center py-20 text-zinc-400">
            <p className="text-lg">No news found for this topic.</p>
            <p className="text-sm text-zinc-500 mt-1">Try searching for something else or pick a category above.</p>
          </div>
        )}

        {/* News Feed Content */}
        {!loading && articles.length > 0 && (
          <>
            {viewMode === 'timeline' ? (
              <TimelineView
                articles={articles}
                onSelectArticle={(article) => setSelectedArticle(article)}
                onToggleBookmark={toggleBookmark}
                bookmarkedUrls={bookmarkedUrls}
              />
            ) : (
              <>
                {/* Top #1 Article - Featured Hero Card */}
                {articles[0] && (
                  <div onClick={() => setSelectedArticle(articles[0])} className="cursor-pointer">
                    <FeaturedCard article={articles[0]} />
                  </div>
                )}

                {/* Remaining Articles Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 my-6">
                  {articles.slice(1).map((article, idx) => (
                    <NewsCard
                      key={`${article.url}-${idx}`}
                      article={article}
                      onSelectArticle={(a) => setSelectedArticle(a)}
                      isBookmarked={bookmarkedUrls.includes(article.url)}
                      onToggleBookmark={toggleBookmark}
                    />
                  ))}
                </div>
              </>
            )}

            {/* Scroll Detector / Infinite Scroll Sentinel */}
            <div ref={observerTargetRef} className="h-20 flex justify-center items-center my-6">
              {loadingMore && (
                <div className="flex items-center gap-2 text-zinc-400 text-sm bg-zinc-900/80 px-4 py-2 rounded-full border border-zinc-800 shadow-md">
                  <Loader2 className="w-4 h-4 text-emerald-400 animate-spin" />
                  <span>Loading more stories...</span>
                </div>
              )}
              {!hasMore && !loadingMore && (
                <div className="flex items-center gap-2 text-zinc-500 text-xs bg-zinc-900/40 px-4 py-2 rounded-full border border-zinc-800/50">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                  <span>You've reached the end of the news feed!</span>
                </div>
              )}
            </div>
          </>
        )}
      </main>

      {/* Bookmarks Drawer */}
      <BookmarksDrawer
        isOpen={isBookmarksOpen}
        onClose={() => setIsBookmarksOpen(false)}
        bookmarks={bookmarks}
        onRemoveBookmark={(url) => {
          setBookmarks((prev) => {
            const updated = prev.filter((b) => b.url !== url);
            localStorage.setItem('pulse_bookmarks', JSON.stringify(updated));
            return updated;
          });
        }}
        onClearAll={() => {
          setBookmarks([]);
          localStorage.removeItem('pulse_bookmarks');
        }}
        onSelectArticle={(article) => {
          setSelectedArticle(article);
          setIsBookmarksOpen(false);
        }}
      />

      {/* Article Reader Modal */}
      <ArticleModal
        article={selectedArticle}
        onClose={() => setSelectedArticle(null)}
        isBookmarked={selectedArticle ? bookmarkedUrls.includes(selectedArticle.url) : false}
        onToggleBookmark={toggleBookmark}
      />

      <footer className="border-t border-zinc-800/80 bg-zinc-900/30 py-6 text-center text-xs text-zinc-500">
        © {new Date().getFullYear()} PulseNews. Powered by Next.js & NewsAPI.
      </footer>
    </div>
  );
}