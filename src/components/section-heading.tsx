import { Reveal } from "./motion/reveal";

interface SectionHeadingProps {
  index: string;      // e.g. "01"
  label: string;      // e.g. "EXPERIENCE"
  title: string;      // e.g. "Selected Work"
  className?: string;
}

export function SectionHeading({ index, label, title, className }: SectionHeadingProps) {
  return (
    <Reveal className={className}>
      {/* Hairline rule above eyebrow */}
      <div className="section-rule mb-5" aria-hidden="true" />

      {/* Mono eyebrow: numbered */}
      <p
        className="text-[10px] uppercase tracking-[0.18em] mb-4 flex items-center gap-2"
        style={{
          fontFamily: "var(--font-mono)",
          color: "var(--text-subtle)",
        }}
      >
        <span style={{ color: "var(--accent)", fontVariantNumeric: "tabular-nums" }}>
          {index}
        </span>
        <span aria-hidden="true">—</span>
        {label}
      </p>

      {/* Display heading */}
      <h2
        className="font-bold mb-14"
        style={{
          fontFamily: "var(--font-display)",
          fontSize: "clamp(1.85rem, 4.5vw, 3rem)",
          letterSpacing: "-0.035em",
          lineHeight: 1.05,
        }}
      >
        {title}
      </h2>
    </Reveal>
  );
}
