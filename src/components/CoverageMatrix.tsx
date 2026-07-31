"use client";

import React, { useState } from "react";
import { Layers, ShieldCheck, TrendingUp, Globe2 } from "lucide-react";
import { Article } from "@/types/news";

interface CoverageMatrixProps {
  articles: Article[];
  onSelectArticle: (article: Article) => void;
}

export default function CoverageMatrix({ articles, onSelectArticle }: CoverageMatrixProps) {
  const [activeTab, setActiveTab] = useState<"all" | "tech" | "finance" | "world">("all");

  const filtered = articles.filter((a) => {
    if (activeTab === "tech") return a.title.toLowerCase().includes("tech") || a.title.toLowerCase().includes("ai") || a.source.name.toLowerCase().includes("wired");
    if (activeTab === "finance") return a.title.toLowerCase().includes("market") || a.title.toLowerCase().includes("crypto") || a.title.toLowerCase().includes("stock");
    if (activeTab === "world") return a.title.toLowerCase().includes("global") || a.title.toLowerCase().includes("china") || a.title.toLowerCase().includes("us");
    return true;
  });

  return (
    <div className="bg-slate-900/60 border border-white/10 rounded-2xl p-5 my-6 backdrop-blur-md">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-4 border-b border-white/10 pb-4">
        <div className="flex items-center gap-2.5">
          <div className="p-2 bg-cyan-500/10 border border-cyan-500/20 rounded-xl text-cyan-400">
            <Layers className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-sm font-bold text-white">Perspectives Matrix</h3>
            <p className="text-xs text-slate-400">Compare story framing across global media streams</p>
          </div>
        </div>

        {/* Tab Controls */}
        <div className="flex items-center gap-1 bg-slate-950 p-1 rounded-xl border border-white/10 text-xs">
          <button
            onClick={() => setActiveTab("all")}
            className={`px-3 py-1.5 rounded-lg font-medium transition-all ${
              activeTab === "all" ? "bg-indigo-600 text-white" : "text-slate-400 hover:text-slate-200"
            }`}
          >
            All Stream
          </button>
          <button
            onClick={() => setActiveTab("tech")}
            className={`px-3 py-1.5 rounded-lg font-medium transition-all ${
              activeTab === "tech" ? "bg-indigo-600 text-white" : "text-slate-400 hover:text-slate-200"
            }`}
          >
            Tech Angle
          </button>
          <button
            onClick={() => setActiveTab("finance")}
            className={`px-3 py-1.5 rounded-lg font-medium transition-all ${
              activeTab === "finance" ? "bg-indigo-600 text-white" : "text-slate-400 hover:text-slate-200"
            }`}
          >
            Markets
          </button>
        </div>
      </div>

      {/* Grid Matrix List */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
        {filtered.slice(0, 3).map((article, idx) => (
          <div
            key={idx}
            onClick={() => onSelectArticle(article)}
            className="p-3.5 bg-slate-950/80 border border-white/10 hover:border-cyan-500/30 rounded-xl cursor-pointer transition-all hover:scale-[1.01]"
          >
            <span className="text-[10px] font-semibold text-cyan-400 uppercase tracking-wider block mb-1">
              {article.source.name}
            </span>
            <h4 className="text-xs font-bold text-slate-200 line-clamp-2 leading-snug">
              {article.title}
            </h4>
          </div>
        ))}
      </div>
    </div>
  );
}