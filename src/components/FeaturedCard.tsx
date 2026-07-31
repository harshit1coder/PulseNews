import React from 'react';
import { Article } from '@/types/news';
import { ExternalLink, Calendar, Flame, Sparkles } from 'lucide-react';

interface FeaturedCardProps {
  article: Article;
}

export default function FeaturedCard({ article }: FeaturedCardProps) {
  const formattedDate = new Date(article.publishedAt).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });

  const fallbackImage = 'https://images.unsplash.com/photo-1504711434969-e33886168f5c?q=80&w=1000&auto=format&fit=crop';

  return (
    <div className="relative group mb-10 rounded-3xl p-0.5 bg-gradient-to-r from-indigo-500 via-purple-500 to-cyan-500 shadow-2xl shadow-indigo-500/10">
      <div className="bg-slate-900 rounded-[23px] overflow-hidden grid grid-cols-1 lg:grid-cols-12 gap-0">
        
        {/* Large Image Container */}
        <div className="lg:col-span-7 relative h-64 sm:h-80 lg:h-full min-h-[280px] bg-slate-950">
          <img
            src={article.urlToImage || fallbackImage}
            alt={article.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
            onError={(e) => {
              (e.target as HTMLImageElement).src = fallbackImage;
            }}
          />
          <div className="absolute top-4 left-4 flex items-center gap-2">
            <span className="flex items-center gap-1.5 px-3 py-1 bg-red-600/90 text-white font-bold text-xs rounded-full backdrop-blur-md shadow-lg animate-pulse">
              <Flame className="w-3.5 h-3.5" />
              BREAKING
            </span>
            <span className="px-3 py-1 bg-slate-900/90 text-indigo-400 font-semibold text-xs rounded-full backdrop-blur-md border border-slate-700/50">
              {article.source.name}
            </span>
          </div>
        </div>

        {/* Content Side */}
        <div className="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 text-xs text-slate-400 mb-3">
              <Calendar className="w-3.5 h-3.5 text-indigo-400" />
              <span>{formattedDate}</span>
              {article.author && <span>• By {article.author}</span>}
            </div>

            <h2 className="text-xl sm:text-2xl font-black text-white group-hover:text-indigo-400 transition-colors leading-tight mb-4">
              {article.title}
            </h2>

            <p className="text-slate-400 text-sm line-clamp-4 leading-relaxed mb-6">
              {article.description}
            </p>
          </div>

          <a
            href={article.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-indigo-600 hover:bg-indigo-500 text-white font-semibold rounded-2xl transition-all duration-200 shadow-lg shadow-indigo-500/25 group/btn"
          >
            <span>Read Full Featured Story</span>
            <ExternalLink className="w-4 h-4 group-hover/btn:translate-x-0.5 transition-transform" />
          </a>
        </div>

      </div>
    </div>
  );
}