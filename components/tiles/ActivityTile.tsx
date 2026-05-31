"use client";

import { motion } from "framer-motion";
import { Activity } from "lucide-react";
import { BentoCard } from "@/components/ui/BentoCard";
import type { ActivityDay } from "@/types";

const WEEKS = 12;
const DAYS = 7;

function getColor(count: number): string {
  if (count === 0) return "rgba(255,255,255,0.05)";
  if (count === 1) return "rgba(0,212,255,0.2)";
  if (count === 2) return "rgba(0,212,255,0.4)";
  if (count === 3) return "rgba(0,212,255,0.6)";
  return "rgba(0,212,255,0.85)";
}

interface ActivityTileProps {
  activityData: ActivityDay[];
}

export function ActivityTile({ activityData }: ActivityTileProps) {
  const grid: ActivityDay[][] = [];
  for (let w = 0; w < WEEKS; w++) {
    const week: ActivityDay[] = [];
    for (let d = 0; d < DAYS; d++) {
      week.push(activityData[w * DAYS + d] ?? { count: 0, date: "" });
    }
    grid.push(week);
  }

  const totalSessions = activityData.filter((d) => d.count > 0).length;

  return (
    <BentoCard glowColor="emerald" index={6} fullHeight>
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ background: "radial-gradient(ellipse 60% 40% at 80% 80%, rgba(16,185,129,0.08) 0%, transparent 60%)" }}
        aria-hidden="true"
      />
      <div className="relative z-10 p-5 h-full flex flex-col gap-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Activity className="w-4 h-4 text-accent-emerald" aria-hidden="true" />
            <h2 className="font-display font-semibold text-white/80 text-sm">Activity</h2>
          </div>
          <span className="font-mono text-xs text-white/40">{totalSessions} active days</span>
        </div>

        <div className="flex gap-1 flex-1 items-end" aria-label="Learning activity graph">
          {grid.map((week, wi) => (
            <div key={wi} className="flex flex-col gap-1 flex-1">
              {week.map((day, di) => (
                <motion.div
                  key={`${wi}-${di}`}
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{
                    delay: 0.4 + (wi * DAYS + di) * 0.003,
                    type: "spring",
                    stiffness: 400,
                    damping: 20,
                  }}
                  title={`${day.date}: ${day.count} session${day.count !== 1 ? "s" : ""}`}
                  className="aspect-square rounded-sm cursor-default"
                  style={{ background: getColor(day.count) }}
                />
              ))}
            </div>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <span className="text-[10px] text-white/30">Less</span>
          {[0, 1, 2, 3, 4].map((level) => (
            <div key={level} className="w-3 h-3 rounded-sm" style={{ background: getColor(level) }} aria-hidden="true" />
          ))}
          <span className="text-[10px] text-white/30">More</span>
        </div>
      </div>
    </BentoCard>
  );
}
