import { skills } from "@/data/content";
import { Stagger, StaggerItem } from "./motion/reveal";
import { SectionHeading } from "./section-heading";

export function Skills() {
  return (
    <section id="skills" className="py-28" style={{ scrollMarginTop: "52px" }}>
      <div className="mx-auto px-6" style={{ maxWidth: "1100px" }}>
        <SectionHeading index="03" label="Capabilities" title="Skills" />

        <Stagger className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-10">
          {Object.entries(skills).map(([category, items]) => (
            <StaggerItem key={category}>
              <div>
                <h3
                  className="text-[10px] uppercase tracking-[0.15em] mb-4"
                  style={{
                    fontFamily: "var(--font-mono)",
                    color: "var(--text-subtle)",
                  }}
                >
                  {category}
                </h3>
                <div className="flex flex-wrap gap-1.5">
                  {items.map((skill) => (
                    <span
                      key={skill}
                      className="text-[11px] px-2.5 py-1"
                      style={{
                        fontFamily: "var(--font-mono)",
                        background: "var(--surface)",
                        border: "1px solid var(--border-rule)",
                        color: "var(--text-muted)",
                        borderRadius: "var(--radius-pill)",
                        letterSpacing: "0.02em",
                      }}
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
