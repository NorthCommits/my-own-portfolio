"use client";

import { useState, useRef } from "react";
import { useReducedMotion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { projects } from "@/data/content";
import { Stagger, StaggerItem } from "./motion/reveal";
import { SectionHeading } from "./section-heading";

function ProjectCard({ project }: { project: (typeof projects)[number] }) {
  const reduce = useReducedMotion();
  const cardRef = useRef<HTMLDivElement>(null);
  const [glow, setGlow] = useState({ x: 50, y: 50, visible: false });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (reduce || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    setGlow({
      x: ((e.clientX - rect.left) / rect.width) * 100,
      y: ((e.clientY - rect.top) / rect.height) * 100,
      visible: true,
    });
  };

  return (
    <div
      ref={cardRef}
      className="relative flex flex-col gap-4 p-5 transition-all duration-150 overflow-hidden group"
      style={{
        background: "var(--surface)",
        border: "1px solid var(--border)",
        borderRadius: "var(--radius-card)",
      }}
      onMouseMove={handleMouseMove}
      onMouseLeave={(e) => {
        setGlow((g) => ({ ...g, visible: false }));
        e.currentTarget.style.borderColor = "var(--border)";
        e.currentTarget.style.transform = "translateY(0)";
      }}
      onMouseEnter={(e) => {
        if (!reduce) {
          e.currentTarget.style.borderColor = "var(--border-rule)";
          e.currentTarget.style.transform = "translateY(-2px)";
        }
      }}
    >
      {/* Cursor glow */}
      {!reduce && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 transition-opacity duration-200"
          style={{
            opacity: glow.visible ? 1 : 0,
            background: `radial-gradient(180px circle at ${glow.x}% ${glow.y}%, var(--accent-dim), transparent 70%)`,
          }}
        />
      )}

      <div className="flex items-start justify-between gap-2">
        <h3
          className="text-sm font-bold"
          style={{
            fontFamily: "var(--font-mono)",
            color: "var(--foreground)",
            letterSpacing: "-0.01em",
          }}
        >
          {project.title}
        </h3>
        <div className="flex items-center gap-1 shrink-0">
          {project.links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-[10px] uppercase tracking-[0.08em] h-5 px-2 transition-all duration-150 hover:opacity-80"
              style={{
                fontFamily: "var(--font-mono)",
                background: "var(--bg-muted)",
                border: "1px solid var(--border-rule)",
                color: "var(--text-muted)",
                borderRadius: "var(--radius-pill)",
              }}
              aria-label={`${link.label} — ${project.title}`}
            >
              {link.label}
              <ArrowUpRight size={8} strokeWidth={2} />
            </a>
          ))}
        </div>
      </div>

      <p className="text-sm flex-1" style={{ color: "var(--text-muted)", lineHeight: 1.6 }}>
        {project.description}
      </p>

      <div className="flex flex-wrap gap-1.5 pt-1">
        {project.tags.map((tag) => (
          <span
            key={tag}
            className="text-[10px] uppercase tracking-[0.06em] px-2 h-5 inline-flex items-center"
            style={{
              fontFamily: "var(--font-mono)",
              background: "transparent",
              border: "1px solid var(--border-rule)",
              color: "var(--text-subtle)",
              borderRadius: "var(--radius-pill)",
            }}
          >
            {tag}
          </span>
        ))}
      </div>
    </div>
  );
}

export function Projects() {
  const featured = projects.filter((p) => p.featured);
  const rest = projects.filter((p) => !p.featured);

  return (
    <section id="projects" className="py-28" style={{ scrollMarginTop: "52px" }}>
      <div className="mx-auto px-6" style={{ maxWidth: "1100px" }}>
        <SectionHeading index="02" label="Open Source" title="Projects" />

        <Stagger className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-3">
          {featured.map((p) => (
            <StaggerItem key={p.title}>
              <ProjectCard project={p} />
            </StaggerItem>
          ))}
        </Stagger>

        {rest.length > 0 && (
          <Stagger className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {rest.map((p) => (
              <StaggerItem key={p.title}>
                <ProjectCard project={p} />
              </StaggerItem>
            ))}
          </Stagger>
        )}
      </div>
    </section>
  );
}
