import { NextResponse } from "next/server";
import { validateRequest } from "@/lib/validate";
import type { DecideRequest, Question, Answer } from "@/lib/demo-types";

const MODEL_ID = process.env.MODEL_ID ?? "perplexity/pplx-decider-v1.3";
const AI_GATEWAY_API_KEY = process.env.AI_GATEWAY_API_KEY ?? "";
const GATEWAY_URL = "https://gateway.ai.vercel.com/v1/decide";
const TIMEOUT_MS = 15_000;

interface GatewayResponse {
  answers: Record<string, Answer>;
  usage: { input_tokens: number; output_tokens: number };
}

export async function POST(request: Request) {
  // Parse body
  let body: DecideRequest;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { error: "invalid_request", details: "Invalid JSON." },
      { status: 400 }
    );
  }

  // Validate
  const validation = validateRequest(body);
  if (!validation.ok) {
    return NextResponse.json(
      { error: validation.error, details: validation.details },
      { status: validation.error === "too_long" ? 413 : 400 }
    );
  }

  if (!AI_GATEWAY_API_KEY) {
    return NextResponse.json(
      { error: "unavailable", details: "API key not configured." },
      { status: 503 }
    );
  }

  // Build gateway request
  const gatewayBody: {
    model: string;
    state: string;
    questions: Record<string, Question>;
    images?: string[];
  } = {
    model: MODEL_ID,
    state: body.state,
    questions: body.questions,
  };
  if (body.images?.length) {
    gatewayBody.images = body.images;
  }

  // Call AI Gateway
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);
  const start = Date.now();

  try {
    const res = await fetch(GATEWAY_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${AI_GATEWAY_API_KEY}`,
      },
      body: JSON.stringify(gatewayBody),
      signal: controller.signal,
    });

    const latencyMs = Date.now() - start;

    if (res.status === 429) {
      const retryAfter = res.headers.get("Retry-After");
      return NextResponse.json(
        { error: "busy", retryAfterS: parseInt(retryAfter ?? "5", 10) },
        { status: 503 }
      );
    }

    if (!res.ok) {
      return NextResponse.json({ error: "unavailable" }, { status: 503 });
    }

    const data: GatewayResponse = await res.json();

    return NextResponse.json({
      answers: data.answers,
      model: MODEL_ID,
      latencyMs,
      inputTokens: data.usage?.input_tokens ?? 0,
    });
  } catch (err) {
    if (err instanceof Error && err.name === "AbortError") {
      return NextResponse.json(
        { error: "timeout", details: "Request timed out." },
        { status: 504 }
      );
    }
    console.error("Gateway error:", err);
    return NextResponse.json({ error: "unavailable" }, { status: 503 });
  } finally {
    clearTimeout(timer);
  }
}
