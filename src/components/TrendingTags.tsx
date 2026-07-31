import React from 'react';
import { Flame } from 'lucide-react';

const TRENDS = ['AI & Robotics', 'Crypto', 'SpaceX', 'Global Economy', 'Quantum Computing', 'Health Tech'];

interface TrendingProps {
  onSelectTag: (tag: string) => void;
}

export default function TrendingTags({ onSelectTag }: TrendingProps) {
  return (
    <div className="flex items-center gap-2 overflow-x-auto pb-2 mb-6 scrollbar-none text-xs">
      <div className="flex items-center gap-1 font-bold text-amber-400 bg-amber-500/10 border border-amber-500/20 px-3 py-1.5 rounded-full whitespace-nowrap">
        <Flame className="w-3.5 h-3.5 fill-amber-400" />
        <span>Trending:</span>
      </div>
      
      {TRENDS.map((tag) => (
        <button
          key={tag}
          onClick={() => onSelectTag(tag)}
          className="px-3 py-1.5 rounded-full bg-slate-900/80 border border-slate-800 text-slate-300 hover:border-indigo-500/50 hover:text-white hover:bg-slate-800 transition-all whitespace-nowrap"
        >
          #{tag}
        </button>
      ))}
    </div>
  );
}