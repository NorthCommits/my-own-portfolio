"use client";

import { useTheme } from "next-themes";
import { Sun, Moon } from "lucide-react";
import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "motion/react";

export function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const reduce = useReducedMotion();

  useEffect(() => setMounted(true), []);

  if (!mounted) {
    return (
      <div
        className="w-7 h-7"
        style={{ background: "var(--surface)", borderRadius: "var(--radius-pill)" }}
      />
    );
  }

  const isDark = theme === "dark";

  return (
    <motion.button
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
      onClick={() => setTheme(isDark ? "light" : "dark")}
      className="w-7 h-7 flex items-center justify-center transition-colors"
      style={{
        background: "var(--surface)",
        border: "1px solid var(--border-rule)",
        color: "var(--text-muted)",
        borderRadius: "var(--radius-pill)",
      }}
      whileHover={reduce ? {} : { scale: 1.08 }}
      whileTap={reduce ? {} : { scale: 0.94 }}
    >
      <motion.div
        key={isDark ? "moon" : "sun"}
        initial={reduce ? false : { opacity: 0, rotate: -20 }}
        animate={{ opacity: 1, rotate: 0 }}
        transition={{ duration: 0.18 }}
      >
        {isDark ? <Sun size={13} strokeWidth={1.5} /> : <Moon size={13} strokeWidth={1.5} />}
      </motion.div>
    </motion.button>
  );
}
