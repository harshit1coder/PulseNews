import React from 'react';

export default function NewsSkeleton() {
  return (
    <div className="animate-pulse bg-slate-900/60 rounded-2xl border border-slate-800/80 overflow-hidden h-[380px] flex flex-col">
      <div className="h-48 bg-slate-800/60 w-full" />
      <div className="p-5 flex flex-col flex-grow justify-between space-y-3">
        <div className="h-3 bg-slate-800/80 rounded w-1/3" />
        <div className="h-5 bg-slate-800/80 rounded w-full" />
        <div className="h-5 bg-slate-800/80 rounded w-2/3" />
        <div className="h-10 bg-slate-800/40 rounded-xl w-full mt-auto" />
      </div>
    </div>
  );
}