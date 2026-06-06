"use client";

import { motion, useReducedMotion } from "motion/react";
import { ArrowUpRight, MapPin } from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "./icons";
import { identity, positioning } from "@/data/content";

export function Hero() {
  const reduce = useReducedMotion();

  // Split headline: accent the last word
  const words = positioning.hero.split(" ");
  const bodyWords = words.slice(0, -3);
  const accentWords = words.slice(-3);

  return (
    <section
      id="home"
      className="relative min-h-screen flex flex-col justify-center overflow-hidden"
      style={{ paddingTop: "calc(52px + 5rem)" }}
    >
      {/* Subtle dot grid — hero only */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            "radial-gradient(circle, var(--border-rule) 1px, transparent 1px)",
          backgroundSize: "28px 28px",
          opacity: 0.4,
          maskImage:
            "radial-gradient(ellipse 70% 60% at 50% 40%, black 30%, transparent 100%)",
        }}
      />

      <div
        className="relative mx-auto px-6 w-full"
        style={{ maxWidth: "1100px" }}
      >
        {/* Mono status line */}
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.1 }}
          className="mb-10 flex items-center gap-3"
        >
          <span
            className="text-[10px] uppercase tracking-[0.18em]"
            style={{ fontFamily: "var(--font-mono)", color: "var(--text-subtle)" }}
          >
            <MapPin size={9} strokeWidth={1.5} className="inline mr-1.5 mb-0.5" />
            {identity.location}
          </span>
          <span style={{ color: "var(--border-rule)" }}>·</span>
          <span
            className="inline-flex items-center gap-1.5 text-[10px] uppercase tracking-[0.12em]"
            style={{ fontFamily: "var(--font-mono)", color: "var(--accent)" }}
          >
            <span
              className="w-1.5 h-1.5 rounded-full"
              style={{ background: "var(--accent)" }}
              aria-hidden="true"
            />
            Available
          </span>
        </motion.div>

        {/* Headline — display face, very large */}
        <div className="mb-8 overflow-hidden">
          <motion.h1
            initial={reduce ? false : { opacity: 0, y: 32 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.22, ease: [0.16, 1, 0.3, 1] }}
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "clamp(2.6rem, 7.5vw, 6.5rem)",
              fontWeight: 800,
              letterSpacing: "-0.045em",
              lineHeight: 0.98,
            }}
          >
            {/* Body words — normal foreground */}
            <span style={{ color: "var(--foreground)" }}>
              {bodyWords.join(" ")}{" "}
            </span>
            {/* Accent words */}
            <span style={{ color: "var(--accent)" }}>
              {accentWords.join(" ")}
            </span>
            {/* Terminal caret */}
            {!reduce && (
              <span className="caret-blink ml-1" aria-hidden="true" />
            )}
          </motion.h1>
        </div>

        {/* Sub-line — body sans */}
        <motion.p
          initial={reduce ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.5 }}
          className="text-base mb-10"
          style={{
            color: "var(--text-muted)",
            lineHeight: 1.65,
            maxWidth: "52ch",
          }}
        >
          {positioning.heroSub}
        </motion.p>

        {/* Role — mono label */}
        <motion.p
          initial={reduce ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.4, delay: 0.6 }}
          className="text-[11px] uppercase tracking-[0.14em] mb-10"
          style={{ fontFamily: "var(--font-mono)", color: "var(--text-subtle)" }}
        >
          {identity.role}
        </motion.p>

        {/* CTA row */}
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, delay: 0.7 }}
          className="flex flex-wrap items-center gap-3"
        >
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              document
                .querySelector("#contact")
                ?.scrollIntoView({ behavior: reduce ? "auto" : "smooth" });
            }}
            className="inline-flex items-center gap-2 h-9 px-5 text-xs uppercase tracking-[0.1em] font-medium transition-all duration-150 hover:opacity-85"
            style={{
              fontFamily: "var(--font-mono)",
              background: "var(--accent)",
              color: "#fff",
              borderRadius: "var(--radius-btn)",
            }}
          >
            Get in touch
            <ArrowUpRight size={12} strokeWidth={2} />
          </a>

          <a
            href="#work"
            onClick={(e) => {
              e.preventDefault();
              document
                .querySelector("#work")
                ?.scrollIntoView({ behavior: reduce ? "auto" : "smooth" });
            }}
            className="inline-flex items-center h-9 px-5 text-xs uppercase tracking-[0.1em] transition-all duration-150 hover:opacity-80"
            style={{
              fontFamily: "var(--font-mono)",
              background: "transparent",
              border: "1px solid var(--border-rule)",
              color: "var(--foreground)",
              borderRadius: "var(--radius-btn)",
            }}
          >
            View work
          </a>

          <div
            className="flex items-center gap-2 ml-1"
            style={{ borderLeft: "1px solid var(--border-rule)", paddingLeft: "0.75rem" }}
          >
            <a
              href={identity.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="w-7 h-7 flex items-center justify-center transition-opacity hover:opacity-70"
              style={{
                border: "1px solid var(--border-rule)",
                color: "var(--text-muted)",
                borderRadius: "var(--radius-pill)",
              }}
            >
              <GitHubIcon style={{ width: 13, height: 13 }} />
            </a>
            <a
              href={identity.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="w-7 h-7 flex items-center justify-center transition-opacity hover:opacity-70"
              style={{
                border: "1px solid var(--border-rule)",
                color: "var(--text-muted)",
                borderRadius: "var(--radius-pill)",
              }}
            >
              <LinkedInIcon style={{ width: 13, height: 13 }} />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
