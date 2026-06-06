"use client";

import { useReducedMotion } from "motion/react";
import { identity } from "@/data/content";

export function Footer() {
  const reduce = useReducedMotion();
  const scrollTop = () =>
    window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });

  return (
    <footer className="py-8" style={{ borderTop: "1px solid var(--border-rule)" }}>
      <div
        className="mx-auto px-6 flex flex-wrap items-center justify-between gap-4"
        style={{ maxWidth: "1100px" }}
      >
        <p
          className="text-[11px] uppercase tracking-[0.1em]"
          style={{ fontFamily: "var(--font-mono)", color: "var(--text-subtle)" }}
        >
          <span className="tabnum">{identity.location.toUpperCase()}</span>
          <span className="mx-2 opacity-30">·</span>
          <span className="tabnum">17.3850° N, 78.4867° E</span>
          <span className="mx-2 opacity-30">·</span>
          <span>© {new Date().getFullYear()} {identity.name}</span>
        </p>

        <div className="flex items-center gap-5">
          <p
            className="text-[11px] uppercase tracking-[0.1em]"
            style={{ fontFamily: "var(--font-mono)", color: "var(--text-subtle)" }}
          >
            Next.js · Vercel
          </p>
          <button
            onClick={scrollTop}
            className="text-[11px] uppercase tracking-[0.1em] link-underline hover:opacity-80 transition-opacity"
            style={{ fontFamily: "var(--font-mono)", color: "var(--text-subtle)" }}
            aria-label="Scroll to top"
          >
            ↑ Top
          </button>
        </div>
      </div>
    </footer>
  );
}
