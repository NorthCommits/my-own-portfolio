"use client";

import { useEffect, useRef, useState } from "react";
import { useInView, useReducedMotion } from "motion/react";

const CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
const TICK_MS = 40;
const SETTLE_PER_CHAR = 3; // ticks each char stays scrambled before settling

interface ScrambleTextProps {
  text: string;
  className?: string;
  style?: React.CSSProperties;
  as?: "h1" | "h2" | "h3" | "p" | "span";
  delay?: number; // ms before starting
}

export function ScrambleText({
  text,
  className,
  style,
  as: Tag = "span",
  delay = 0,
}: ScrambleTextProps) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const [display, setDisplay] = useState(text);
  const played = useRef(false);

  useEffect(() => {
    if (!inView || played.current || reduce) return;
    played.current = true;

    let frame = 0;
    const totalFrames = text.length * SETTLE_PER_CHAR + 10;
    let raf: ReturnType<typeof setTimeout>;

    const tick = () => {
      frame++;
      const settled = Math.floor((frame - 10) / SETTLE_PER_CHAR);
      setDisplay(
        text
          .split("")
          .map((ch, i) => {
            if (ch === " ") return " ";
            if (i < settled) return ch;
            return CHARS[Math.floor(Math.random() * CHARS.length)];
          })
          .join("")
      );
      if (frame < totalFrames) {
        raf = setTimeout(tick, TICK_MS);
      } else {
        setDisplay(text);
      }
    };

    const timer = setTimeout(tick, delay);
    return () => {
      clearTimeout(timer);
      clearTimeout(raf);
    };
  }, [inView, text, reduce, delay]);

  return (
    <Tag
      ref={ref as React.RefObject<HTMLHeadingElement & HTMLParagraphElement & HTMLSpanElement>}
      className={className}
      style={style}
      aria-label={text}
    >
      <span aria-hidden="true">{display}</span>
    </Tag>
  );
}
