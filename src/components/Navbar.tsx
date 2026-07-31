"use client";

import React from "react";
import { Activity, Bookmark } from "lucide-react";

interface NavbarProps {
  onOpenBookmarks?: () => void;
  bookmarkCount?: number;
}

export default function Navbar({ onOpenBookmarks, bookmarkCount = 0 }: NavbarProps) {
  return (
    <header className="w-full bg-slate-950/80 backdrop-blur-md border-b border-white/10 sticky top-0 z-30 px-4 sm:px-8 py-3 transition-all">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* Brand Logo */}
        <div className="flex items-center gap-3 cursor-pointer group">
          <div className="p-2 bg-gradient-to-tr from-indigo-600 to-cyan-500 rounded-xl shadow-lg shadow-cyan-500/20 group-hover:scale-105 transition-transform duration-200">
            <Activity className="w-5 h-5 text-white" />
          </div>
          <div className="flex flex-col">
            <span className="text-xl font-extrabold tracking-tight text-white flex items-center gap-1">
              Pulse<span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-indigo-400">News</span>
            </span>
          </div>
        </div>

        {/* Action Controls */}
        <div className="flex items-center gap-3">
          {onOpenBookmarks && (
            <button
              onClick={onOpenBookmarks}
              className="relative p-2.5 bg-slate-900 border border-white/10 hover:border-indigo-500/40 rounded-xl text-slate-300 hover:text-white transition-all duration-200 flex items-center gap-2 text-xs font-medium"
            >
              <Bookmark className="w-4 h-4 text-indigo-400" />
              <span className="hidden sm:inline">Saved Stories</span>
              {bookmarkCount > 0 && (
                <span className="bg-indigo-500 text-white text-[10px] font-bold rounded-full w-5 h-5 flex items-center justify-center">
                  {bookmarkCount}
                </span>
              )}
            </button>
          )}

          <div className="flex items-center gap-2 px-3 py-1.5 bg-slate-900 border border-emerald-500/30 rounded-full text-emerald-400 text-xs font-semibold shadow-inner">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span className="hidden sm:inline">Real-time Feed</span>
          </div>
        </div>
      </div>
    </header>
  );
}