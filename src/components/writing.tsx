import { publications, certifications, research } from "@/data/content";
import { Stagger, StaggerItem } from "./motion/reveal";
import { SectionHeading } from "./section-heading";
import { Lock, ArrowUpRight } from "lucide-react";

export function Writing() {
  return (
    <section id="writing" className="py-28" style={{ scrollMarginTop: "52px" }}>
      <div className="mx-auto px-6" style={{ maxWidth: "1100px" }}>
        <SectionHeading index="05" label="Research & Learning" title="Writing & Research" />

        <div className="grid md:grid-cols-2 gap-12">
          {/* Publications + Certs */}
          <div>
            <h3
              className="text-[10px] uppercase tracking-[0.15em] mb-7"
              style={{ fontFamily: "var(--font-mono)", color: "var(--text-subtle)" }}
            >
              Publications
            </h3>
            <Stagger className="space-y-6">
              {publications.map((pub, i) => (
                <StaggerItem key={i}>
                  <article className="pb-6" style={{ borderBottom: "1px solid var(--border)" }}>
                    <p
                      className="text-sm font-medium mb-1.5"
                      style={{
                        fontFamily: "var(--font-display)",
                        color: "var(--foreground)",
                        lineHeight: 1.4,
                        letterSpacing: "-0.01em",
                      }}
                    >
                      {pub.title}
                    </p>
                    <p
                      className="text-[11px] mb-1 tabnum"
                      style={{ color: "var(--text-muted)" }}
                    >
                      {pub.authors} ({pub.year})
                    </p>
                    <p
                      className="text-[11px]"
                      style={{
                        fontFamily: "var(--font-mono)",
                        color: "var(--text-subtle)",
                        letterSpacing: "0.02em",
                      }}
                    >
                      {pub.venue}
                      {pub.note && ` · ${pub.note}`}
                    </p>
                    {pub.link && (
                      <a
                        href={pub.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-[11px] mt-2 transition-opacity hover:opacity-70 link-underline"
                        style={{
                          fontFamily: "var(--font-mono)",
                          color: "var(--accent)",
                        }}
                      >
                        View paper <ArrowUpRight size={9} />
                      </a>
                    )}
                  </article>
                </StaggerItem>
              ))}
            </Stagger>

            <h3
              className="text-[10px] uppercase tracking-[0.15em] mb-5 mt-10"
              style={{ fontFamily: "var(--font-mono)", color: "var(--text-subtle)" }}
            >
              Certifications
            </h3>
            <Stagger className="space-y-3">
              {certifications.map((cert, i) => (
                <StaggerItem key={i}>
                  <div className="flex items-start gap-3">
                    <span
                      className="mt-[0.3rem] w-1 h-1 shrink-0"
                      style={{ background: "var(--accent)", borderRadius: "1px" }}
                      aria-hidden="true"
                    />
                    <div>
                      <p className="text-sm" style={{ color: "var(--foreground)" }}>
                        {cert.title}
                      </p>
                      <p
                        className="text-[11px] mt-0.5"
                        style={{
                          fontFamily: "var(--font-mono)",
                          color: "var(--text-subtle)",
                          letterSpacing: "0.04em",
                        }}
                      >
                        {cert.issuer}
                      </p>
                    </div>
                  </div>
                </StaggerItem>
              ))}
            </Stagger>
          </div>

          {/* R&D */}
          <div>
            <h3
              className="text-[10px] uppercase tracking-[0.15em] mb-7"
              style={{ fontFamily: "var(--font-mono)", color: "var(--text-subtle)" }}
            >
              R&D Projects
            </h3>
            <Stagger className="space-y-6">
              {research.map((r, i) => (
                <StaggerItem key={i}>
                  <article className="pb-6" style={{ borderBottom: "1px solid var(--border)" }}>
                    <div className="flex items-start justify-between gap-2 mb-2">
                      <p
                        className="text-sm font-semibold"
                        style={{
                          fontFamily: "var(--font-display)",
                          color: "var(--foreground)",
                          letterSpacing: "-0.01em",
                        }}
                      >
                        {r.title}
                      </p>
                      {r.confidential && (
                        <span
                          className="inline-flex items-center gap-1 text-[9px] uppercase tracking-[0.08em] px-1.5 h-4 shrink-0"
                          style={{
                            fontFamily: "var(--font-mono)",
                            background: "var(--bg-muted)",
                            border: "1px solid var(--border-rule)",
                            color: "var(--text-subtle)",
                            borderRadius: "var(--radius-pill)",
                          }}
                        >
                          <Lock size={7} />
                          Confidential
                        </span>
                      )}
                    </div>
                    <p className="text-sm" style={{ color: "var(--text-muted)", lineHeight: 1.6 }}>
                      {r.description}
                    </p>
                  </article>
                </StaggerItem>
              ))}
            </Stagger>
          </div>
        </div>
      </div>
    </section>
  );
}
