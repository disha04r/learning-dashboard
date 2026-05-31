"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Code2, Server, FileCode, Webhook, Layers, Database,
  Globe, Cpu, Paintbrush, BookOpen, X, CheckCircle2, Circle,
  LucideIcon,
} from "lucide-react";
import { BentoCard } from "@/components/ui/BentoCard";
import { AnimatedProgressBar } from "@/components/ui/AnimatedProgressBar";
import { EmptyState } from "@/components/ui/EmptyState";
import type { Course } from "@/types";

const iconMap: Record<string, LucideIcon> = {
  Code2, Server, FileCode, Webhook, Layers, Database,
  Globe, Cpu, Paintbrush, BookOpen,
};

const gradients = [
  "from-violet-500/20 to-cyan-500/5",
  "from-emerald-500/20 to-violet-500/5",
  "from-amber-500/20 to-rose-500/5",
  "from-cyan-500/20 to-emerald-500/5",
];

const accentColors = [
  { text: "text-accent-violet", glow: "rgba(139,92,246,0.4)" },
  { text: "text-accent-emerald", glow: "rgba(16,185,129,0.4)" },
  { text: "text-accent-amber", glow: "rgba(245,158,11,0.4)" },
  { text: "text-accent-cyan", glow: "rgba(0,212,255,0.4)" },
];

// Mock modules per course for the drawer
const mockModules: Record<string, { label: string; done: boolean }[]> = {
  default: [
    { label: "Introduction & Setup", done: true },
    { label: "Core Concepts", done: true },
    { label: "Advanced Patterns", done: false },
    { label: "Testing & Best Practices", done: false },
    { label: "Final Project", done: false },
  ],
};

interface CourseCardGridProps {
  courses: Course[];
  usingFallback: boolean;
}

export function CourseCardGrid({ courses, usingFallback }: CourseCardGridProps) {
  const [selected, setSelected] = useState<Course | null>(null);

  if (courses.length === 0) return <EmptyState />;

  return (
    <section aria-label="Active courses">
      {usingFallback && (
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-xs text-white/30 font-mono mb-3 px-1"
        >
          ⚡ Demo data — connect Supabase to load real courses
        </motion.p>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {courses.map((course, i) => {
          const Icon = iconMap[course.icon_name] ?? BookOpen;
          const gradient = gradients[i % gradients.length];
          const accent = accentColors[i % accentColors.length];

          return (
            <BentoCard key={course.id} glowColor="none" index={2 + i} fullHeight>
              <div className={`absolute inset-0 bg-gradient-to-br ${gradient} pointer-events-none`} aria-hidden="true" />
              <button
                onClick={() => setSelected(course)}
                className="relative z-10 p-5 h-full w-full flex flex-col gap-4 text-left"
              >
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
                    style={{ background: "rgba(255,255,255,0.06)" }}>
                    <Icon className={`w-5 h-5 ${accent.text}`} aria-hidden="true" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-display font-semibold text-white text-sm leading-tight line-clamp-2">
                      {course.title}
                    </h3>
                    <p className="text-xs text-white/40 mt-1 font-mono">{course.progress}% complete</p>
                  </div>
                </div>
                <div className="mt-auto">
                  <AnimatedProgressBar value={course.progress} accentColor={accent.glow} delay={0.3 + i * 0.1} />
                </div>
              </button>
            </BentoCard>
          );
        })}
      </div>

      {/* Course Detail Drawer */}
      <AnimatePresence>
        {selected && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelected(null)}
              className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40"
            />
            <motion.aside
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
              className="fixed right-0 top-0 h-full w-full max-w-sm bg-bg-elevated border-l border-bg-border z-50 flex flex-col"
              aria-label="Course detail"
            >
              {/* Header */}
              <div className="flex items-start justify-between p-6 border-b border-bg-border">
                <div>
                  <h2 className="font-display font-bold text-white text-lg leading-tight">{selected.title}</h2>
                  <p className="text-white/40 text-sm mt-1">{selected.progress}% Complete</p>
                </div>
                <button
                  onClick={() => setSelected(null)}
                  className="w-8 h-8 rounded-lg bg-bg-surface flex items-center justify-center text-white/40 hover:text-white transition-colors"
                >
                  <X size={16} />
                </button>
              </div>

              {/* Progress */}
              <div className="p-6 border-b border-bg-border">
                <p className="text-xs text-white/40 font-mono mb-3 uppercase tracking-widest">Progress</p>
                <AnimatedProgressBar value={selected.progress} accentColor="rgba(139,92,246,0.6)" delay={0.1} />
              </div>

              {/* Modules */}
              <div className="flex-1 overflow-y-auto p-6">
                <p className="text-xs text-white/40 font-mono mb-4 uppercase tracking-widest">Modules</p>
                <ul className="space-y-3">
                  {(mockModules[selected.id] ?? mockModules.default).map((mod, i) => (
                    <motion.li
                      key={i}
                      initial={{ opacity: 0, x: 12 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.1 + i * 0.06, type: "spring", stiffness: 300, damping: 24 }}
                      className="flex items-center gap-3"
                    >
                      {mod.done
                        ? <CheckCircle2 size={16} className="text-accent-emerald shrink-0" />
                        : <Circle size={16} className="text-white/20 shrink-0" />
                      }
                      <span className={`text-sm ${mod.done ? "text-white/70 line-through" : "text-white"}`}>
                        {mod.label}
                      </span>
                    </motion.li>
                  ))}
                </ul>
              </div>

              {/* CTA */}
              <div className="p-6 border-t border-bg-border">
                <button className="w-full py-3 rounded-xl bg-accent-violet/15 hover:bg-accent-violet/25 text-accent-violet font-medium text-sm transition-colors border border-accent-violet/20">
                  Continue Course →
                </button>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </section>
  );
}
