"use client";

import { useState, useTransition } from "react";
import { useReducedMotion } from "motion/react";
import { ArrowUpRight, Mail, CheckCircle, AlertCircle } from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "./icons";
import { identity } from "@/data/content";
import { sendContact } from "@/app/actions";
import { Reveal } from "./motion/reveal";
import { SectionHeading } from "./section-heading";

type Status = "idle" | "loading" | "success" | "error";

export function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [errMsg, setErrMsg] = useState("");
  const [isPending, startTransition] = useTransition();
  const reduce = useReducedMotion();

  const mailtoFallback = () => {
    const subject = encodeURIComponent(`Message from ${name || "your portfolio"}`);
    const body = encodeURIComponent(`${message}\n\n-- ${name}\n${email}`);
    window.location.href = `mailto:${identity.email}?subject=${subject}&body=${body}`;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    setStatus("loading");
    startTransition(async () => {
      const result = await sendContact({ name, email, message });
      if (result.error === "no_api_key") { mailtoFallback(); setStatus("idle"); return; }
      if (result.ok) { setStatus("success"); setName(""); setEmail(""); setMessage(""); }
      else { setStatus("error"); setErrMsg(result.error ?? "Something went wrong."); }
    });
  };

  const fieldStyle = {
    background: "var(--surface)",
    border: "1px solid var(--border-rule)",
    color: "var(--foreground)",
    borderRadius: "var(--radius-card)",
    padding: "0.625rem 0.875rem",
    fontSize: "0.875rem",
    outline: "none",
    width: "100%",
    transition: "border-color 0.12s",
    fontFamily: "var(--font-sans)",
  } as const;

  return (
    <section id="contact" className="py-28" style={{ scrollMarginTop: "52px" }}>
      <div className="mx-auto px-6" style={{ maxWidth: "1100px" }}>
        <div className="grid md:grid-cols-2 gap-16">
          <div>
            <SectionHeading index="08" label="Get in touch" title="Let's build something." />

            <p
              className="text-sm mb-10"
              style={{ color: "var(--text-muted)", lineHeight: 1.65, maxWidth: "36ch" }}
            >
              Actively looking for AI/ML and GenAI roles in India and Dubai. If you have something interesting, reach out.
            </p>

            <div className="space-y-3">
              <a
                href={`mailto:${identity.email}`}
                className="flex items-center gap-3 text-sm transition-opacity hover:opacity-70 group"
                style={{ color: "var(--text-muted)" }}
              >
                <span
                  className="w-7 h-7 flex items-center justify-center"
                  style={{
                    border: "1px solid var(--border-rule)",
                    color: "var(--text-subtle)",
                    borderRadius: "var(--radius-pill)",
                  }}
                >
                  <Mail size={12} strokeWidth={1.5} />
                </span>
                <span
                  className="link-underline text-[11px] uppercase tracking-[0.08em]"
                  style={{ fontFamily: "var(--font-mono)" }}
                >
                  {identity.email}
                </span>
              </a>
              <a
                href={identity.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-sm transition-opacity hover:opacity-70"
                style={{ color: "var(--text-muted)" }}
              >
                <span
                  className="w-7 h-7 flex items-center justify-center"
                  style={{ border: "1px solid var(--border-rule)", borderRadius: "var(--radius-pill)" }}
                >
                  <LinkedInIcon style={{ width: 12, height: 12 }} />
                </span>
                <span
                  className="link-underline text-[11px] uppercase tracking-[0.08em]"
                  style={{ fontFamily: "var(--font-mono)", color: "var(--text-muted)" }}
                >
                  LinkedIn
                </span>
                <ArrowUpRight size={10} className="opacity-40" />
              </a>
              <a
                href={identity.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-sm transition-opacity hover:opacity-70"
                style={{ color: "var(--text-muted)" }}
              >
                <span
                  className="w-7 h-7 flex items-center justify-center"
                  style={{ border: "1px solid var(--border-rule)", borderRadius: "var(--radius-pill)" }}
                >
                  <GitHubIcon style={{ width: 12, height: 12 }} />
                </span>
                <span
                  className="link-underline text-[11px] uppercase tracking-[0.08em]"
                  style={{ fontFamily: "var(--font-mono)", color: "var(--text-muted)" }}
                >
                  GitHub
                </span>
                <ArrowUpRight size={10} className="opacity-40" />
              </a>
            </div>
          </div>

          <Reveal delay={0.12}>
            {status === "success" ? (
              <div className="flex flex-col items-center justify-center h-full gap-4 py-16 text-center">
                <CheckCircle size={32} style={{ color: "var(--accent)" }} strokeWidth={1.5} />
                <p
                  className="text-base font-bold"
                  style={{ fontFamily: "var(--font-display)", letterSpacing: "-0.02em" }}
                >
                  Message sent.
                </p>
                <p className="text-sm" style={{ color: "var(--text-muted)" }}>
                  I'll get back to you shortly.
                </p>
                <button
                  onClick={() => setStatus("idle")}
                  className="text-[11px] mt-2 link-underline"
                  style={{ fontFamily: "var(--font-mono)", color: "var(--text-subtle)" }}
                >
                  Send another
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4" noValidate>
                <div>
                  <label
                    htmlFor="c-name"
                    className="block text-[10px] uppercase tracking-[0.12em] mb-2"
                    style={{ fontFamily: "var(--font-mono)", color: "var(--text-subtle)" }}
                  >
                    Name
                  </label>
                  <input
                    id="c-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your name"
                    style={fieldStyle}
                    onFocus={(e) => (e.target.style.borderColor = "var(--border-accent)")}
                    onBlur={(e) => (e.target.style.borderColor = "var(--border-rule)")}
                  />
                </div>
                <div>
                  <label
                    htmlFor="c-email"
                    className="block text-[10px] uppercase tracking-[0.12em] mb-2"
                    style={{ fontFamily: "var(--font-mono)", color: "var(--text-subtle)" }}
                  >
                    Email
                  </label>
                  <input
                    id="c-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@company.com"
                    style={fieldStyle}
                    onFocus={(e) => (e.target.style.borderColor = "var(--border-accent)")}
                    onBlur={(e) => (e.target.style.borderColor = "var(--border-rule)")}
                  />
                </div>
                <div>
                  <label
                    htmlFor="c-msg"
                    className="block text-[10px] uppercase tracking-[0.12em] mb-2"
                    style={{ fontFamily: "var(--font-mono)", color: "var(--text-subtle)" }}
                  >
                    Message
                  </label>
                  <textarea
                    id="c-msg"
                    required
                    rows={5}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Tell me what you're building…"
                    style={{ ...fieldStyle, resize: "vertical" }}
                    onFocus={(e) => (e.target.style.borderColor = "var(--border-accent)")}
                    onBlur={(e) => (e.target.style.borderColor = "var(--border-rule)")}
                  />
                </div>

                {status === "error" && (
                  <div
                    className="flex items-center gap-2 text-xs p-3"
                    style={{
                      background: "rgba(239,68,68,0.06)",
                      border: "1px solid rgba(239,68,68,0.2)",
                      color: "#f87171",
                      borderRadius: "var(--radius-card)",
                    }}
                    role="alert"
                  >
                    <AlertCircle size={11} />
                    {errMsg}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={isPending || !name || !email || !message}
                  className="w-full h-10 text-[11px] uppercase tracking-[0.1em] font-medium transition-all hover:opacity-85 disabled:opacity-30 disabled:cursor-not-allowed"
                  style={{
                    fontFamily: "var(--font-mono)",
                    background: "var(--accent)",
                    color: "#fff",
                    borderRadius: "var(--radius-btn)",
                  }}
                >
                  {isPending ? "Sending…" : "Send message"}
                </button>

                <p
                  className="text-[10px] text-center"
                  style={{ fontFamily: "var(--font-mono)", color: "var(--text-subtle)" }}
                >
                  No key?{" "}
                  <button
                    type="button"
                    className="link-underline hover:opacity-80"
                    style={{ color: "var(--accent)" }}
                    onClick={mailtoFallback}
                  >
                    Send via email client
                  </button>
                </p>
              </form>
            )}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
