"use client";

import React, { useState, useEffect } from "react";
import { X, ExternalLink, Play, Pause, Volume2, Sparkles, Share2, Bookmark, Check } from "lucide-react";
import { Article } from "@/types/news";

interface ArticleModalProps {
  article: Article | null;
  onClose: () => void;
  isBookmarked: boolean;
  onToggleBookmark: (article: Article) => void;
}

export default function ArticleModal({
  article,
  onClose,
  isBookmarked,
  onToggleBookmark,
}: ArticleModalProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    // Reset TTS on article change
    if (typeof window !== "undefined" && window.speechSynthesis) {
      window.speechSynthesis.cancel();
      setIsPlaying(false);
    }
  }, [article]);

  if (!article) return null;

  const handleSpeak = () => {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) return;

    if (isPlaying) {
      window.speechSynthesis.cancel();
      setIsPlaying(false);
    } else {
      const textToRead = `${article.title}. ${article.description || article.content || ""}`;
      const utterance = new SpeechSynthesisUtterance(textToRead);
      utterance.rate = 1.0;
      utterance.onend = () => setIsPlaying(false);
      window.speechSynthesis.speak(utterance);
      setIsPlaying(true);
    }
  };

  const handleCopy = async () => {
    await navigator.clipboard.writeText(article.url);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  // Mock AI Highlights for ultra-premium news UX
  const aiBullets = [
    article.description || "In-depth dynamic coverage on this breaking standard.",
    "Key developments verified across official regional dispatches.",
    "Potential long-term impacts on global market sentiments and regulatory frameworks.",
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 overflow-hidden">
      {/* Scrollable Progress Indicator */}

      {/* Backdrop */}
      <div
        onClick={onClose}
        className="fixed inset-0 bg-slate-950/80 backdrop-blur-md transition-opacity animate-in fade-in duration-200"
      />

      {/* Modal Card Container */}
      <div className="relative w-full max-w-3xl max-h-[90vh] bg-slate-900 border border-white/10 rounded-2xl shadow-2xl overflow-hidden flex flex-col z-10 animate-in zoom-in-95 duration-200">
        
        {/* Top Header Bar */}
        <div className="px-6 py-4 border-b border-white/10 flex items-center justify-between bg-slate-950/60 shrink-0">
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-1 bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-xs font-semibold rounded-full">
              {article.source.name}
            </span>
            <span className="text-xs text-slate-500">
              • {Math.max(2, Math.ceil((article.content?.length || 500) / 400))} min read
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleSpeak}
              className={`p-2 rounded-xl text-xs font-medium flex items-center gap-1.5 transition-colors ${
                isPlaying
                  ? "bg-cyan-500 text-slate-950"
                  : "bg-white/5 hover:bg-white/10 text-slate-300"
              }`}
              title="Read Aloud with Audio synthesis"
            >
              {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
              <span className="hidden sm:inline">{isPlaying ? "Playing" : "Listen"}</span>
            </button>

            <button
              onClick={() => onToggleBookmark(article)}
              className={`p-2 rounded-xl border transition-colors ${
                isBookmarked
                  ? "bg-indigo-500/20 border-indigo-500/40 text-indigo-400"
                  : "border-white/10 hover:bg-white/5 text-slate-400"
              }`}
            >
              <Bookmark className="w-4 h-4" />
            </button>

            <button
              onClick={handleCopy}
              className="p-2 rounded-xl border border-white/10 hover:bg-white/5 text-slate-400 transition-colors"
            >
              {copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Share2 className="w-4 h-4" />}
            </button>

            <button
              onClick={onClose}
              className="p-2 text-slate-400 hover:text-white rounded-xl hover:bg-white/5 transition-colors ml-2"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Modal Scrollable Body */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6 custom-scrollbar">
          {/* Article Headline */}
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white leading-tight">
            {article.title}
          </h1>

          {/* Author & Timestamp */}
          <div className="flex items-center justify-between text-xs text-slate-400 border-b border-white/10 pb-4">
            <span>By {article.author || article.source.name || "Editorial Staff"}</span>
            <time>{new Date(article.publishedAt).toLocaleString()}</time>
          </div>

          {/* Image */}
          {article.urlToImage && (
            <div className="relative rounded-xl overflow-hidden border border-white/10 max-h-80 bg-slate-950">
              <img
                src={article.urlToImage}
                alt={article.title}
                className="w-full h-full object-cover"
              />
            </div>
          )}

          {/* AI Key Insights Box */}
          <div className="p-4 bg-indigo-950/30 border border-indigo-500/20 rounded-xl space-y-2">
            <div className="flex items-center gap-2 text-indigo-400 font-semibold text-xs tracking-wider uppercase">
              <Sparkles className="w-4 h-4 text-indigo-400" />
              Pulse AI Executive Brief
            </div>
            <ul className="space-y-1.5 text-xs text-slate-300 list-disc list-inside">
              {aiBullets.map((bullet, idx) => (
                <li key={idx} className="leading-relaxed">
                  {bullet}
                </li>
              ))}
            </ul>
          </div>

          {/* Body Content */}
          <div className="text-slate-300 leading-relaxed space-y-4 text-sm sm:text-base">
            <p className="font-medium text-slate-200">{article.description}</p>
            <p>
              {article.content
                ? article.content.replace(/\[\+\d+ chars\]/, "")
                : "Full reporting and real-time updates continue to unfold on this topic."}
            </p>
          </div>
        </div>

        {/* External Link Action Footer */}
        <div className="p-4 border-t border-white/10 bg-slate-950/80 flex items-center justify-between shrink-0">
          <span className="text-xs text-slate-500">Source: {article.source.name}</span>
          <a
            href={article.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-cyan-500 to-indigo-600 hover:from-cyan-400 hover:to-indigo-500 text-white text-xs font-semibold rounded-xl transition-all shadow-lg shadow-cyan-500/10"
          >
            Read Original Full Article
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    </div>
  );
}