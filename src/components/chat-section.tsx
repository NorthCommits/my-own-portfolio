import { Reveal } from "./motion/reveal";
import { Chat } from "./chat";

export function ChatSection() {
  return (
    <section id="ask" className="py-28" style={{ scrollMarginTop: "52px" }}>
      <div className="mx-auto px-6" style={{ maxWidth: "1100px" }}>
        <div className="grid md:grid-cols-[1fr_1.6fr] gap-12 items-start">
          {/* Left */}
          <Reveal>
            <p
              className="text-[10px] font-semibold uppercase tracking-[0.18em] mb-4"
              style={{ fontFamily: "var(--font-mono)", color: "var(--accent)" }}
            >
              04 — Interactive
            </p>
            <h2
              className="font-extrabold mb-4"
              style={{
                fontFamily: "var(--font-display)",
                letterSpacing: "-0.04em",
                fontSize: "clamp(1.9rem, 4.5vw, 3rem)",
                lineHeight: "1.06",
              }}
            >
              Ask about
              <br />
              my work
            </h2>
            <p
              className="text-sm"
              style={{ color: "var(--text-muted)", lineHeight: 1.7, maxWidth: "30ch" }}
            >
              Instead of reading a CV, ask it a question. Grounded answers from real experience — no hallucinated job titles or inflated metrics.
            </p>
          </Reveal>

          {/* Right */}
          <Reveal delay={0.12}>
            <Chat />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
