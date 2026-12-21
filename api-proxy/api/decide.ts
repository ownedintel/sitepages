export const config = {
  runtime: "edge",
};

const MODEL_ID = process.env.MODEL_ID ?? "perplexity/pplx-decider-v1.3";
const AI_GATEWAY_API_KEY = process.env.AI_GATEWAY_API_KEY ?? "";
const GATEWAY_URL = "https://ai-gateway.vercel.sh/v1/decisions";
const TIMEOUT_MS = 15_000;
const ALLOWED_ORIGIN = process.env.ALLOWED_ORIGIN ?? "https://agileintelligency.com";

// --- Types ---

interface IncomingQuestion {
  type: string;
  instructions: string;
  criteria?: Record<string, string> | string[];
}

// --- Validation ---

const KEY_PATTERN = /^[a-z0-9_]{1,40}$/;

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
    const q = (questions as Record<string, IncomingQuestion>)[key];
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

// --- Transform: our format → Gateway Decisions API format ---

function buildGatewayRequest(body: Record<string, unknown>) {
  const questions = body.questions as Record<string, IncomingQuestion>;
  const questionKeys = Object.keys(questions);

  // Build input (string or message array with images)
  const images = body.images as string[] | undefined;
  let input: unknown;
  if (images && images.length > 0) {
    const content: unknown[] = [
      { type: "input_text", text: body.state as string },
    ];
    for (const img of images) {
      content.push({ type: "input_image", image_url: img, detail: "auto" });
    }
    input = [{ role: "user", content }];
  } else {
    input = body.state as string;
  }

  // Build questions array
  const apiQuestions = questionKeys.map((key) => {
    const q = questions[key];

    if (q.type === "boolean") {
      return {
        type: "predicate",
        name: key,
        instructions: q.instructions,
      };
    }

    if (q.type === "choice") {
      const criteria = q.criteria as Record<string, string>;
      return {
        type: "choice",
        name: key,
        instructions: q.instructions,
        choices: Object.entries(criteria).map(([value, description]) => ({
          value,
          description,
        })),
      };
    }

    if (q.type === "score") {
      const levels = q.criteria as string[];
      return {
        type: "score",
        name: key,
        instructions: q.instructions,
        levels: levels.map((label) => ({ label })),
      };
    }

    return { type: q.type, name: key, instructions: q.instructions };
  });

  return { model: MODEL_ID, input, questions: apiQuestions };
}

// --- Transform: Gateway response → our response format ---

interface GatewayAnswer {
  type: string;
  name: string;
  probability?: number;
  choice?: string;
  confidence?: number;
  score?: number;
  probabilities?: Array<{ value: unknown; label?: string; probability: number }>;
}

interface GatewayResponse {
  model: string;
  answers: GatewayAnswer[];
  usage?: { input_tokens: number; output_tokens: number; total_tokens: number };
}

function transformResponse(gw: GatewayResponse, latencyMs: number) {
  const answers: Record<string, unknown> = {};

  for (const a of gw.answers) {
    if (a.type === "predicate") {
      answers[a.name] = {
        type: "boolean",
        value: (a.probability ?? 0) > 0.5,
        probability: a.probability ?? 0,
      };
    } else if (a.type === "choice") {
      const probs: Record<string, number> = {};
      if (a.probabilities) {
        for (const p of a.probabilities) {
          probs[String(p.value)] = p.probability;
        }
      }
      answers[a.name] = {
        type: "choice",
        choice: a.choice,
        confidence: a.confidence ?? 0,
        probabilities: probs,
      };
    } else if (a.type === "score") {
      const probs: Record<string, number> = {};
      if (a.probabilities) {
        for (const p of a.probabilities) {
          probs[p.label ?? String(p.value)] = p.probability;
        }
      }
      answers[a.name] = {
        type: "score",
        score: a.score ?? 0,
        expectedLevel: a.score ?? 0,
        confidence: a.confidence ?? 0,
        probabilities: probs,
      };
    } else if (a.type === "refusal") {
      answers[a.name] = { type: "refusal" };
    }
  }

  return {
    answers,
    model: gw.model,
    latencyMs,
    inputTokens: gw.usage?.input_tokens ?? 0,
  };
}

// --- Helpers ---

function json(data: unknown, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      "Content-Type": "application/json",
      "Access-Control-Allow-Origin": ALLOWED_ORIGIN,
      "Access-Control-Allow-Methods": "POST, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type",
      "Access-Control-Max-Age": "86400",
    },
  });
}

// --- Handler ---

export default async function handler(request: Request) {
  // CORS preflight
  if (request.method === "OPTIONS") {
    return new Response(null, {
      status: 204,
      headers: {
        "Access-Control-Allow-Origin": ALLOWED_ORIGIN,
        "Access-Control-Allow-Methods": "POST, OPTIONS",
        "Access-Control-Allow-Headers": "Content-Type",
        "Access-Control-Max-Age": "86400",
      },
    });
  }

  if (request.method !== "POST") {
    return json({ error: "method_not_allowed" }, 405);
  }

  // Parse
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return json({ error: "invalid_request", details: "Invalid JSON." }, 400);
  }

  // Validate
  const v = validate(body);
  if (!v.ok) {
    return json({ error: v.error, details: v.details }, v.error === "too_long" ? 413 : 400);
  }

  if (!AI_GATEWAY_API_KEY) {
    return json({ error: "unavailable", details: "API key not configured." }, 503);
  }

  // Build gateway request
  const gatewayBody = buildGatewayRequest(body);

  // Call AI Gateway Decisions API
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
      return json({ error: "busy", retryAfterS: parseInt(retryAfter ?? "5", 10) }, 503);
    }

    if (!gwRes.ok) {
      const errText = await gwRes.text().catch(() => "");
      console.error("Gateway error:", gwRes.status, errText.slice(0, 500));
      return json({ error: "unavailable" }, 503);
    }

    const data: GatewayResponse = await gwRes.json();
    return json(transformResponse(data, latencyMs));
  } catch (err) {
    if (err instanceof Error && err.name === "AbortError") {
      return json({ error: "timeout", details: "Request timed out." }, 504);
    }
    console.error("Gateway error:", err);
    return json({ error: "unavailable" }, 503);
  } finally {
    clearTimeout(timer);
  }
}
