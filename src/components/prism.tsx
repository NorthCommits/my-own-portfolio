"use client";

import { useState, useRef, useCallback, useEffect } from "react";
import { motion, useReducedMotion } from "motion/react";
import { ArrowUpRight, Play, ExternalLink } from "lucide-react";
import { prism } from "@/data/content";
import { Reveal, Stagger, StaggerItem } from "./motion/reveal";

// ─── Window Chrome ──────────────────────────────────────────────────────────

function TrafficLights() {
  return (
    <div className="flex items-center gap-1.5" aria-hidden="true">
      {["#ff5f57", "#febc2e", "#28c840"].map((c) => (
        <span
          key={c}
          className="w-2.5 h-2.5 rounded-full"
          style={{ background: c, opacity: 0.65 }}
        />
      ))}
    </div>
  );
}

function AddressBar() {
  return (
    <div
      className="flex-1 mx-3 h-5 flex items-center px-3"
      style={{
        background: "rgba(128,128,128,0.07)",
        border: "1px solid rgba(255,255,255,0.07)",
        borderRadius: "var(--radius-pill)",
        maxWidth: 340,
      }}
    >
      <span
        className="text-[10px] truncate tabnum"
        style={{ color: "rgba(255,255,255,0.3)", fontFamily: "var(--font-mono)" }}
      >
        prism-frontend-three.vercel.app/demo
      </span>
    </div>
  );
}

// ─── Loading shimmer ─────────────────────────────────────────────────────────

function LoadingShimmer() {
  return (
    <div
      className="absolute inset-0 flex flex-col items-center justify-center gap-3"
      style={{ background: "#0a0a0f" }}
    >
      <div className="flex gap-1.5">
        {[0, 1, 2].map((i) => (
          <motion.span
            key={i}
            className="w-1.5 h-1.5"
            style={{ background: "var(--accent)", opacity: 0.6, borderRadius: "1px" }}
            animate={{ opacity: [0.2, 0.9, 0.2] }}
            transition={{ duration: 1.1, repeat: Infinity, delay: i * 0.18 }}
          />
        ))}
      </div>
      <p
        className="text-[11px] uppercase tracking-[0.1em]"
        style={{ color: "rgba(255,255,255,0.35)", fontFamily: "var(--font-mono)" }}
      >
        Starting Prism…
      </p>
      <p
        className="text-[10px] max-w-[200px] text-center"
        style={{ color: "rgba(255,255,255,0.2)", fontFamily: "var(--font-mono)" }}
      >
        Backend may take 30–60 s on first load
      </p>
    </div>
  );
}

// ─── Facade ──────────────────────────────────────────────────────────────────

function DemoFacade({ onLaunch, isMobile }: { onLaunch: () => void; isMobile: boolean }) {
  const reduce = useReducedMotion();

  const mockMessages = [
    { role: "user", text: "Write a Python script that analyses sentiment in a CSV of tweets" },
    { role: "assistant", text: "Routing to code specialist…\n\nHere's a clean solution using pandas + VADER:", code: true },
  ];

  return (
    <div
      className="absolute inset-0 flex flex-col"
      style={{ background: "#0c0c10", fontFamily: "var(--font-sans)" }}
    >
      <div className="flex-1 overflow-hidden px-5 pt-5 pb-2 space-y-3">
        {mockMessages.map((m, i) => (
          <div key={i} className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}>
            <div
              className="max-w-[80%] px-3.5 py-2 text-xs leading-relaxed"
              style={{
                background: m.role === "user" ? "rgba(255,59,47,0.75)" : "rgba(255,255,255,0.05)",
                color: m.role === "user" ? "#fff" : "rgba(255,255,255,0.7)",
                border: m.role === "user" ? "none" : "1px solid rgba(255,255,255,0.08)",
                borderRadius: "6px",
              }}
            >
              {m.text.split("\n").map((line, li) => (
                <span key={li}>
                  {li > 0 && <br />}
                  {li === 0 && m.code && m.role === "assistant" ? (
                    <span style={{ color: "rgba(255,59,47,0.8)" }}>{line}</span>
                  ) : (
                    line
                  )}
                </span>
              ))}
              {m.code && (
                <div
                  className="mt-2 px-3 py-2 text-[10px]"
                  style={{
                    background: "rgba(0,0,0,0.4)",
                    border: "1px solid rgba(255,255,255,0.06)",
                    color: "rgba(255,255,255,0.45)",
                    fontFamily: "var(--font-mono)",
                    borderRadius: "4px",
                  }}
                >
                  <span style={{ color: "#7ec8e3" }}>import</span>{" "}
                  <span style={{ color: "#c3e88d" }}>pandas</span>{" "}
                  <span style={{ color: "#7ec8e3" }}>as</span>{" "}
                  <span style={{ color: "#c3e88d" }}>pd</span>
                  <br />
                  <span style={{ color: "#7ec8e3" }}>from</span>{" "}
                  <span style={{ color: "#c3e88d" }}>vaderSentiment</span>
                  <span style={{ color: "rgba(255,255,255,0.4)" }}> …</span>
                </div>
              )}
            </div>
          </div>
        ))}

        {/* Routing badge */}
        <div className="flex justify-start">
          <span
            className="text-[10px] px-2 py-0.5"
            style={{
              background: "rgba(255,59,47,0.08)",
              border: "1px solid rgba(255,59,47,0.18)",
              color: "rgba(255,59,47,0.7)",
              borderRadius: "var(--radius-pill)",
              fontFamily: "var(--font-mono)",
            }}
          >
            ✦ Routed to Code Specialist · 12 ms
          </span>
        </div>
      </div>

      {/* Mock input */}
      <div
        className="m-4 mt-2 px-4 py-2.5 flex items-center gap-2"
        style={{
          background: "rgba(255,255,255,0.03)",
          border: "1px solid rgba(255,255,255,0.07)",
          borderRadius: "5px",
        }}
      >
        <span className="text-xs flex-1" style={{ color: "rgba(255,255,255,0.18)", fontFamily: "var(--font-mono)" }}>
          Ask anything…
        </span>
      </div>

      {/* Launch overlay */}
      <div
        className="absolute inset-0 flex flex-col items-center justify-center gap-4"
        style={{ background: "rgba(10,10,15,0.72)", backdropFilter: "blur(4px)" }}
      >
        <motion.button
          onClick={onLaunch}
          className="flex items-center gap-2.5 h-11 px-6 text-sm font-semibold"
          style={{
            background: "var(--accent)",
            color: "#fff",
            borderRadius: "var(--radius-btn)",
            fontFamily: "var(--font-mono)",
            fontSize: "0.7rem",
            letterSpacing: "0.08em",
            textTransform: "uppercase",
          }}
          whileHover={reduce ? {} : { scale: 1.04 }}
          whileTap={reduce ? {} : { scale: 0.97 }}
          aria-label={isMobile ? "Open Prism live demo in a new tab" : "Launch Prism live demo"}
        >
          <Play size={11} strokeWidth={2.5} fill="currentColor" />
          {isMobile ? "Open live demo" : "Launch live demo"}
        </motion.button>
        <p
          className="text-[11px]"
          style={{ color: "rgba(255,255,255,0.35)", fontFamily: "var(--font-mono)" }}
        >
          {prism.demoNote}
        </p>
      </div>
    </div>
  );
}

// ─── App Window ──────────────────────────────────────────────────────────────

function AppWindow() {
  const [state, setState] = useState<"facade" | "loading" | "live" | "error">("facade");
  const [isMobile, setIsMobile] = useState(false);
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const reduce = useReducedMotion();

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth <= 768);
    check();
    window.addEventListener("resize", check, { passive: true });
    return () => window.removeEventListener("resize", check);
  }, []);

  const launch = useCallback(() => {
    if (isMobile) { window.open(prism.links.demo, "_blank", "noopener,noreferrer"); return; }
    setState("loading");
  }, [isMobile]);

  const onIframeLoad = useCallback(() => setState("live"), []);
  const onIframeError = useCallback(() => setState("error"), []);

  return (
    <motion.div
      className="w-full overflow-hidden"
      style={{
        border: "1px solid var(--border-rule)",
        borderRadius: "var(--radius-card)",
        boxShadow: "0 8px 48px rgba(0,0,0,0.28)",
      }}
      whileHover={
        reduce || state !== "facade" ? {} : { y: -3, boxShadow: "0 16px 64px rgba(0,0,0,0.36)" }
      }
      transition={{ duration: 0.25, ease: [0.25, 0.1, 0.25, 1] }}
    >
      {/* Chrome bar */}
      <div
        className="flex items-center px-4 h-9 shrink-0"
        style={{
          background: "rgba(14,14,18,0.97)",
          borderBottom: "1px solid rgba(255,255,255,0.06)",
        }}
      >
        <TrafficLights />
        <AddressBar />
        <a
          href={prism.links.demo}
          target="_blank"
          rel="noopener noreferrer"
          className="ml-auto w-5 h-5 flex items-center justify-center hover:opacity-80 transition-opacity"
          style={{ color: "rgba(255,255,255,0.25)" }}
          aria-label="Open demo in new tab"
        >
          <ExternalLink size={11} strokeWidth={1.5} />
        </a>
      </div>

      {/* Viewport */}
      <div
        className="relative w-full"
        style={{ height: "clamp(440px, 55vw, 660px)", background: "#0c0c10" }}
      >
        {state === "facade" && <DemoFacade onLaunch={launch} isMobile={isMobile} />}

        {state === "loading" && (
          <>
            <LoadingShimmer />
            <iframe
              ref={iframeRef}
              src={prism.links.demo}
              title="Prism AI Copilot — live demo"
              loading="lazy"
              allow="microphone"
              sandbox="allow-scripts allow-same-origin allow-forms allow-popups allow-popups-to-escape-sandbox"
              className="absolute inset-0 w-full h-full opacity-0"
              onLoad={onIframeLoad}
              onError={onIframeError}
            />
          </>
        )}

        {state === "live" && (
          <iframe
            ref={iframeRef}
            src={prism.links.demo}
            title="Prism AI Copilot — live demo"
            loading="lazy"
            allow="microphone"
            sandbox="allow-scripts allow-same-origin allow-forms allow-popups allow-popups-to-escape-sandbox"
            className="absolute inset-0 w-full h-full"
          />
        )}

        {state === "error" && (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-4" style={{ background: "#0c0c10" }}>
            <DemoFacade
              onLaunch={() => window.open(prism.links.demo, "_blank", "noopener,noreferrer")}
              isMobile={true}
            />
            <div className="absolute bottom-5 left-0 right-0 flex justify-center">
              <span
                className="text-[11px]"
                style={{ color: "rgba(255,255,255,0.25)", fontFamily: "var(--font-mono)" }}
              >
                Live demo opens in a new tab
              </span>
            </div>
          </div>
        )}
      </div>
    </motion.div>
  );
}

// ─── Capabilities ─────────────────────────────────────────────────────────────

function Capabilities() {
  return (
    <Stagger className="grid grid-cols-1 sm:grid-cols-3 gap-6">
      {prism.capabilities.map((group) => (
        <StaggerItem key={group.group}>
          <div>
            <p
              className="text-[10px] uppercase tracking-[0.15em] mb-3"
              style={{ fontFamily: "var(--font-mono)", color: "var(--text-subtle)" }}
            >
              {group.group}
            </p>
            <ul className="space-y-2">
              {group.items.map((item) => (
                <li
                  key={item}
                  className="flex gap-2.5 text-sm"
                  style={{ color: "var(--text-muted)", lineHeight: "1.55" }}
                >
                  <span
                    className="mt-[0.42rem] w-1 h-1 shrink-0"
                    style={{ background: "var(--accent)", opacity: 0.7, borderRadius: "1px" }}
                    aria-hidden="true"
                  />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </StaggerItem>
      ))}
    </Stagger>
  );
}

// ─── Main export ─────────────────────────────────────────────────────────────

export function Prism() {
  const reduce = useReducedMotion();

  const scrollToDemo = (e: React.MouseEvent) => {
    e.preventDefault();
    document.querySelector("#prism-demo")?.scrollIntoView({ behavior: reduce ? "auto" : "smooth" });
  };

  return (
    <section id="prism" className="py-28" style={{ scrollMarginTop: "52px" }}>
      <div className="mx-auto px-6" style={{ maxWidth: "1100px" }}>

        {/* Header */}
        <Reveal>
          <div className="flex flex-wrap items-start justify-between gap-4 mb-14">
            <div>
              <p
                className="text-[10px] font-semibold uppercase tracking-[0.18em] mb-4"
                style={{ fontFamily: "var(--font-mono)", color: "var(--accent)" }}
              >
                Flagship project
              </p>
              <h2
                className="font-extrabold mb-2"
                style={{
                  fontFamily: "var(--font-display)",
                  letterSpacing: "-0.04em",
                  fontSize: "clamp(1.9rem, 4.5vw, 3rem)",
                  lineHeight: "1.05",
                }}
              >
                {prism.name}
              </h2>
              <p className="text-base" style={{ color: "var(--text-muted)", fontStyle: "italic" }}>
                {prism.tagline}
              </p>
            </div>

            {/* CTA cluster */}
            <div className="flex flex-wrap items-center gap-2 mt-1">
              <button
                onClick={scrollToDemo}
                className="inline-flex items-center gap-2 h-9 px-4 text-[11px] font-medium transition-all hover:opacity-85 uppercase tracking-[0.08em]"
                style={{
                  background: "var(--accent)",
                  color: "#fff",
                  borderRadius: "var(--radius-btn)",
                  fontFamily: "var(--font-mono)",
                }}
              >
                <Play size={10} strokeWidth={2.5} fill="currentColor" />
                Try live demo
              </button>
              <a
                href={prism.links.landing}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 h-9 px-4 text-[11px] font-medium transition-all hover:opacity-80 uppercase tracking-[0.08em]"
                style={{
                  background: "var(--surface)",
                  border: "1px solid var(--border-rule)",
                  color: "var(--foreground)",
                  borderRadius: "var(--radius-btn)",
                  fontFamily: "var(--font-mono)",
                }}
              >
                Open Prism live
                <ArrowUpRight size={11} strokeWidth={2} />
              </a>
              {prism.links.github && (
                <a
                  href={prism.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 h-9 px-4 text-[11px] transition-all hover:opacity-80"
                  style={{
                    background: "var(--surface)",
                    border: "1px solid var(--border-rule)",
                    color: "var(--text-muted)",
                    borderRadius: "var(--radius-btn)",
                    fontFamily: "var(--font-mono)",
                  }}
                >
                  GitHub
                  <ArrowUpRight size={11} strokeWidth={2} />
                </a>
              )}
              <span
                className="text-[10px] px-2.5 h-7 inline-flex items-center uppercase tracking-[0.06em]"
                style={{
                  fontFamily: "var(--font-mono)",
                  background: "rgba(255,59,47,0.07)",
                  border: "1px solid rgba(255,59,47,0.18)",
                  color: "var(--accent)",
                  borderRadius: "var(--radius-pill)",
                }}
              >
                {prism.notable}
              </span>
            </div>
          </div>
        </Reveal>

        {/* Two-col layout */}
        <div className="grid lg:grid-cols-[1fr_1.45fr] gap-12 mb-16 items-start">
          {/* Narrative */}
          <div className="space-y-8">
            {[
              { label: "What it is", text: prism.oneLiner, delay: 0 },
              { label: "The problem", text: prism.problem, delay: 0.06 },
              { label: "The approach", text: prism.approach, delay: 0.1 },
            ].map(({ label, text, delay }) => (
              <Reveal key={label} delay={delay}>
                <div>
                  <p
                    className="text-[10px] uppercase tracking-[0.15em] mb-3"
                    style={{ fontFamily: "var(--font-mono)", color: "var(--text-subtle)" }}
                  >
                    {label}
                  </p>
                  <p className="text-sm leading-relaxed" style={{ color: "var(--text-muted)" }}>
                    {text}
                  </p>
                </div>
              </Reveal>
            ))}

            {/* Architecture trace */}
            <Reveal delay={0.13}>
              <div
                className="px-4 py-3 text-xs"
                style={{
                  background: "var(--surface)",
                  border: "1px solid var(--border-rule)",
                  color: "var(--text-subtle)",
                  lineHeight: "1.9",
                  borderRadius: "var(--radius-card)",
                  fontFamily: "var(--font-mono)",
                }}
              >
                <span style={{ color: "var(--text-muted)" }}>Browser · Next.js</span>
                <span className="mx-2 opacity-40">→</span>
                <span style={{ color: "var(--text-muted)" }}>FastAPI</span>
                <span className="mx-2 opacity-40">→</span>
                <span style={{ color: "var(--accent)", opacity: 0.85 }}>intent router</span>
                <span className="mx-2 opacity-40">→</span>
                <span style={{ color: "var(--text-muted)" }}>specialist models</span>
                <br />
                <span className="opacity-0 select-none">Browser · Next.js → </span>
                <span className="opacity-40">↳ tools · pgvector memory · projects</span>
              </div>
            </Reveal>

            {/* Tech stack */}
            <Reveal delay={0.16}>
              <div>
                <p
                  className="text-[10px] uppercase tracking-[0.15em] mb-3"
                  style={{ fontFamily: "var(--font-mono)", color: "var(--text-subtle)" }}
                >
                  Tech stack
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {prism.techStack.map((t) => (
                    <span
                      key={t}
                      className="text-[11px] px-2.5 py-1"
                      style={{
                        fontFamily: "var(--font-mono)",
                        background: "var(--surface)",
                        border: "1px solid var(--border-rule)",
                        color: "var(--text-muted)",
                        borderRadius: "var(--radius-pill)",
                      }}
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>

          {/* App window */}
          <Reveal delay={0.08} className="lg:sticky lg:top-20">
            <div id="prism-demo">
              <AppWindow />
            </div>
          </Reveal>
        </div>

        {/* Capabilities */}
        <Reveal>
          <div className="pt-10 mb-8" style={{ borderTop: "1px solid var(--border-rule)" }}>
            <p
              className="text-[10px] uppercase tracking-[0.15em] mb-8"
              style={{ fontFamily: "var(--font-mono)", color: "var(--text-subtle)" }}
            >
              Key Capabilities
            </p>
            <Capabilities />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
