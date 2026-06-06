"use client";

import { useChat } from "ai/react";
import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import { ArrowUp, RotateCcw } from "lucide-react";
import { chatStarterChips, chatFallbackAnswers } from "@/data/content";

// Simple inline markdown renderer — bold, code, paragraphs, links
function MarkdownText({ text }: { text: string }) {
  const parts = text.split(/\n\n+/);
  return (
    <>
      {parts.map((para, pi) => {
        const segments = para.split(/(\*\*[^*]+\*\*|`[^`]+`|\[.*?\]\(.*?\))/g);
        return (
          <p key={pi} className={pi > 0 ? "mt-3" : ""}>
            {segments.map((seg, si) => {
              if (seg.startsWith("**") && seg.endsWith("**")) {
                return <strong key={si} style={{ color: "var(--foreground)", fontWeight: 600 }}>{seg.slice(2, -2)}</strong>;
              }
              if (seg.startsWith("`") && seg.endsWith("`")) {
                return (
                  <code
                    key={si}
                    className="text-[0.8em] px-1 py-0.5"
                    style={{
                      background: "rgba(255,255,255,0.06)",
                      border: "1px solid var(--border-rule)",
                      fontFamily: "var(--font-mono)",
                      borderRadius: "3px",
                    }}
                  >
                    {seg.slice(1, -1)}
                  </code>
                );
              }
              const linkMatch = seg.match(/^\[(.+?)\]\((.+?)\)$/);
              if (linkMatch) {
                return (
                  <a
                    key={si}
                    href={linkMatch[2]}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline underline-offset-2 hover:opacity-80"
                    style={{ color: "var(--accent)" }}
                  >
                    {linkMatch[1]}
                  </a>
                );
              }
              return <span key={si}>{seg}</span>;
            })}
          </p>
        );
      })}
    </>
  );
}

function ThinkingDots() {
  return (
    <span className="inline-flex items-center gap-1" aria-label="Thinking…">
      {[0, 1, 2].map((i) => (
        <motion.span
          key={i}
          className="w-1.5 h-1.5"
          style={{ background: "var(--text-subtle)", borderRadius: "1px" }}
          animate={{ opacity: [0.3, 1, 0.3] }}
          transition={{ duration: 1.2, repeat: Infinity, delay: i * 0.18 }}
        />
      ))}
    </span>
  );
}

function FallbackPanel() {
  const reduce = useReducedMotion();
  const [answer, setAnswer] = useState<{ q: string; a: string } | null>(null);

  return (
    <div
      style={{
        background: "var(--surface)",
        border: "1px solid var(--border-rule)",
        borderRadius: "var(--radius-card)",
        overflow: "hidden",
      }}
    >
      <div className="p-5">
        <p
          className="text-[10px] uppercase tracking-[0.14em] mb-4"
          style={{ fontFamily: "var(--font-mono)", color: "var(--text-subtle)" }}
        >
          Common questions
        </p>
        <div className="flex flex-wrap gap-2 mb-5">
          {chatStarterChips.map((chip) => (
            <button
              key={chip}
              onClick={() => setAnswer({ q: chip, a: chatFallbackAnswers[chip] ?? "" })}
              className="text-[11px] px-3 py-1.5 transition-all hover:opacity-80"
              style={{
                fontFamily: "var(--font-mono)",
                background: answer?.q === chip ? "rgba(255,59,47,0.08)" : "var(--bg-muted, rgba(255,255,255,0.04))",
                border: `1px solid ${answer?.q === chip ? "var(--border-accent)" : "var(--border-rule)"}`,
                color: answer?.q === chip ? "var(--accent)" : "var(--text-muted)",
                borderRadius: "var(--radius-pill)",
                letterSpacing: "0.02em",
              }}
            >
              {chip}
            </button>
          ))}
        </div>
        <AnimatePresence mode="wait">
          {answer && (
            <motion.div
              key={answer.q}
              initial={reduce ? false : { opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="p-4 text-sm"
              style={{
                background: "rgba(255,59,47,0.04)",
                border: "1px solid var(--border-accent)",
                color: "var(--text-muted)",
                lineHeight: "1.65",
                borderRadius: "var(--radius-card)",
              }}
            >
              <MarkdownText text={answer.a} />
            </motion.div>
          )}
        </AnimatePresence>
        <p
          className="mt-5 text-[11px]"
          style={{ fontFamily: "var(--font-mono)", color: "var(--text-subtle)" }}
        >
          Live AI answers enabled once a key is configured ·{" "}
          <a
            href="#contact"
            className="link-underline hover:opacity-80"
            style={{ color: "var(--accent)" }}
            onClick={(e) => {
              e.preventDefault();
              document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" });
            }}
          >
            Contact Swapnil
          </a>
        </p>
      </div>
    </div>
  );
}

export function Chat() {
  const reduce = useReducedMotion();
  const [unconfigured, setUnconfigured] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  const { messages, input, handleInputChange, handleSubmit, isLoading, error, reload, setInput } =
    useChat({
      api: "/api/chat",
      onError: (err) => {
        const msg = (err as { message?: string }).message ?? "";
        if (msg.includes("503") || msg.includes("unconfigured")) {
          setUnconfigured(true);
        }
      },
    });

  useEffect(() => {
    if (!messages.length && !isLoading) return;
    const el = containerRef.current;
    if (!el) return;
    const distanceFromBottom = el.scrollHeight - el.scrollTop - el.clientHeight;
    if (distanceFromBottom < 120) {
      el.scrollTop = el.scrollHeight;
    }
  }, [messages, isLoading]);

  const submitChip = (chip: string) => {
    setInput(chip);
    setTimeout(() => {
      const form = document.getElementById("chat-form") as HTMLFormElement | null;
      form?.requestSubmit();
    }, 0);
  };

  const isErrorMsg = error && !isLoading;
  const isEmpty = messages.length === 0;

  if (unconfigured) return <FallbackPanel />;

  return (
    <div
      className="flex flex-col overflow-hidden"
      style={{
        background: "var(--surface)",
        border: "1px solid var(--border-rule)",
        borderRadius: "var(--radius-card)",
        minHeight: "400px",
        maxHeight: "560px",
      }}
    >
      {/* Messages */}
      <div
        ref={containerRef}
        className="flex-1 overflow-y-auto p-5 space-y-4"
        aria-live="polite"
        aria-label="Chat messages"
        role="log"
      >
        {isEmpty ? (
          <div>
            <p
              className="text-sm mb-5"
              style={{ color: "var(--text-muted)" }}
            >
              Ask anything about Swapnil's work, projects, or background.
            </p>
            <div className="flex flex-wrap gap-2">
              {chatStarterChips.map((chip) => (
                <motion.button
                  key={chip}
                  onClick={() => submitChip(chip)}
                  className="text-[11px] px-3 py-1.5 transition-all hover:opacity-80 text-left"
                  style={{
                    fontFamily: "var(--font-mono)",
                    background: "var(--bg-muted, rgba(255,255,255,0.04))",
                    border: "1px solid var(--border-rule)",
                    color: "var(--text-muted)",
                    borderRadius: "var(--radius-pill)",
                    letterSpacing: "0.02em",
                  }}
                  whileHover={reduce ? {} : { scale: 1.02 }}
                  whileTap={reduce ? {} : { scale: 0.98 }}
                >
                  {chip}
                </motion.button>
              ))}
            </div>
          </div>
        ) : (
          <AnimatePresence initial={false}>
            {messages.map((m) => (
              <motion.div
                key={m.id}
                initial={reduce ? false : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.22, ease: [0.25, 0.1, 0.25, 1] }}
                className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}
              >
                <div
                  className="max-w-[85%] px-4 py-2.5 text-sm"
                  style={{
                    background: m.role === "user" ? "var(--accent)" : "rgba(255,255,255,0.04)",
                    color: m.role === "user" ? "#fff" : "var(--text-muted)",
                    border: m.role === "user" ? "none" : "1px solid var(--border-rule)",
                    lineHeight: "1.65",
                    borderRadius: m.role === "user" ? "var(--radius-card)" : "var(--radius-card)",
                  }}
                >
                  {m.role === "user" ? m.content : <MarkdownText text={m.content} />}
                </div>
              </motion.div>
            ))}

            {isLoading && messages[messages.length - 1]?.role === "user" && (
              <motion.div
                key="thinking"
                initial={reduce ? false : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="flex justify-start"
              >
                <div
                  className="px-4 py-3"
                  style={{
                    background: "rgba(255,255,255,0.04)",
                    border: "1px solid var(--border-rule)",
                    borderRadius: "var(--radius-card)",
                  }}
                >
                  <ThinkingDots />
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        )}

        {isErrorMsg && (
          <div
            className="px-4 py-3 text-sm flex items-center justify-between gap-3"
            style={{
              background: "rgba(239,68,68,0.06)",
              border: "1px solid rgba(239,68,68,0.2)",
              color: "#f87171",
              borderRadius: "var(--radius-card)",
            }}
            role="alert"
          >
            <span>{error.message || "Something went wrong."}</span>
            <button
              onClick={() => reload()}
              aria-label="Retry"
              className="shrink-0 hover:opacity-80"
            >
              <RotateCcw size={13} />
            </button>
          </div>
        )}
      </div>

      <div style={{ borderTop: "1px solid var(--border-rule)" }} />

      {/* Input */}
      <form id="chat-form" onSubmit={handleSubmit} className="flex items-end gap-2 p-3">
        <textarea
          ref={inputRef}
          value={input}
          onChange={handleInputChange}
          placeholder="Ask about Swapnil's work…"
          rows={1}
          disabled={isLoading}
          aria-label="Your message"
          className="flex-1 resize-none text-sm px-3 py-2.5 outline-none transition-colors"
          style={{
            background: "rgba(255,255,255,0.03)",
            border: "1px solid var(--border-rule)",
            color: "var(--foreground)",
            maxHeight: "120px",
            lineHeight: "1.5",
            borderRadius: "var(--radius-card)",
            fontFamily: "var(--font-sans)",
            fontSize: "0.875rem",
          }}
          onFocus={(e) => (e.target.style.borderColor = "var(--border-accent)")}
          onBlur={(e) => (e.target.style.borderColor = "var(--border-rule)")}
          onKeyDown={(e) => {
            if (e.key === "Enter" && !e.shiftKey) {
              e.preventDefault();
              if (input.trim() && !isLoading) {
                const form = document.getElementById("chat-form") as HTMLFormElement;
                form?.requestSubmit();
              }
            }
          }}
          onInput={(e) => {
            const t = e.currentTarget;
            t.style.height = "auto";
            t.style.height = `${Math.min(t.scrollHeight, 120)}px`;
          }}
        />
        <button
          type="submit"
          disabled={isLoading || !input.trim()}
          aria-label="Send message"
          className="w-8 h-8 flex items-center justify-center shrink-0 transition-all disabled:opacity-30"
          style={{
            background: "var(--accent)",
            color: "#fff",
            borderRadius: "var(--radius-btn)",
          }}
        >
          <ArrowUp size={14} strokeWidth={2} />
        </button>
      </form>

      <p
        className="text-center text-[10px] pb-2.5"
        style={{ fontFamily: "var(--font-mono)", color: "var(--text-subtle)" }}
      >
        AI · grounded in Swapnil's CV · may make mistakes
      </p>
    </div>
  );
}
