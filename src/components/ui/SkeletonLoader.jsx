import React from 'react';
import { cn } from '../../lib/utils';

export function SkeletonLine({ className, width = '100%' }) {
  return <div className={cn('skeleton h-4 rounded-md', className)} style={{ width }} />;
}

export function SkeletonCard({ className }) {
  return (
    <div className={cn('glass p-6 space-y-4', className)}>
      <SkeletonLine width="40%" className="h-5" />
      <SkeletonLine width="70%" />
      <SkeletonLine width="55%" />
      <div className="flex gap-3 mt-4">
        <div className="skeleton w-12 h-12 rounded-2xl" />
        <div className="flex-1 space-y-2">
          <SkeletonLine width="60%" />
          <SkeletonLine width="40%" className="h-3" />
        </div>
      </div>
    </div>
  );
}

export function SkeletonTable({ rows = 5, cols = 4, className }) {
  return (
    <div className={cn('glass p-6 space-y-3', className)}>
      <div className="flex gap-4 mb-4">
        {Array.from({ length: cols }).map((_, i) => <SkeletonLine key={i} width={`${100/cols}%`} className="h-3" />)}
      </div>
      {Array.from({ length: rows }).map((_, i) => (
        <div key={i} className="flex gap-4 py-2">
          {Array.from({ length: cols }).map((_, j) => <SkeletonLine key={j} width={`${100/cols}%`} />)}
        </div>
      ))}
    </div>
  );
}

export function SkeletonDashboard() {
  return (
    <div className="space-y-6">
      <SkeletonCard />
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {[1,2,3].map(i => <div key={i} className="skeleton h-24 rounded-2xl" />)}
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <SkeletonCard />
        <SkeletonCard />
      </div>
    </div>
  );
}
