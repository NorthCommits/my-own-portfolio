import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "Swapnil Bhattacharya — AI/ML Engineer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OgImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "72px 80px",
          background: "#0a0a0a",
          fontFamily: "system-ui, sans-serif",
          position: "relative",
        }}
      >
        {/* Hairline rule at top */}
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            height: 3,
            background: "#ff3b2f",
          }}
        />

        {/* Eyebrow */}
        <div
          style={{
            color: "#ff3b2f",
            fontSize: 13,
            letterSpacing: "0.22em",
            textTransform: "uppercase",
            marginBottom: 28,
            fontFamily: "monospace",
          }}
        >
          AI / ML Engineer · Hyderabad, India
        </div>

        {/* Name */}
        <div
          style={{
            color: "#eaeaea",
            fontSize: 68,
            fontWeight: 800,
            letterSpacing: "-0.045em",
            lineHeight: 1.0,
            marginBottom: 28,
          }}
        >
          Swapnil
          <br />
          <span style={{ color: "#ff3b2f" }}>Bhattacharya</span>
        </div>

        {/* Tagline */}
        <div
          style={{
            color: "#555555",
            fontSize: 20,
            lineHeight: 1.5,
            maxWidth: 620,
            fontFamily: "monospace",
            letterSpacing: "0.04em",
          }}
        >
          GenAI · LLM Systems · Agentic AI · RAG · Multi-agent
        </div>

        {/* Bottom right — SB monogram */}
        <div
          style={{
            position: "absolute",
            bottom: 52,
            right: 80,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            width: 48,
            height: 48,
            border: "1px solid rgba(255,255,255,0.12)",
            color: "#eaeaea",
            fontSize: 16,
            fontWeight: 700,
            letterSpacing: "-0.04em",
          }}
        >
          SB
        </div>
      </div>
    ),
    { ...size }
  );
}
