"use client";

import { motion } from "framer-motion";

interface AnimatedProgressBarProps {
  value: number;
  accentColor?: string;
  delay?: number;
}

export function AnimatedProgressBar({
  value,
  accentColor = "rgba(139,92,246,0.8)",
  delay = 0,
}: AnimatedProgressBarProps) {
  return (
    <div className="w-full">
      <div className="h-1.5 rounded-full bg-white/8 overflow-hidden">
        <motion.div
          initial={{ width: "0%" }}
          animate={{ width: `${value}%` }}
          transition={{
            delay,
            type: "spring",
            stiffness: 60,
            damping: 18,
            mass: 1,
          }}
          className="h-full rounded-full"
          style={{
            background: `linear-gradient(90deg, ${accentColor}, ${accentColor.replace("0.4", "0.8")})`,
            boxShadow: `0 0 8px ${accentColor}`,
          }}
        />
      </div>
    </div>
  );
}
