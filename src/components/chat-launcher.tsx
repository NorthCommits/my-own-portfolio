"use client";

import { motion, useReducedMotion, useScroll } from "motion/react";
import { MessageCircle } from "lucide-react";
import { useEffect, useState } from "react";

export function ChatLauncher() {
  const reduce = useReducedMotion();
  const [visible, setVisible] = useState(false);
  const { scrollY } = useScroll();

  useEffect(() => {
    const unsub = scrollY.on("change", (y) => setVisible(y > 300));
    return unsub;
  }, [scrollY]);

  const scrollToChat = () => {
    document.querySelector("#ask")?.scrollIntoView({ behavior: reduce ? "auto" : "smooth" });
    setTimeout(() => {
      (document.querySelector("#ask textarea") as HTMLElement | null)?.focus();
    }, reduce ? 0 : 700);
  };

  return (
    <motion.div
      className="fixed bottom-6 right-6 z-40"
      initial={false}
      animate={{
        opacity: visible ? 1 : 0,
        scale: visible ? 1 : 0.85,
        pointerEvents: visible ? "auto" : "none",
      }}
      transition={{ duration: 0.2, ease: [0.25, 0.1, 0.25, 1] }}
    >
      <motion.button
        onClick={scrollToChat}
        className="flex items-center gap-2 h-9 px-4 text-[11px] font-medium uppercase tracking-[0.08em] shadow-lg"
        style={{
          background: "var(--accent)",
          color: "#fff",
          borderRadius: "var(--radius-btn)",
          fontFamily: "var(--font-mono)",
          boxShadow: "0 4px 24px rgba(255,59,47,0.3)",
        }}
        whileHover={reduce ? {} : { scale: 1.04 }}
        whileTap={reduce ? {} : { scale: 0.95 }}
        aria-label="Ask about my work"
      >
        <MessageCircle size={12} strokeWidth={2} />
        Ask my work
      </motion.button>
    </motion.div>
  );
}
