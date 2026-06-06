import Link from "next/link";

export default function NotFound() {
  return (
    <div
      className="min-h-screen flex flex-col items-center justify-center px-6 text-center"
      style={{ background: "var(--background)" }}
    >
      <p
        className="text-[10px] uppercase tracking-[0.2em] mb-6"
        style={{ fontFamily: "var(--font-mono)", color: "var(--accent)", letterSpacing: "0.2em" }}
      >
        404
      </p>
      <h1
        className="font-extrabold mb-4"
        style={{
          fontFamily: "var(--font-display)",
          fontSize: "clamp(2.5rem, 8vw, 5rem)",
          letterSpacing: "-0.045em",
          lineHeight: "1",
          color: "var(--foreground)",
        }}
      >
        Page not found
      </h1>
      <p
        className="text-sm mb-10 max-w-[28ch]"
        style={{ color: "var(--text-muted)", lineHeight: 1.6 }}
      >
        This page doesn't exist. Let me take you back.
      </p>
      <Link
        href="/"
        className="inline-flex items-center h-10 px-5 text-sm font-medium transition-opacity hover:opacity-80"
        style={{
          background: "var(--accent)",
          color: "#fff",
          borderRadius: "var(--radius-btn)",
          fontFamily: "var(--font-mono)",
          fontSize: "0.7rem",
          letterSpacing: "0.08em",
          textTransform: "uppercase",
        }}
      >
        Go home
      </Link>
    </div>
  );
}
