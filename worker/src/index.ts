import { Hono } from "hono";
import { cors } from "hono/cors";
import type { Env, DecideRequestBody } from "./types";
import { validateRequest } from "./lib/validate";
import { callDecide, GatewayError } from "./lib/gateway";

type HonoEnv = { Bindings: Env };

const app = new Hono<HonoEnv>();

// --- CORS ---
app.use(
  "/api/*",
  cors({
    origin: (origin, c) => {
      const allowed = c.env.ALLOWED_ORIGIN;
      if (
        origin === allowed ||
        origin === "http://localhost:3000" ||
        origin === "http://localhost:3001"
      ) {
        return origin;
      }
      return "";
    },
    allowMethods: ["POST", "OPTIONS"],
    allowHeaders: ["Content-Type"],
    maxAge: 86400,
  })
);

// --- POST /api/decide ---
app.post("/api/decide", async (c) => {
  const env = c.env;

  // Parse body
  let body: DecideRequestBody;
  try {
    body = await c.req.json<DecideRequestBody>();
  } catch {
    return c.json({ error: "invalid_request", details: "Invalid JSON." }, 400);
  }

  // Validate
  const validation = validateRequest(body);
  if (!validation.ok) {
    return c.json(
      { error: validation.error, details: validation.details },
      validation.error === "too_long" ? 413 : 400
    );
  }

  const { state, questions, images } = body;

  // Call the Gateway
  try {
    const result = await callDecide(env.AI_GATEWAY_API_KEY, env.MODEL_ID, state, questions, images);
    return c.json({
      answers: result.answers,
      model: env.MODEL_ID,
      latencyMs: result.latencyMs,
      inputTokens: result.inputTokens,
    });
  } catch (err) {
    if (err instanceof GatewayError) {
      if (err.message === "rate_limited") {
        return c.json(
          { error: "busy", retryAfterS: parseInt(err.retryAfter ?? "5", 10) },
          503
        );
      }
    }
    console.error("Gateway error:", err);
    return c.json({ error: "unavailable" }, 503);
  }
});

export default { fetch: app.fetch };
