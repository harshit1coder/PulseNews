"use client";

import React, { useState } from "react";
import { X, Bookmark, Trash2, ExternalLink, Sparkles, Search } from "lucide-react";
import { Article } from "@/types/news";

interface BookmarksDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  bookmarks: Article[];
  onRemoveBookmark: (articleUrl: string) => void;
  onClearAll: () => void;
  onSelectArticle: (article: Article) => void;
}

export default function BookmarksDrawer({
  isOpen,
  onClose,
  bookmarks,
  onRemoveBookmark,
  onClearAll,
  onSelectArticle,
}: BookmarksDrawerProps) {
  const [filterQuery, setFilterQuery] = useState("");

  if (!isOpen) return null;

  const filtered = bookmarks.filter(
    (b) =>
      b.title.toLowerCase().includes(filterQuery.toLowerCase()) ||
      b.source.name.toLowerCase().includes(filterQuery.toLowerCase())
  );

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      {/* Backdrop */}
      <div
        onClick={onClose}
        className="fixed inset-0 bg-slate-950/70 backdrop-blur-sm transition-opacity animate-in fade-in duration-200"
      />

      {/* Drawer Panel */}
      <aside className="relative w-full max-w-md bg-slate-900/95 border-l border-white/10 h-full shadow-2xl flex flex-col z-10 animate-in slide-in-from-right duration-300">
        {/* Header */}
        <div className="p-5 border-b border-white/10 flex items-center justify-between bg-slate-900/50">
          <div className="flex items-center gap-2.5">
            <div className="p-2 bg-indigo-500/10 border border-indigo-500/20 rounded-xl text-indigo-400">
              <Bookmark className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-white leading-tight">Saved Articles</h2>
              <p className="text-xs text-slate-400">{bookmarks.length} articles stored locally</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 text-slate-400 hover:text-white rounded-lg hover:bg-white/5 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Filter Input */}
        {bookmarks.length > 0 && (
          <div className="p-4 border-b border-white/10 bg-slate-950/40">
            <div className="relative">
              <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                placeholder="Search saved stories..."
                value={filterQuery}
                onChange={(e) => setFilterQuery(e.target.value)}
                className="w-full bg-slate-900 border border-white/10 rounded-xl pl-9 pr-4 py-2 text-sm text-slate-200 placeholder-slate-500 focus:outline-none focus:border-indigo-500/50"
              />
            </div>
          </div>
        )}

        {/* List Content */}
        <div className="flex-1 overflow-y-auto p-4 space-y-3 custom-scrollbar">
          {filtered.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center p-6 text-slate-500">
              <Sparkles className="w-12 h-12 mb-3 text-slate-700 animate-pulse" />
              <p className="text-sm font-medium text-slate-400">No saved articles found</p>
              <p className="text-xs text-slate-600 max-w-xs mt-1">
                Bookmark interesting news cards while browsing to read them anytime later.
              </p>
            </div>
          ) : (
            filtered.map((article) => (
              <div
                key={article.url}
                className="group relative bg-slate-950/60 border border-white/10 hover:border-indigo-500/30 rounded-xl p-3.5 transition-all duration-200 hover:shadow-lg flex gap-3"
              >
                {article.urlToImage && (
                  <img
                    src={article.urlToImage}
                    alt={article.title}
                    className="w-20 h-20 object-cover rounded-lg shrink-0 bg-slate-800"
                  />
                )}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between text-[11px] text-slate-400 mb-1">
                    <span className="text-indigo-400 font-medium truncate">{article.source.name}</span>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onRemoveBookmark(article.url);
                      }}
                      className="text-slate-500 hover:text-rose-400 p-1 transition-colors"
                      title="Remove Bookmark"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                  <h4
                    onClick={() => onSelectArticle(article)}
                    className="text-xs font-semibold text-slate-200 line-clamp-2 hover:text-cyan-400 cursor-pointer transition-colors leading-snug"
                  >
                    {article.title}
                  </h4>
                  <div className="mt-2 flex items-center justify-between">
                    <span className="text-[10px] text-slate-500">
                      {new Date(article.publishedAt).toLocaleDateString(undefined, {
                        month: "short",
                        day: "numeric",
                      })}
                    </span>
                    <a
                      href={article.url}
                      target="_blank"
                      rel="noreferrer"
                      className="text-[11px] text-slate-400 hover:text-white flex items-center gap-1"
                    >
                      Original <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer Actions */}
        {bookmarks.length > 0 && (
          <div className="p-4 border-t border-white/10 bg-slate-900/80 flex items-center justify-between">
            <button
              onClick={onClearAll}
              className="text-xs text-rose-400 hover:text-rose-300 font-medium transition-colors"
            >
              Clear All Saved
            </button>
            <span className="text-xs text-slate-500">{filtered.length} showing</span>
          </div>
        )}
      </aside>
    </div>
  );
}