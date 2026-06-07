"use client";

import { useEffect, useState } from "react";
import { motion, useReducedMotion, AnimatePresence } from "motion/react";
import { Menu, X } from "lucide-react";
import { ThemeToggle } from "./theme-toggle";
import { identity } from "@/data/content";

const links = [
  { href: "#ask", label: "Ask" },
  { href: "#prism", label: "Prism" },
  { href: "#work", label: "Work" },
  { href: "#projects", label: "Projects" },
  { href: "#writing", label: "Writing" },
  { href: "#about", label: "About" },
  { href: "#praise", label: "Praise" },
  { href: "#contact", label: "Contact" },
];

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const reduce = useReducedMotion();

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, []);

  const handleLink = (href: string) => {
    setOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: reduce ? "auto" : "smooth" });
  };

  return (
    <>
      <motion.header
        className="fixed top-0 left-0 right-0 z-50"
        initial={reduce ? false : { y: -16, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.35, ease: [0.25, 0.1, 0.25, 1] }}
      >
        <div
          style={{
            background: scrolled ? "var(--nav-bg)" : "transparent",
            backdropFilter: scrolled ? "blur(18px) saturate(160%)" : "none",
            WebkitBackdropFilter: scrolled ? "blur(18px) saturate(160%)" : "none",
            borderBottom: scrolled ? "1px solid var(--border-rule)" : "1px solid transparent",
            transition: "background 0.25s, border-color 0.25s, backdrop-filter 0.25s",
          }}
        >
          <div
            className="mx-auto flex items-center justify-between h-[52px] px-6"
            style={{ maxWidth: "1100px" }}
          >
            {/* Monogram — display face */}
            <button
              onClick={() => window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" })}
              className="font-bold tracking-tight transition-opacity hover:opacity-60"
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "1rem",
                letterSpacing: "-0.04em",
                color: "var(--foreground)",
              }}
              aria-label="Back to top"
            >
              {identity.initials}
            </button>

            {/* Desktop nav — mono */}
            <nav className="hidden md:flex items-center gap-6" aria-label="Main navigation">
              {links.map((l) => (
                <button
                  key={l.href}
                  onClick={() => handleLink(l.href)}
                  className="text-[11px] uppercase tracking-[0.12em] transition-colors duration-150 hover:opacity-100 link-underline"
                  style={{
                    fontFamily: "var(--font-mono)",
                    color: "var(--text-muted)",
                  }}
                >
                  {l.label}
                </button>
              ))}
            </nav>

            <div className="flex items-center gap-2.5">
              <a
                href="/resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="hidden md:inline-flex items-center text-[10px] uppercase tracking-[0.12em] px-3 h-6 transition-all hover:opacity-80"
                style={{
                  fontFamily: "var(--font-mono)",
                  background: "var(--surface)",
                  border: "1px solid var(--border-rule)",
                  color: "var(--text-muted)",
                  borderRadius: "var(--radius-pill)",
                }}
              >
                Resume
              </a>
              <ThemeToggle />
              <button
                className="md:hidden w-7 h-7 flex items-center justify-center transition-colors"
                style={{
                  background: "var(--surface)",
                  border: "1px solid var(--border-rule)",
                  color: "var(--text-muted)",
                  borderRadius: "var(--radius-pill)",
                }}
                aria-label={open ? "Close menu" : "Open menu"}
                aria-expanded={open}
                onClick={() => setOpen(!open)}
              >
                {open ? <X size={13} /> : <Menu size={13} />}
              </button>
            </div>
          </div>
        </div>
      </motion.header>

      {/* Mobile drawer */}
      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-40 flex flex-col pt-[52px]"
            style={{ background: "var(--background)" }}
            initial={reduce ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.15 }}
          >
            <nav className="flex flex-col p-6" aria-label="Mobile navigation">
              {links.map((l, i) => (
                <motion.button
                  key={l.href}
                  onClick={() => handleLink(l.href)}
                  className="text-left py-4 border-b"
                  style={{
                    fontFamily: "var(--font-display)",
                    fontSize: "clamp(1.4rem, 5vw, 2rem)",
                    fontWeight: 700,
                    letterSpacing: "-0.03em",
                    color: "var(--foreground)",
                    borderColor: "var(--border-rule)",
                  }}
                  initial={reduce ? false : { opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.04, duration: 0.18 }}
                >
                  <span
                    className="tabnum mr-3 text-sm"
                    style={{ color: "var(--accent)" }}
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  {l.label}
                </motion.button>
              ))}
              <a
                href="/resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="py-4 text-sm"
                style={{
                  fontFamily: "var(--font-mono)",
                  color: "var(--text-muted)",
                  letterSpacing: "0.06em",
                }}
                onClick={() => setOpen(false)}
              >
                resume.pdf ↗
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
