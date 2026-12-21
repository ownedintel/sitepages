import type { VercelRequest, VercelResponse } from "@vercel/node";

const MODEL_ID = process.env.MODEL_ID ?? "perplexity/pplx-decider-v1.3";
const AI_GATEWAY_API_KEY = process.env.AI_GATEWAY_API_KEY ?? "";
const GATEWAY_URL = "https://gateway.ai.vercel.com/v1/decide";
const TIMEOUT_MS = 15_000;
const ALLOWED_ORIGIN = process.env.ALLOWED_ORIGIN ?? "https://agileintelligency.com";

// --- Validation ---

const KEY_PATTERN = /^[a-z0-9_]{1,40}$/;

interface Question {
  type: string;
  instructions: string;
  criteria?: Record<string, string> | string[];
}

function validate(body: Record<string, unknown>): { ok: boolean; error?: string; details?: string } {
  const state = body.state;
  if (typeof state !== "string" || state.trim().length === 0) {
    return { ok: false, error: "invalid_request", details: "State must be a non-empty string." };
  }
  if (state.length > 32_000) {
    return { ok: false, error: "too_long", details: "State exceeds 32,000 characters." };
  }

  const questions = body.questions;
  if (!questions || typeof questions !== "object" || Array.isArray(questions)) {
    return { ok: false, error: "invalid_request", details: "Questions must be a keyed object." };
  }

  const keys = Object.keys(questions as object);
  if (keys.length === 0 || keys.length > 10) {
    return { ok: false, error: "invalid_request", details: "1–10 questions required." };
  }

  for (const key of keys) {
    if (!KEY_PATTERN.test(key)) {
      return { ok: false, error: "invalid_request", details: `Key "${key}" is invalid.` };
    }
    const q = (questions as Record<string, Question>)[key];
    if (!q || typeof q !== "object") {
      return { ok: false, error: "invalid_request", details: `Question "${key}" is invalid.` };
    }
    if (!["boolean", "choice", "score"].includes(q.type)) {
      return { ok: false, error: "invalid_request", details: `Question "${key}": type must be boolean, choice, or score.` };
    }
    if (typeof q.instructions !== "string" || q.instructions.trim().length === 0) {
      return { ok: false, error: "invalid_request", details: `Question "${key}": instructions required.` };
    }
    if (q.instructions.length > 500) {
      return { ok: false, error: "invalid_request", details: `Question "${key}": instructions too long.` };
    }
    if (q.type === "choice") {
      if (!q.criteria || typeof q.criteria !== "object" || Array.isArray(q.criteria)) {
        return { ok: false, error: "invalid_request", details: `Question "${key}": choice needs a criteria object.` };
      }
      const n = Object.keys(q.criteria).length;
      if (n < 2 || n > 50) {
        return { ok: false, error: "invalid_request", details: `Question "${key}": 2–50 options required.` };
      }
    }
    if (q.type === "score") {
      if (!Array.isArray(q.criteria)) {
        return { ok: false, error: "invalid_request", details: `Question "${key}": score needs a criteria array.` };
      }
      if (q.criteria.length < 2 || q.criteria.length > 10) {
        return { ok: false, error: "invalid_request", details: `Question "${key}": 2–10 levels required.` };
      }
    }
  }

  if (body.images !== undefined) {
    if (!Array.isArray(body.images) || body.images.length > 2) {
      return { ok: false, error: "invalid_request", details: "At most 2 images." };
    }
  }

  return { ok: true };
}

// --- Handler ---

export default async function handler(req: VercelRequest, res: VercelResponse) {
  // CORS
  res.setHeader("Access-Control-Allow-Origin", ALLOWED_ORIGIN);
  res.setHeader("Access-Control-Allow-Methods", "POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");
  res.setHeader("Access-Control-Max-Age", "86400");

  if (req.method === "OPTIONS") {
    return res.status(204).end();
  }

  if (req.method !== "POST") {
    return res.status(405).json({ error: "method_not_allowed" });
  }

  // Parse
  const body = req.body;
  if (!body || typeof body !== "object") {
    return res.status(400).json({ error: "invalid_request", details: "Invalid JSON." });
  }

  // Validate
  const v = validate(body);
  if (!v.ok) {
    return res.status(v.error === "too_long" ? 413 : 400).json({ error: v.error, details: v.details });
  }

  if (!AI_GATEWAY_API_KEY) {
    return res.status(503).json({ error: "unavailable", details: "API key not configured." });
  }

  // Build gateway request
  const gatewayBody: Record<string, unknown> = {
    model: MODEL_ID,
    state: body.state,
    questions: body.questions,
  };
  if (Array.isArray(body.images) && body.images.length > 0) {
    gatewayBody.images = body.images;
  }

  // Call AI Gateway
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);
  const start = Date.now();

  try {
    const gwRes = await fetch(GATEWAY_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${AI_GATEWAY_API_KEY}`,
      },
      body: JSON.stringify(gatewayBody),
      signal: controller.signal,
    });

    const latencyMs = Date.now() - start;

    if (gwRes.status === 429) {
      const retryAfter = gwRes.headers.get("Retry-After");
      return res.status(503).json({ error: "busy", retryAfterS: parseInt(retryAfter ?? "5", 10) });
    }

    if (!gwRes.ok) {
      return res.status(503).json({ error: "unavailable" });
    }

    const data = await gwRes.json();

    return res.status(200).json({
      answers: data.answers,
      model: MODEL_ID,
      latencyMs,
      inputTokens: data.usage?.input_tokens ?? 0,
    });
  } catch (err) {
    if (err instanceof Error && err.name === "AbortError") {
      return res.status(504).json({ error: "timeout", details: "Request timed out." });
    }
    console.error("Gateway error:", err);
    return res.status(503).json({ error: "unavailable" });
  } finally {
    clearTimeout(timer);
  }
}
