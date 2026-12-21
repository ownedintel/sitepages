import type { Question, Answer } from "../types";

interface GatewayDecideRequest {
  model: string;
  state: string;
  questions: Record<string, Question>;
  images?: string[];
}

interface GatewayDecideResponse {
  answers: Record<string, Answer>;
  usage: { input_tokens: number; output_tokens: number };
}

/**
 * Call the Vercel AI Gateway's /v1/decide endpoint directly via HTTP.
 * This avoids the experimental `decide` helper and works in Workers.
 */
export async function callDecide(
  apiKey: string,
  modelId: string,
  state: string,
  questions: Record<string, Question>,
  images?: string[],
  timeoutMs = 15_000
): Promise<{
  answers: Record<string, Answer>;
  inputTokens: number;
  latencyMs: number;
}> {
  const body: GatewayDecideRequest = {
    model: modelId,
    state,
    questions,
  };
  if (images?.length) {
    body.images = images;
  }

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  const start = Date.now();

  try {
    const res = await fetch("https://gateway.ai.vercel.com/v1/decide", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify(body),
      signal: controller.signal,
    });

    const latencyMs = Date.now() - start;

    if (res.status === 429) {
      const retryAfter = res.headers.get("Retry-After");
      throw new GatewayError("rate_limited", 429, retryAfter);
    }

    if (res.status === 402 || res.status === 403) {
      throw new GatewayError("credit_exhausted", res.status);
    }

    if (!res.ok) {
      const text = await res.text().catch(() => "");
      throw new GatewayError(
        `gateway_error: ${res.status} ${text.slice(0, 200)}`,
        res.status
      );
    }

    const data: GatewayDecideResponse = await res.json();
    return {
      answers: data.answers,
      inputTokens: data.usage?.input_tokens ?? 0,
      latencyMs,
    };
  } finally {
    clearTimeout(timer);
  }
}

export class GatewayError extends Error {
  constructor(
    message: string,
    public readonly status: number,
    public readonly retryAfter?: string | null
  ) {
    super(message);
    this.name = "GatewayError";
  }
}
