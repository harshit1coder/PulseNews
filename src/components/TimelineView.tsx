"use client";

import React from "react";
import { Clock, ExternalLink, Sparkles, Bookmark, Share2 } from "lucide-react";
import { Article } from "@/types/news";

interface TimelineViewProps {
  articles: Article[];
  onSelectArticle: (article: Article) => void;
  onToggleBookmark: (article: Article) => void;
  bookmarkedUrls: string[];
}

export default function TimelineView({
  articles,
  onSelectArticle,
  onToggleBookmark,
  bookmarkedUrls,
}: TimelineViewProps) {
  return (
    <div className="relative max-w-4xl mx-auto py-8 px-4">
      {/* Central Neon Line */}
      <div className="absolute left-6 sm:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-cyan-500 via-indigo-500 to-transparent shadow-[0_0_12px_rgba(34,211,238,0.5)]" />

      <div className="space-y-8 relative">
        {articles.map((article, idx) => {
          const isEven = idx % 2 === 0;
          const isBookmarked = bookmarkedUrls.includes(article.url);
          const publishedTime = new Date(article.publishedAt).toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit",
          });

          return (
            <div
              key={article.url + idx}
              className={`relative flex flex-col sm:flex-row items-center gap-6 ${
                isEven ? "sm:flex-row-reverse" : ""
              }`}
            >
              {/* Timeline Node Pulsing Marker */}
              <div className="absolute left-6 sm:left-1/2 -translate-x-1/2 z-10 flex items-center justify-center">
                <div className="w-4 h-4 rounded-full bg-slate-950 border-2 border-cyan-400 shadow-[0_0_10px_rgba(34,211,238,0.8)] relative">
                  <div className="absolute inset-0 rounded-full bg-cyan-400 animate-ping opacity-40" />
                </div>
              </div>

              {/* Story Content Card */}
              <div className="w-full sm:w-[calc(50%-2rem)] pl-12 sm:pl-0">
                <div
                  onClick={() => onSelectArticle(article)}
                  className="group relative bg-slate-900/80 border border-white/10 hover:border-cyan-500/40 rounded-2xl p-4 transition-all duration-300 hover:shadow-xl hover:shadow-cyan-500/10 cursor-pointer overflow-hidden"
                >
                  {/* Top Meta */}
                  <div className="flex items-center justify-between text-xs text-slate-400 mb-2">
                    <span className="flex items-center gap-1 font-mono text-cyan-400">
                      <Clock className="w-3 h-3" />
                      {publishedTime}
                    </span>
                    <span className="font-semibold text-slate-300 bg-white/5 px-2 py-0.5 rounded-md">
                      {article.source.name}
                    </span>
                  </div>

                  {/* Thumbnail Image if available */}
                  {article.urlToImage && (
                    <div className="relative h-36 w-full rounded-xl overflow-hidden mb-3 bg-slate-950">
                      <img
                        src={article.urlToImage}
                        alt={article.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                  )}

                  <h3 className="text-sm font-bold text-white group-hover:text-cyan-300 transition-colors line-clamp-2 leading-snug">
                    {article.title}
                  </h3>

                  <p className="text-xs text-slate-400 line-clamp-2 mt-1.5 leading-relaxed">
                    {article.description}
                  </p>

                  {/* Quick Card Actions */}
                  <div className="mt-4 pt-3 border-t border-white/10 flex items-center justify-between text-xs text-slate-400">
                    <span className="text-[11px] text-indigo-400 font-medium flex items-center gap-1">
                      Read Analysis <ExternalLink className="w-3 h-3" />
                    </span>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onToggleBookmark(article);
                      }}
                      className={`p-1.5 rounded-lg transition-colors ${
                        isBookmarked
                          ? "text-indigo-400 bg-indigo-500/20"
                          : "text-slate-400 hover:text-white hover:bg-white/5"
                      }`}
                    >
                      <Bookmark className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}