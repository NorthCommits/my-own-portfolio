import { education, positioning } from "@/data/content";
import { Reveal, Stagger, StaggerItem } from "./motion/reveal";
import { SectionHeading } from "./section-heading";

export function About() {
  const paragraphs = positioning.about.split("\n\n");

  return (
    <section id="about" className="py-28" style={{ scrollMarginTop: "52px" }}>
      <div className="mx-auto px-6" style={{ maxWidth: "1100px" }}>
        <div className="grid md:grid-cols-[1fr_1.4fr] gap-16 items-start">
          <div>
            <SectionHeading index="07" label="About" title="Who I am" />

            <h3
              className="text-[10px] uppercase tracking-[0.15em] mb-6"
              style={{ fontFamily: "var(--font-mono)", color: "var(--text-subtle)" }}
            >
              Education
            </h3>
            <Stagger className="space-y-6">
              {education.map((edu, i) => (
                <StaggerItem key={i}>
                  <div
                    className="pb-6"
                    style={{
                      borderBottom:
                        i < education.length - 1 ? "1px solid var(--border)" : "none",
                    }}
                  >
                    <p
                      className="text-sm font-bold mb-0.5"
                      style={{
                        fontFamily: "var(--font-display)",
                        letterSpacing: "-0.02em",
                        color: "var(--foreground)",
                      }}
                    >
                      {edu.institution}
                    </p>
                    <p className="text-sm mb-1" style={{ color: "var(--text-muted)" }}>
                      {edu.degree}
                    </p>
                    <p
                      className="tabnum text-[11px] mb-2"
                      style={{ color: "var(--text-subtle)" }}
                    >
                      {edu.period}
                    </p>
                    <p className="text-xs leading-relaxed" style={{ color: "var(--text-muted)" }}>
                      {edu.detail}
                    </p>
                  </div>
                </StaggerItem>
              ))}
            </Stagger>
          </div>

          <Reveal delay={0.15}>
            <div className="space-y-5 mt-2 md:mt-[calc(1rem+14px+16px+56px)]">
              {paragraphs.map((para, i) => (
                <p
                  key={i}
                  className="text-base leading-relaxed"
                  style={{
                    color: i === 0 ? "var(--foreground)" : "var(--text-muted)",
                    maxWidth: "62ch",
                    lineHeight: 1.65,
                  }}
                >
                  {para}
                </p>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
