import React from 'react';

export const LoadingSkeleton = () => {
  return (
    <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden animate-pulse">
      <div className="aspect-4/3 bg-slate-200"></div>
      <div className="p-5 space-y-3">
        <div className="h-3 bg-slate-200 rounded w-1/4"></div>
        <div className="h-4 bg-slate-200 rounded w-3/4"></div>
        <div className="h-3 bg-slate-200 rounded w-full"></div>
        <div className="pt-4 flex gap-2">
          <div className="h-8 bg-slate-200 rounded flex-1"></div>
          <div className="h-8 bg-slate-200 rounded w-8"></div>
        </div>
      </div>
    </div>
  );
};