"use client";

import React from "react";
import { Laptop, Briefcase, Film, Trophy, Atom, HeartPulse, Globe } from "lucide-react";

interface CategoryFilterProps {
  selectedCategory: string;
  onSelectCategory: (category: string) => void;
}

const CATEGORIES = [
  { id: "general", name: "All News", icon: Globe },
  { id: "technology", name: "Tech & AI", icon: Laptop },
  { id: "business", name: "Business", icon: Briefcase },
  { id: "science", name: "Science", icon: Atom },
  { id: "health", name: "Health", icon: HeartPulse },
  { id: "sports", name: "Sports", icon: Trophy },
  { id: "entertainment", name: "Entertainment", icon: Film },
];

export default function CategoryFilter({
  selectedCategory,
  onSelectCategory,
}: CategoryFilterProps) {
  return (
    <div className="w-full overflow-x-auto no-scrollbar py-2">
      <div className="flex items-center gap-2 min-w-max">
        {CATEGORIES.map((cat) => {
          const Icon = cat.icon;
          const isActive = selectedCategory === cat.id;

          return (
            <button
              key={cat.id}
              onClick={() => onSelectCategory(cat.id)}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold transition-all duration-200 select-none ${
                isActive
                  ? "bg-gradient-to-r from-indigo-600 to-cyan-500 text-white shadow-[0_0_15px_rgba(34,211,238,0.4)] scale-105"
                  : "bg-slate-900/80 text-slate-400 hover:text-slate-200 hover:bg-slate-800 border border-white/10"
              }`}
            >
              <Icon className={`w-3.5 h-3.5 ${isActive ? "text-white" : "text-slate-400"}`} />
              <span>{cat.name}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}