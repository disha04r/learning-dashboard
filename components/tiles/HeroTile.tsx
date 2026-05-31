"use client";

import { motion } from "framer-motion";
import { Flame, ChevronRight, Star } from "lucide-react";
import { BentoCard } from "@/components/ui/BentoCard";
import { AnimatedCounter } from "@/components/ui/AnimatedCounter";
import type { UserProfile } from "@/types";

interface HeroTileProps {
  user: UserProfile;
  greeting: { text: string; emoji: string };
}

export function HeroTile({ user, greeting }: HeroTileProps) {
  const xpPercent = Math.round((user.xp / user.xp_next) * 100);

  return (
    <BentoCard glowColor="violet" index={0} fullHeight>
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 80% 60% at 70% -10%, rgba(139,92,246,0.18) 0%, transparent 60%), radial-gradient(ellipse 60% 50% at -10% 80%, rgba(0,212,255,0.08) 0%, transparent 60%)",
        }}
        aria-hidden="true"
      />
      <div className="absolute top-0 right-0 w-48 h-48 rounded-full pointer-events-none"
        style={{ background: "radial-gradient(circle, rgba(139,92,246,0.1) 0%, transparent 70%)", transform: "translate(20%, -20%)" }}
        aria-hidden="true" />

      <div className="relative z-10 p-6 h-full flex flex-col justify-between gap-6">
        <div className="flex items-start justify-between gap-4">
          <div>
            <motion.p
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1, duration: 0.4 }}
              className="text-white/50 text-sm font-body mb-1"
            >
              {greeting.text} {greeting.emoji}
            </motion.p>
            <motion.h1
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.18, duration: 0.4 }}
              className="font-display text-3xl md:text-4xl font-bold text-white leading-tight"
            >
              {user.name}
            </motion.h1>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.25, type: "spring", stiffness: 300, damping: 20 }}
            className="flex items-center gap-2 px-4 py-2 rounded-xl border shrink-0"
            style={{ background: "rgba(245,158,11,0.1)", borderColor: "rgba(245,158,11,0.25)" }}
          >
            <Flame className="w-5 h-5 text-amber-400 animate-pulse-slow" aria-hidden="true" />
            <div>
              <AnimatedCounter value={user.streak} className="font-display font-bold text-amber-400 text-lg leading-none block" />
              <p className="text-amber-400/60 text-[10px] leading-none mt-0.5">day streak</p>
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.4 }}
        >
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-2">
              <Star className="w-4 h-4 text-accent-violet" aria-hidden="true" />
              <span className="text-sm font-medium text-white/70">
                Level <span className="text-white font-display font-bold">{user.level}</span>
              </span>
            </div>
            <span className="text-xs text-white/40 font-mono">
              <AnimatedCounter value={user.xp} className="inline" /> / {user.xp_next.toLocaleString()} XP
            </span>
          </div>
          <div className="h-2 rounded-full bg-bg-elevated overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${xpPercent}%` }}
              transition={{ delay: 0.5, type: "spring", stiffness: 60, damping: 18 }}
              className="h-full rounded-full"
              style={{
                background: "linear-gradient(90deg, #8b5cf6 0%, #00d4ff 100%)",
                boxShadow: "0 0 12px rgba(139,92,246,0.5)",
              }}
            />
          </div>
        </motion.div>

        <motion.button
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4, duration: 0.3 }}
          whileHover={{ x: 4, transition: { type: "spring", stiffness: 400, damping: 20 } }}
          className="self-start flex items-center gap-2 text-sm text-accent-violet hover:text-accent-cyan transition-colors font-medium"
        >
          Continue learning
          <ChevronRight className="w-4 h-4" />
        </motion.button>
      </div>
    </BentoCard>
  );
}
