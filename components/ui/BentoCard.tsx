"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

interface BentoCardProps {
  children: ReactNode;
  className?: string;
  glowColor?: "cyan" | "violet" | "emerald" | "amber" | "rose" | "none";
  index?: number;
  fullHeight?: boolean;
}

const glowMap = {
  cyan: "rgba(0,212,255,0.15)",
  violet: "rgba(139,92,246,0.15)",
  emerald: "rgba(16,185,129,0.15)",
  amber: "rgba(245,158,11,0.15)",
  rose: "rgba(244,63,94,0.15)",
  none: "transparent",
};

export function BentoCard({
  children,
  className,
  glowColor = "none",
  index = 0,
  fullHeight = false,
}: BentoCardProps) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        type: "spring",
        stiffness: 260,
        damping: 24,
        delay: index * 0.08,
      }}
      whileHover={{
        scale: 1.015,
        transition: { type: "spring", stiffness: 300, damping: 20 },
      }}
      className={cn(
        "relative rounded-2xl bg-bg-surface border border-bg-border overflow-hidden",
        "grain",
        fullHeight && "h-full",
        className
      )}
      style={{
        boxShadow: `0 0 0 0 ${glowMap[glowColor]}`,
      }}
      whileHover={{
        scale: 1.015,
        boxShadow: `0 8px 32px ${glowMap[glowColor]}, 0 0 0 1px ${glowMap[glowColor].replace("0.15", "0.3")}`,
        transition: { type: "spring", stiffness: 300, damping: 20 },
      }}
    >
      {children}
    </motion.article>
  );
}
