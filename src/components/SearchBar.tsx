"use client";

import React, { useState } from "react";
import { Search, X, Sparkles } from "lucide-react";

interface SearchBarProps {
  onSearch: (query: string) => void;
}

export default function SearchBar({ onSearch }: SearchBarProps) {
  const [query, setQuery] = useState("");
  const [isFocused, setIsFocused] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch(query);
  };

  const handleClear = () => {
    setQuery("");
    onSearch("");
  };

  return (
    <form onSubmit={handleSubmit} className="relative max-w-2xl mx-auto my-4 group">
      {/* Ambient Glowing Backlight Ring when Focused */}
      <div
        className={`absolute -inset-0.5 rounded-2xl bg-gradient-to-r from-cyan-500 via-indigo-500 to-purple-500 opacity-20 transition-all duration-300 blur-md ${
          isFocused ? "opacity-70 blur-lg scale-[1.01]" : "group-hover:opacity-40"
        }`}
      />

      {/* Input Box */}
      <div className="relative flex items-center bg-slate-900/90 border border-white/10 rounded-2xl shadow-2xl backdrop-blur-xl px-4 py-3">
        <Search
          className={`w-5 h-5 mr-3 transition-colors ${
            isFocused ? "text-cyan-400 animate-pulse" : "text-slate-400"
          }`}
        />

        <input
          type="text"
          placeholder="Search global news, AI trends, tech, markets..."
          value={query}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          onChange={(e) => {
            setQuery(e.target.value);
            if (e.target.value === "") onSearch("");
          }}
          className="w-full bg-transparent text-sm text-slate-100 placeholder-slate-500 focus:outline-none"
        />

        {query ? (
          <button
            type="button"
            onClick={handleClear}
            className="p-1 text-slate-400 hover:text-white rounded-lg hover:bg-white/10 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        ) : (
          <div className="hidden sm:flex items-center gap-1.5 px-2 py-1 bg-slate-800/80 rounded-lg text-[10px] font-mono text-slate-400 border border-white/5">
            <Sparkles className="w-3 h-3 text-cyan-400" />
            <span>AI Search</span>
          </div>
        )}
      </div>
    </form>
  );
}