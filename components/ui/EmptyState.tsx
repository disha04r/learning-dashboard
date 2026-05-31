"use client";

import { motion } from "framer-motion";
import { BookOpen } from "lucide-react";

export function EmptyState() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ type: "spring", stiffness: 260, damping: 24 }}
      className="rounded-2xl border border-bg-border bg-bg-surface flex flex-col items-center justify-center py-16 px-8 text-center"
    >
      <div className="w-14 h-14 rounded-2xl bg-accent-violet/10 flex items-center justify-center mb-4">
        <BookOpen className="w-7 h-7 text-accent-violet" />
      </div>
      <h3 className="font-display font-semibold text-white text-lg mb-1">No active courses</h3>
      <p className="text-white/40 text-sm mb-6 max-w-xs">
        You haven't enrolled in any courses yet. Start learning today.
      </p>
      <button className="px-5 py-2.5 rounded-xl bg-accent-violet/15 hover:bg-accent-violet/25 text-accent-violet text-sm font-medium transition-colors border border-accent-violet/20">
        Browse Courses
      </button>
    </motion.div>
  );
}
