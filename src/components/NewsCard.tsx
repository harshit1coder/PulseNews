"use client";

import React, { useState, useEffect } from "react";
import { Article } from "@/types/news";
import { Bookmark, Share2, Sparkles, Check } from "lucide-react";

interface NewsCardProps {
  article: Article;
  onSelectArticle?: (article: Article) => void;
  isBookmarked?: boolean;
  onToggleBookmark?: (article: Article) => void;
}

export default function NewsCard({
  article,
  onSelectArticle,
  isBookmarked: isBookmarkedProp,
  onToggleBookmark,
}: NewsCardProps) {
  const [copied, setCopied] = useState(false);
  const [internalBookmarked, setInternalBookmarked] = useState(false);

  // Sync bookmark state with localStorage automatically
  useEffect(() => {
    if (isBookmarkedProp !== undefined) {
      setInternalBookmarked(isBookmarkedProp);
    } else if (typeof window !== "undefined") {
      const saved = localStorage.getItem("pulse_bookmarks");
      if (saved) {
        try {
          const bookmarks: Article[] = JSON.parse(saved);
          setInternalBookmarked(bookmarks.some((b) => b.url === article.url));
        } catch (e) {}
      }
    }
  }, [isBookmarkedProp, article.url]);

  const isSaved = isBookmarkedProp !== undefined ? isBookmarkedProp : internalBookmarked;

  const handleShare = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (navigator.clipboard) {
      navigator.clipboard.writeText(article.url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleBookmark = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (onToggleBookmark) {
      onToggleBookmark(article);
    } else if (typeof window !== "undefined") {
      const saved = localStorage.getItem("pulse_bookmarks");
      let bookmarks: Article[] = [];
      if (saved) {
        try {
          bookmarks = JSON.parse(saved);
        } catch (e) {}
      }
      const exists = bookmarks.some((b) => b.url === article.url);
      const updated = exists
        ? bookmarks.filter((b) => b.url !== article.url)
        : [...bookmarks, article];

      localStorage.setItem("pulse_bookmarks", JSON.stringify(updated));
      setInternalBookmarked(!exists);
    }
  };

  return (
    <article
      onClick={() => onSelectArticle && onSelectArticle(article)}
      className="group relative bg-zinc-900/80 hover:bg-zinc-900/95 border border-white/10 hover:border-emerald-500/40 rounded-2xl overflow-hidden transition-all duration-300 hover:shadow-[0_0_20px_rgba(16,185,129,0.15)] hover:-translate-y-1 flex flex-col justify-between cursor-pointer"
    >
      {/* Top Image Box */}
      <div className="relative h-48 w-full overflow-hidden bg-zinc-950">
        {article.urlToImage ? (
          <img
            src={article.urlToImage}
            alt={article.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
            loading="lazy"
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center bg-zinc-950 text-zinc-600">
            <Sparkles className="w-8 h-8 mb-1 animate-pulse text-emerald-500/50" />
            <span className="text-xs">Pulse News Exclusive</span>
          </div>
        )}

        {/* Dark Vignette Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/20 to-transparent" />

        {/* Source Badge Pill */}
        <div className="absolute top-3 left-3 z-10">
          <span className="px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-emerald-300 bg-zinc-950/80 backdrop-blur-md border border-emerald-500/30 rounded-full shadow-lg">
            {article.source.name}
          </span>
        </div>
      </div>

      {/* Article Content Body */}
      <div className="p-5 flex-1 flex flex-col justify-between space-y-3">
        <div>
          <h3 className="text-base font-bold text-zinc-100 group-hover:text-emerald-300 transition-colors leading-snug line-clamp-2">
            {article.title}
          </h3>
          <p className="text-xs text-zinc-400 leading-relaxed line-clamp-2 mt-2 font-normal">
            {article.description || "Click to open full article details, AI analysis, and coverage."}
          </p>
        </div>

        {/* Footer Actions: Always Visible Share & Save Buttons */}
        <div className="pt-3 border-t border-white/10 flex items-center justify-between text-xs text-zinc-400">
          <span className="text-[11px] text-zinc-500">
            {new Date(article.publishedAt).toLocaleDateString(undefined, {
              month: "short",
              day: "numeric",
            })}
          </span>

          <div className="flex items-center gap-2">
            {/* Share Button */}
            <button
              onClick={handleShare}
              className="px-2.5 py-1 bg-zinc-800/80 hover:bg-zinc-700 text-zinc-300 hover:text-white rounded-lg transition-colors flex items-center gap-1.5 text-[11px] font-medium border border-white/5"
              title="Copy Article Link"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-400" />
                  <span className="text-emerald-400 font-medium">Copied</span>
                </>
              ) : (
                <>
                  <Share2 className="w-3.5 h-3.5 text-zinc-400" />
                  <span>Share</span>
                </>
              )}
            </button>

            {/* Save Button */}
            <button
              onClick={handleBookmark}
              className={`px-2.5 py-1 rounded-lg transition-colors flex items-center gap-1.5 text-[11px] font-medium border ${
                isSaved
                  ? "bg-emerald-500/20 text-emerald-400 border-emerald-500/40"
                  : "bg-zinc-800/80 hover:bg-zinc-700 text-zinc-300 hover:text-white border-white/5"
              }`}
              title={isSaved ? "Remove Bookmark" : "Save Story"}
            >
              <Bookmark className={`w-3.5 h-3.5 ${isSaved ? "fill-emerald-400 text-emerald-400" : "text-zinc-400"}`} />
              <span>{isSaved ? "Saved" : "Save"}</span>
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}