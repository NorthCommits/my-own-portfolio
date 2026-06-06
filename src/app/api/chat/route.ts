import { streamText } from "ai";
import { headers } from "next/headers";
import { buildSystemPrompt } from "@/lib/build-system-prompt";
import { checkRateLimit } from "@/lib/rate-limiter";

const MAX_MESSAGES = 12;
const MAX_USER_MSG_CHARS = 1500;

function getClientIp(hdrs: Awaited<ReturnType<typeof headers>>): string {
  return (
    hdrs.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    hdrs.get("x-real-ip") ||
    "unknown"
  );
}

function getModel() {
  const key = process.env.ANTHROPIC_API_KEY || process.env.OPENAI_API_KEY;
  if (!key) return null;

  if (process.env.ANTHROPIC_API_KEY) {
    const { createAnthropic } = require("@ai-sdk/anthropic");
    const anthropic = createAnthropic({ apiKey: process.env.ANTHROPIC_API_KEY });
    return anthropic(process.env.CHAT_MODEL || "claude-haiku-4-5-20251001");
  }

  const { createOpenAI } = require("@ai-sdk/openai");
  const openai = createOpenAI({ apiKey: process.env.OPENAI_API_KEY });
  return openai(process.env.CHAT_MODEL || "gpt-4o-mini");
}

export async function POST(req: Request) {
  try {
    // Check API key first
    const model = getModel();
    if (!model) {
      return Response.json({ error: "unconfigured" }, { status: 503 });
    }

    // Rate limiting
    const hdrs = await headers();
    const ip = getClientIp(hdrs);
    const { allowed, message: rateLimitMsg } = checkRateLimit(ip);
    if (!allowed) {
      return Response.json({ error: "rate_limited", message: rateLimitMsg }, { status: 429 });
    }

    // Parse and validate body
    let body: unknown;
    try {
      body = await req.json();
    } catch {
      return Response.json({ error: "Invalid request body" }, { status: 400 });
    }

    if (
      typeof body !== "object" ||
      body === null ||
      !("messages" in body) ||
      !Array.isArray((body as { messages: unknown }).messages)
    ) {
      return Response.json({ error: "Missing messages array" }, { status: 400 });
    }

    const rawMessages = (body as { messages: unknown[] }).messages;

    // Cap history length
    const capped = rawMessages.slice(-MAX_MESSAGES);

    // Validate each message
    const validated: { role: "user" | "assistant"; content: string }[] = [];
    for (const m of capped) {
      if (
        typeof m !== "object" ||
        m === null ||
        typeof (m as { role?: unknown }).role !== "string" ||
        typeof (m as { content?: unknown }).content !== "string"
      ) {
        return Response.json({ error: "Invalid message format" }, { status: 400 });
      }
      const role = (m as { role: string }).role;
      const content = (m as { content: string }).content;

      if (role !== "user" && role !== "assistant") {
        return Response.json({ error: "Invalid role" }, { status: 400 });
      }
      if (role === "user" && content.length > MAX_USER_MSG_CHARS) {
        return Response.json(
          { error: `Message too long (max ${MAX_USER_MSG_CHARS} characters)` },
          { status: 400 }
        );
      }
      validated.push({ role, content });
    }

    if (validated.length === 0 || validated[validated.length - 1]?.role !== "user") {
      return Response.json({ error: "Last message must be from user" }, { status: 400 });
    }

    const systemPrompt = buildSystemPrompt();

    const result = await streamText({
      model,
      system: systemPrompt,
      messages: validated,
      maxTokens: 400,
      temperature: 0.4,
    });

    return result.toDataStreamResponse();
  } catch (err) {
    console.error("[/api/chat]", err);
    return Response.json(
      { error: "Something went wrong. Please try again." },
      { status: 500 }
    );
  }
}
