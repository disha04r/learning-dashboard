"use client";

import { useEffect, useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search, LayoutDashboard, BookOpen, Compass,
  Trophy, Calendar, MessageSquare, Zap, X,
} from "lucide-react";

const commands = [
  { id: "dashboard", label: "Go to Dashboard", icon: LayoutDashboard, category: "Navigate" },
  { id: "courses", label: "My Courses", icon: BookOpen, category: "Navigate" },
  { id: "explore", label: "Explore Courses", icon: Compass, category: "Navigate" },
  { id: "achievements", label: "Achievements", icon: Trophy, category: "Navigate" },
  { id: "schedule", label: "Schedule", icon: Calendar, category: "Navigate" },
  { id: "messages", label: "Messages", icon: MessageSquare, category: "Navigate" },
  { id: "streak", label: "View Streak", icon: Zap, category: "Actions" },
];

export function CommandPalette() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState(0);

  const filtered = commands.filter((c) =>
    c.label.toLowerCase().includes(query.toLowerCase())
  );

  const close = useCallback(() => {
    setOpen(false);
    setQuery("");
    setSelected(0);
  }, []);

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if ((e.ctrlKey || e.metaKey) && e.key === "k") {
        e.preventDefault();
        setOpen((o) => !o);
      }
      if (e.key === "Escape") close();
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [close]);

  useEffect(() => {
    if (!open) return;
    function onKey(e: KeyboardEvent) {
      if (e.key === "ArrowDown") {
        e.preventDefault();
        setSelected((s) => Math.min(s + 1, filtered.length - 1));
      }
      if (e.key === "ArrowUp") {
        e.preventDefault();
        setSelected((s) => Math.max(s - 1, 0));
      }
      if (e.key === "Enter") close();
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, filtered.length, close]);

  return (
    <>
      {/* Trigger hint in header area */}
      <button
        onClick={() => setOpen(true)}
        className="hidden lg:flex items-center gap-2 px-3 py-1.5 rounded-lg bg-bg-elevated border border-bg-border text-white/40 text-xs hover:text-white/60 transition-colors"
      >
        <Search size={12} />
        <span>Search</span>
        <kbd className="ml-2 px-1.5 py-0.5 rounded bg-bg-border text-[10px] font-mono">⌘K</kbd>
      </button>

      <AnimatePresence>
        {open && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={close}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50"
            />

            {/* Palette */}
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: -8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: -8 }}
              transition={{ type: "spring", stiffness: 400, damping: 30 }}
              className="fixed top-[20%] left-1/2 -translate-x-1/2 w-full max-w-lg z-50 rounded-2xl bg-bg-elevated border border-bg-border shadow-2xl overflow-hidden"
            >
              {/* Search input */}
              <div className="flex items-center gap-3 px-4 py-3 border-b border-bg-border">
                <Search className="w-4 h-4 text-white/40 shrink-0" />
                <input
                  autoFocus
                  value={query}
                  onChange={(e) => { setQuery(e.target.value); setSelected(0); }}
                  placeholder="Search commands..."
                  className="flex-1 bg-transparent text-white placeholder-white/30 text-sm outline-none"
                />
                <button onClick={close} className="text-white/30 hover:text-white/60 transition-colors">
                  <X size={14} />
                </button>
              </div>

              {/* Results */}
              <div className="py-2 max-h-72 overflow-y-auto">
                {filtered.length === 0 ? (
                  <p className="text-center text-white/30 text-sm py-6">No results found</p>
                ) : (
                  filtered.map((cmd, i) => (
                    <button
                      key={cmd.id}
                      onClick={close}
                      onMouseEnter={() => setSelected(i)}
                      className="w-full flex items-center gap-3 px-4 py-2.5 text-left transition-colors"
                      style={{
                        background: selected === i ? "rgba(255,255,255,0.06)" : "transparent",
                      }}
                    >
                      <div className="w-7 h-7 rounded-lg bg-bg-surface flex items-center justify-center shrink-0">
                        <cmd.icon size={14} className="text-white/60" />
                      </div>
                      <div>
                        <p className="text-sm text-white">{cmd.label}</p>
                        <p className="text-[11px] text-white/30">{cmd.category}</p>
                      </div>
                      {selected === i && (
                        <kbd className="ml-auto text-[10px] font-mono text-white/30 px-1.5 py-0.5 rounded bg-bg-border">
                          ↵
                        </kbd>
                      )}
                    </button>
                  ))
                )}
              </div>

              <div className="px-4 py-2 border-t border-bg-border flex items-center gap-3 text-[10px] text-white/25 font-mono">
                <span>↑↓ navigate</span>
                <span>↵ select</span>
                <span>esc close</span>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
