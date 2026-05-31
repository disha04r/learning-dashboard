"use client";

import { motion } from "framer-motion";
import { TrendingUp, Clock, CheckCircle2, Target } from "lucide-react";
import { BentoCard } from "@/components/ui/BentoCard";
import { AnimatedCounter } from "@/components/ui/AnimatedCounter";
import type { UserProfile } from "@/types";

interface StatsRailProps {
  user: UserProfile;
}

const stats = [
  { label: "Hours this week", value: 12, unit: "hrs", Icon: Clock, color: "text-accent-cyan", bg: "rgba(0,212,255,0.08)", change: "+2.1" },
  { label: "Lessons done", value: 48, unit: "", Icon: CheckCircle2, color: "text-accent-emerald", bg: "rgba(16,185,129,0.08)", change: "+5" },
  { label: "Goals hit", value: 7, unit: "/10", Icon: Target, color: "text-accent-amber", bg: "rgba(245,158,11,0.08)", change: "" },
  { label: "Weekly rank", value: 12, unit: "", prefix: "#", Icon: TrendingUp, color: "text-accent-violet", bg: "rgba(139,92,246,0.08)", change: "↑4" },
];

export function StatsRail({ user }: StatsRailProps) {
  return (
    <BentoCard glowColor="cyan" index={1} fullHeight>
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ background: "radial-gradient(ellipse 80% 50% at 50% 100%, rgba(0,212,255,0.06) 0%, transparent 70%)" }}
        aria-hidden="true"
      />
      <div className="relative z-10 p-5 h-full flex flex-col gap-3">
        <h2 className="font-display font-semibold text-white/80 text-sm uppercase tracking-widest">This Week</h2>
        <div className="flex-1 grid grid-cols-2 gap-3">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.15 + i * 0.07, type: "spring", stiffness: 300, damping: 20 }}
              className="rounded-xl p-3 flex flex-col gap-2"
              style={{ background: stat.bg }}
            >
              <div className="flex items-center justify-between">
                <stat.Icon className={`w-4 h-4 ${stat.color}`} aria-hidden="true" />
                {stat.change && <span className={`text-[10px] font-mono ${stat.color} opacity-70`}>{stat.change}</span>}
              </div>
              <div>
                <div className="flex items-baseline gap-0.5">
                  <AnimatedCounter
                    value={stat.value}
                    prefix={stat.prefix ?? ""}
                    className={`font-display font-bold text-xl ${stat.color}`}
                  />
                  {stat.unit && <span className="text-xs text-white/40">{stat.unit}</span>}
                </div>
                <p className="text-[11px] text-white/40 leading-tight mt-0.5">{stat.label}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </BentoCard>
  );
}
