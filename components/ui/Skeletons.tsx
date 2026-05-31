"use client";

import { motion } from "framer-motion";

function SkeletonBlock({
  className,
  delay = 0,
}: {
  className?: string;
  delay?: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay }}
      className={`skeleton rounded-xl ${className}`}
    />
  );
}

export function CourseSkeleton() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
      {[0, 1, 2, 3].map((i) => (
        <div
          key={i}
          className="rounded-2xl bg-bg-surface border border-bg-border p-5 space-y-4"
        >
          <div className="flex items-start gap-3">
            <SkeletonBlock className="w-10 h-10 shrink-0" delay={i * 0.05} />
            <div className="flex-1 space-y-2">
              <SkeletonBlock className="h-4 w-3/4" delay={i * 0.05 + 0.05} />
              <SkeletonBlock className="h-3 w-1/3" delay={i * 0.05 + 0.1} />
            </div>
          </div>
          <SkeletonBlock className="h-1.5 w-full" delay={i * 0.05 + 0.15} />
        </div>
      ))}
    </div>
  );
}

export function FullPageSkeleton() {
  return (
    <div className="flex min-h-dvh bg-bg-base">
      {/* Sidebar skeleton */}
      <div className="hidden lg:flex flex-col w-[220px] h-dvh bg-bg-surface border-r border-bg-border p-2 gap-2 shrink-0">
        <SkeletonBlock className="h-12 mb-2" />
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <SkeletonBlock key={i} className="h-10" delay={i * 0.04} />
        ))}
      </div>

      <main className="flex-1 p-8 space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          <SkeletonBlock className="lg:col-span-2 h-48" />
          <SkeletonBlock className="h-48" delay={0.1} />
          <div className="lg:col-span-2 grid grid-cols-2 gap-4">
            {[0, 1, 2, 3].map((i) => (
              <SkeletonBlock key={i} className="h-36" delay={0.1 + i * 0.05} />
            ))}
          </div>
          <SkeletonBlock className="h-64" delay={0.3} />
        </div>
      </main>
    </div>
  );
}

export function ActivitySkeleton() {
  return (
    <div className="rounded-2xl bg-bg-surface border border-bg-border p-5 space-y-4 h-full">
      <SkeletonBlock className="h-4 w-24" />
      <div className="flex gap-1 flex-1">
        {Array.from({ length: 12 }).map((_, i) => (
          <div key={i} className="flex flex-col gap-1 flex-1">
            {Array.from({ length: 7 }).map((_, j) => (
              <SkeletonBlock key={j} className="aspect-square rounded-sm" delay={i * 0.02} />
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
