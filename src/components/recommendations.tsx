"use client";

import { motion, useReducedMotion } from "motion/react";
import { recommendations } from "@/data/content";
import type { Recommendation } from "@/data/content";
import { Reveal, Stagger, StaggerItem } from "./motion/reveal";
import { SectionHeading } from "./section-heading";

function getInitials(name: string): string {
  return name
    .replace(/^Dr\.?\s+/i, "")
    .split(/\s+/)
    .slice(0, 2)
    .map((w) => w[0].toUpperCase())
    .join("");
}

function Avatar({ name }: { name: string }) {
  return (
    <div
      aria-hidden="true"
      style={{
        width: 34,
        height: 34,
        borderRadius: "50%",
        border: "1px solid var(--border-rule)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontFamily: "var(--font-mono)",
        fontSize: 10,
        letterSpacing: "0.06em",
        color: "var(--text-muted)",
        flexShrink: 0,
        background: "var(--bg-subtle)",
        userSelect: "none",
      }}
    >
      {getInitials(name)}
    </div>
  );
}

function SourceTag({ rec }: { rec: Recommendation }) {
  const style: React.CSSProperties = {
    fontFamily: "var(--font-mono)",
    fontSize: 9,
    letterSpacing: "0.14em",
    color: "var(--text-subtle)",
    textDecoration: "none",
    textTransform: "uppercase",
  };

  if (rec.source === "linkedin" && rec.link) {
    return (
      <a
        href={rec.link}
        target="_blank"
        rel="noopener noreferrer"
        style={style}
        className="hover:opacity-70 transition-opacity"
        aria-label="View recommendations on LinkedIn (opens in new tab)"
      >
        VERIFIED ON LINKEDIN ↗
      </a>
    );
  }

  return (
    <span style={style} role="note">
      REFERENCE LETTER
    </span>
  );
}

function FeaturedQuote({ rec }: { rec: Recommendation }) {
  return (
    <Reveal>
      <div
        style={{
          paddingLeft: "clamp(1.25rem, 3vw, 1.75rem)",
          borderLeft: "2px solid var(--accent)",
        }}
      >
        <blockquote
          cite={rec.source === "linkedin" ? rec.link : undefined}
          style={{ margin: 0 }}
        >
          <p
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "clamp(1.2rem, 2.8vw, 1.75rem)",
              letterSpacing: "-0.025em",
              lineHeight: 1.32,
              color: "var(--foreground)",
              fontWeight: 600,
              margin: 0,
            }}
          >
            <span
              aria-hidden="true"
              style={{
                color: "var(--accent)",
                fontSize: "1.15em",
                fontWeight: 900,
                marginRight: "0.12em",
                verticalAlign: "-0.05em",
              }}
            >
              ❝
            </span>
            {rec.quote}
          </p>

          <footer
            style={{
              marginTop: 20,
              display: "flex",
              alignItems: "flex-start",
              justifyContent: "space-between",
              gap: 16,
              flexWrap: "wrap",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <Avatar name={rec.name} />
              <div>
                <cite
                  style={{
                    fontStyle: "normal",
                    fontFamily: "var(--font-mono)",
                    fontSize: 11,
                    fontWeight: 700,
                    letterSpacing: "0.02em",
                    color: "var(--foreground)",
                    display: "block",
                  }}
                >
                  {rec.name}
                </cite>
                <p
                  style={{
                    fontFamily: "var(--font-mono)",
                    fontSize: 10,
                    color: "var(--text-muted)",
                    margin: "2px 0 1px",
                  }}
                >
                  {rec.title}
                </p>
                <p
                  style={{
                    fontFamily: "var(--font-mono)",
                    fontSize: 10,
                    color: "var(--text-subtle)",
                    margin: 0,
                  }}
                >
                  {rec.relation}
                </p>
              </div>
            </div>
            <SourceTag rec={rec} />
          </footer>
        </blockquote>
      </div>
    </Reveal>
  );
}

function QuoteCard({ rec }: { rec: Recommendation }) {
  const reduce = useReducedMotion();

  return (
    <motion.div
      whileHover={reduce ? {} : { y: -4 }}
      transition={{ duration: 0.15, ease: "easeOut" }}
      style={{
        background: "var(--surface)",
        border: "1px solid var(--border)",
        borderRadius: "var(--radius-card)",
        padding: "22px 22px 18px",
      }}
    >
      <blockquote style={{ margin: 0 }}>
        <p
          aria-hidden="true"
          style={{
            fontFamily: "var(--font-display)",
            fontSize: 20,
            lineHeight: 1,
            color: "var(--accent)",
            marginBottom: 12,
            fontWeight: 900,
          }}
        >
          ❝
        </p>
        <p
          style={{
            fontFamily: "var(--font-sans)",
            fontSize: "0.875rem",
            lineHeight: 1.65,
            color: "var(--foreground)",
            margin: "0 0 18px",
          }}
        >
          {rec.quote}
        </p>

        <footer>
          <div
            aria-hidden="true"
            style={{ height: 1, background: "var(--border)", marginBottom: 14 }}
          />
          <div style={{ display: "flex", alignItems: "flex-start", gap: 10 }}>
            <Avatar name={rec.name} />
            <div style={{ flex: 1, minWidth: 0 }}>
              <cite
                style={{
                  fontStyle: "normal",
                  fontFamily: "var(--font-mono)",
                  fontSize: 11,
                  fontWeight: 600,
                  color: "var(--foreground)",
                  display: "block",
                  letterSpacing: "0.01em",
                }}
              >
                {rec.name}
              </cite>
              <p
                style={{
                  fontFamily: "var(--font-mono)",
                  fontSize: 10,
                  color: "var(--text-muted)",
                  margin: "2px 0 2px",
                  lineHeight: 1.4,
                }}
              >
                {rec.title}
              </p>
              <p
                style={{
                  fontFamily: "var(--font-mono)",
                  fontSize: 10,
                  color: "var(--text-subtle)",
                  margin: "0 0 10px",
                }}
              >
                {rec.relation}
              </p>
              <SourceTag rec={rec} />
            </div>
          </div>
        </footer>
      </blockquote>
    </motion.div>
  );
}

export function Recommendations() {
  const featured = recommendations.find((r) => r.featured);
  const grid = recommendations.filter((r) => !r.featured);

  return (
    <section id="praise" className="py-28" style={{ scrollMarginTop: "52px" }}>
      <div className="mx-auto px-6" style={{ maxWidth: "1100px" }}>
        <SectionHeading index="08" label="Recommendations" title="On the record" />

        {featured && (
          <div style={{ marginBottom: "clamp(2.5rem, 5vw, 3.5rem)" }}>
            <FeaturedQuote rec={featured} />
          </div>
        )}

        <Stagger className="grid grid-cols-1 md:grid-cols-2 gap-4 items-start">
          {grid.map((rec) => (
            <StaggerItem key={rec.name}>
              <QuoteCard rec={rec} />
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
