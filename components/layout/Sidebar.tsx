"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  LayoutDashboard, BookOpen, Compass, Trophy,
  Calendar, MessageSquare, ChevronLeft, Zap, Settings, LogOut,
} from "lucide-react";
import { cn } from "@/lib/utils";

const navItems = [
  { id: "dashboard", label: "Dashboard", Icon: LayoutDashboard },
  { id: "courses",   label: "My Courses", Icon: BookOpen },
  { id: "explore",   label: "Explore",    Icon: Compass },
  { id: "achievements", label: "Achievements", Icon: Trophy },
  { id: "schedule",  label: "Schedule",   Icon: Calendar },
  { id: "messages",  label: "Messages",   Icon: MessageSquare },
];

export function Sidebar() {
  const [active, setActive] = useState("dashboard");
  const [collapsed, setCollapsed] = useState(false);

  return (
    <>
      {/* ── Desktop sidebar ── */}
      {/*
        Instead of animating `width` (causes layout shifts), we:
        - Fix the sidebar at full width (220px) always
        - Clip it with overflow-hidden
        - Translate the text labels out with opacity — pure transform/opacity
        The wrapper shrinks via a CSS variable driven by collapsed state,
        but we use a fixed container + overflow hidden so no reflow occurs.
      */}
      <nav
        className="hidden lg:flex flex-col h-dvh sticky top-0 bg-bg-surface border-r border-bg-border overflow-hidden shrink-0 z-20 transition-[width] duration-300"
        style={{ width: collapsed ? 72 : 220 }}
        aria-label="Main navigation"
      >
        {/* Logo */}
        <div className="flex items-center gap-3 px-4 h-16 border-b border-bg-border shrink-0 overflow-hidden">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-accent-cyan to-accent-violet flex items-center justify-center shrink-0">
            <Zap className="w-4 h-4 text-white" />
          </div>
          <AnimatePresence initial={false}>
            {!collapsed && (
              <motion.span
                key="logo-text"
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -8 }}
                transition={{ duration: 0.15 }}
                className="font-display font-bold text-white text-lg leading-none whitespace-nowrap"
              >
                LearnOS
              </motion.span>
            )}
          </AnimatePresence>
        </div>

        {/* Nav items */}
        <ul className="flex-1 p-2 space-y-0.5 overflow-y-auto no-scrollbar" role="list">
          {navItems.map((item) => (
            <li key={item.id}>
              <button
                onClick={() => setActive(item.id)}
                className={cn(
                  "relative w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-colors duration-150 group",
                  active === item.id ? "text-white" : "text-white/40 hover:text-white/70"
                )}
                aria-current={active === item.id ? "page" : undefined}
              >
                {active === item.id && (
                  <motion.div
                    layoutId="sidebar-active-pill"
                    className="absolute inset-0 rounded-xl bg-white/8 border border-white/10"
                    transition={{ type: "spring", stiffness: 400, damping: 35 }}
                  />
                )}
                <item.Icon size={18} className="shrink-0 relative z-10" />
                <AnimatePresence initial={false}>
                  {!collapsed && (
                    <motion.span
                      key={`label-${item.id}`}
                      initial={{ opacity: 0, x: -6 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -6 }}
                      transition={{ duration: 0.12 }}
                      className="relative z-10 whitespace-nowrap"
                    >
                      {item.label}
                    </motion.span>
                  )}
                </AnimatePresence>

                {/* Tooltip when collapsed */}
                {collapsed && (
                  <div className="absolute left-full ml-2 px-2 py-1 bg-bg-elevated text-white text-xs rounded-lg whitespace-nowrap opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity border border-bg-border z-50">
                    {item.label}
                  </div>
                )}
              </button>
            </li>
          ))}
        </ul>

        {/* Bottom */}
        <div className="p-2 border-t border-bg-border space-y-0.5">
          {[{ label: "Settings", Icon: Settings }, { label: "Sign out", Icon: LogOut }].map(({ label, Icon }) => (
            <button key={label} className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-white/40 hover:text-white/70 text-sm transition-colors">
              <Icon size={18} className="shrink-0" />
              <AnimatePresence initial={false}>
                {!collapsed && (
                  <motion.span
                    key={`bottom-${label}`}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.1 }}
                    className="whitespace-nowrap"
                  >
                    {label}
                  </motion.span>
                )}
              </AnimatePresence>
            </button>
          ))}
        </div>

        {/* Collapse toggle */}
        <button
          onClick={() => setCollapsed((c) => !c)}
          className="absolute top-4 -right-3 w-6 h-6 rounded-full bg-bg-elevated border border-bg-border flex items-center justify-center hover:bg-white/10 transition-colors z-30"
          aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
        >
          <motion.div animate={{ rotate: collapsed ? 180 : 0 }} transition={{ duration: 0.2 }}>
            <ChevronLeft size={12} className="text-white/60" />
          </motion.div>
        </button>
      </nav>

      {/* ── Tablet sidebar (icons only) ── */}
      <nav className="hidden md:flex lg:hidden flex-col w-16 h-dvh sticky top-0 bg-bg-surface border-r border-bg-border shrink-0 z-20" aria-label="Main navigation">
        <div className="flex items-center justify-center h-16 border-b border-bg-border">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-accent-cyan to-accent-violet flex items-center justify-center">
            <Zap className="w-4 h-4 text-white" />
          </div>
        </div>
        <ul className="flex-1 p-2 space-y-1 overflow-y-auto no-scrollbar" role="list">
          {navItems.map((item) => (
            <li key={item.id}>
              <button
                onClick={() => setActive(item.id)}
                className={cn(
                  "relative w-full flex items-center justify-center p-3 rounded-xl transition-colors group",
                  active === item.id ? "text-white" : "text-white/40 hover:text-white/70"
                )}
              >
                {active === item.id && (
                  <motion.div layoutId="sidebar-tablet-pill"
                    className="absolute inset-0 rounded-xl bg-white/8 border border-white/10"
                    transition={{ type: "spring", stiffness: 400, damping: 35 }}
                  />
                )}
                <item.Icon size={18} className="relative z-10" />
                <div className="absolute left-full ml-2 px-2 py-1 bg-bg-elevated text-white text-xs rounded-lg whitespace-nowrap opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity border border-bg-border z-50">
                  {item.label}
                </div>
              </button>
            </li>
          ))}
        </ul>
      </nav>

      {/* ── Mobile bottom nav ── */}
      <nav className="fixed bottom-0 left-0 right-0 md:hidden z-30 bg-bg-surface/90 backdrop-blur-lg border-t border-bg-border" aria-label="Mobile navigation">
        <ul className="flex items-center justify-around px-2 py-2" role="list">
          {navItems.slice(0, 5).map((item) => (
            <li key={item.id}>
              <button
                onClick={() => setActive(item.id)}
                className={cn(
                  "relative flex flex-col items-center gap-0.5 p-2 rounded-xl transition-colors",
                  active === item.id ? "text-accent-cyan" : "text-white/40"
                )}
              >
                {active === item.id && (
                  <motion.div layoutId="mobile-nav-pill"
                    className="absolute inset-0 rounded-xl bg-accent-cyan/10"
                    transition={{ type: "spring", stiffness: 400, damping: 35 }}
                  />
                )}
                <item.Icon size={20} className="relative z-10" />
                <span className="text-[9px] font-medium relative z-10 leading-none">{item.label.split(" ")[0]}</span>
              </button>
            </li>
          ))}
        </ul>
      </nav>
    </>
  );
}
