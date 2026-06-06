"use client";

import { useReducedMotion } from "motion/react";
import { experience } from "@/data/content";
import { Stagger, StaggerItem } from "./motion/reveal";
import { SectionHeading } from "./section-heading";

export function Work() {
  const reduce = useReducedMotion();

  return (
    <section id="work" className="py-28" style={{ scrollMarginTop: "52px" }}>
      <div className="mx-auto px-6" style={{ maxWidth: "1100px" }}>
        <SectionHeading index="01" label="Experience" title="Selected Work" />

        <div className="relative">
          <div
            className="absolute left-0 top-0 bottom-0 w-px hidden md:block"
            style={{ background: "var(--border-rule)" }}
            aria-hidden="true"
          />

          <Stagger className="md:pl-10 space-y-0">
            {experience.map((job, idx) => (
              <StaggerItem key={idx}>
                <article
                  className="relative pb-10 group"
                  aria-label={`${job.role} at ${job.company}`}
                >
                  {/* Timeline dot */}
                  <div
                    className="absolute -left-[2.625rem] top-2 w-1.5 h-1.5 hidden md:block"
                    style={{
                      background: job.current ? "var(--accent)" : "var(--border-rule)",
                      borderRadius: "1px",
                    }}
                    aria-hidden="true"
                  />

                  <div
                    className="p-5 transition-all duration-150"
                    style={{
                      border: "1px solid var(--border)",
                      borderRadius: "var(--radius-card)",
                    }}
                    onMouseEnter={(e) => {
                      if (!reduce) {
                        e.currentTarget.style.background = "var(--surface)";
                        e.currentTarget.style.borderColor = "var(--border-rule)";
                      }
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.background = "transparent";
                      e.currentTarget.style.borderColor = "var(--border)";
                    }}
                  >
                    <header className="flex flex-wrap items-start justify-between gap-3 mb-4">
                      <div>
                        <div className="flex items-center gap-2.5 mb-1">
                          <h3
                            className="font-bold"
                            style={{
                              fontFamily: "var(--font-display)",
                              fontSize: "1rem",
                              letterSpacing: "-0.02em",
                              color: "var(--foreground)",
                            }}
                          >
                            {job.company}
                          </h3>
                          {job.current && (
                            <span
                              className="text-[9px] uppercase tracking-[0.1em] px-1.5 h-4 inline-flex items-center"
                              style={{
                                fontFamily: "var(--font-mono)",
                                background: "var(--accent-dim)",
                                color: "var(--accent)",
                                border: "1px solid var(--border-accent)",
                                borderRadius: "var(--radius-pill)",
                              }}
                            >
                              Current
                            </span>
                          )}
                        </div>
                        <p
                          className="text-xs"
                          style={{
                            fontFamily: "var(--font-mono)",
                            color: "var(--text-muted)",
                            letterSpacing: "0.02em",
                          }}
                        >
                          {job.role} · {job.location}
                        </p>
                      </div>
                      <time
                        className="tabnum text-[11px] shrink-0"
                        style={{ color: "var(--text-subtle)" }}
                      >
                        {job.period}
                      </time>
                    </header>

                    <ul className="space-y-2">
                      {job.bullets.map((bullet, bi) => (
                        <li
                          key={bi}
                          className="text-sm flex gap-3"
                          style={{ color: "var(--text-muted)", lineHeight: 1.6 }}
                        >
                          <span
                            className="shrink-0 mt-[0.44rem] w-1 h-1"
                            style={{ background: "var(--text-subtle)", borderRadius: "1px" }}
                            aria-hidden="true"
                          />
                          {bullet}
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </div>
    </section>
  );
}
