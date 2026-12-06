import React from 'react';

export function SubsidiarySkeleton({ count = 6 }: { count?: number }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
      {Array.from({ length: count }).map((_, index) => (
        <div
          key={index}
          className="rounded-2xl bg-white border border-[#E2E8F0] p-6 sm:p-7 shadow-xs flex flex-col justify-between animate-pulse"
        >
          <div>
            <div className="flex items-center justify-between gap-4 mb-6">
              <div className="w-16 h-16 rounded-xl bg-slate-200" />
              <div className="w-20 h-5 rounded-full bg-slate-200" />
            </div>
            <div className="w-3/4 h-6 rounded-md bg-slate-200 mb-3" />
            <div className="w-full h-4 rounded-md bg-slate-200 mb-2" />
            <div className="w-2/3 h-4 rounded-md bg-slate-200 mb-4" />
            <div className="w-1/2 h-4 rounded-md bg-slate-200 mt-3" />
          </div>
          <div className="mt-6 pt-5 border-t border-slate-100 flex items-center justify-between">
            <div className="w-24 h-4 rounded-md bg-slate-200" />
            <div className="w-12 h-3 rounded-md bg-slate-200" />
          </div>
        </div>
      ))}
    </div>
  );
}
