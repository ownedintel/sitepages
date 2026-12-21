import { Hono } from "hono";
import { cors } from "hono/cors";
import type { Env, DecideRequestBody, RateLimitCheck } from "./types";
import { validateRequest, estimateTokens } from "./lib/validate";
import { verifyTurnstile } from "./lib/turnstile";
import { callDecide, GatewayError } from "./lib/gateway";
import { hmacHash, generateRequestId, monthlySalt } from "./lib/crypto";
import { writeLog, deleteLogByRequestId, purgeExpiredLogs } from "./lib/logger";

// Re-export Durable Object classes so wrangler can find them
export { RateLimiter } from "./durable-objects/rate-limiter";
export { CreditTracker } from "./durable-objects/credit-tracker";

type HonoEnv = { Bindings: Env };

const app = new Hono<HonoEnv>();

// --- CORS ---
app.use(
  "/api/*",
  cors({
    origin: (origin, c) => {
      const allowed = c.env.ALLOWED_ORIGIN;
      // Allow the configured origin and localhost for development
      if (
        origin === allowed ||
        origin === "http://localhost:3000" ||
        origin === "http://localhost:3001"
      ) {
        return origin;
      }
      return "";
    },
    allowMethods: ["POST", "GET", "OPTIONS"],
    allowHeaders: ["Content-Type"],
    exposeHeaders: ["X-Request-Id", "X-Requests-Before-Captcha"],
    maxAge: 86400,
  })
);

// --- POST /api/decide ---
app.post("/api/decide", async (c) => {
  const env = c.env;
  const requestId = generateRequestId();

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

  const { state, questions, images } = body.request;
  const questionCount = Object.keys(questions).length;
  const hasImages = !!(images && images.length > 0);

  // Visitor identification
  const ip = c.req.header("CF-Connecting-IP") ?? c.req.header("X-Forwarded-For") ?? "unknown";
  const ipPrefix = ip.includes(":") ? ip.replace(/:[\da-fA-F]{0,4}$/, "::/64") : ip;
  const salt = env.HMAC_SECRET + ":" + monthlySalt();
  const visitorIpHash = await hmacHash(salt, `ip:${ipPrefix}`);
  const cookieId = c.req.header("X-Visitor-Id") ?? null;
  const cookieHash = cookieId ? await hmacHash(salt, `cid:${cookieId}`) : null;
  const country = c.req.header("CF-IPCountry") ?? null;

  // Credit check
  const creditId = env.CREDIT_TRACKER.idFromName("global");
  const creditStub = env.CREDIT_TRACKER.get(creditId);
  const estimatedCost =
    (estimateTokens(state, questions) * parseFloat(env.COST_PER_MILLION_INPUT)) / 1_000_000;

  const creditRes = await creditStub.fetch(
    new Request(
      `https://credit/check?allowance=${env.FREE_CREDIT_USD}&margin=${env.SAFETY_MARGIN_USD}&cost=${estimatedCost}&globalHard=${env.MAX_REQUESTS_GLOBAL_PER_HOUR}`
    )
  );
  const credit = await creditRes.json<{ allowed: boolean; reason?: string }>();

  if (!credit.allowed) {
    const statusRes = await creditStub.fetch(
      new Request(
        `https://credit/status?allowance=${env.FREE_CREDIT_USD}&margin=${env.SAFETY_MARGIN_USD}`
      )
    );
    const status = await statusRes.json<{ resumesAt?: string }>();
    return c.json(
      {
        error: "paused",
        resumesAt: status.resumesAt,
        message: "The demo is paused until the next billing period.",
      },
      503
    );
  }

  // Rate limiting (check both IP and cookie keys)
  const freeLimit = env.FREE_REQUESTS_BEFORE_CAPTCHA;
  const hardLimit = env.MAX_REQUESTS_PER_VISITOR_PER_HOUR;

  const checkRateLimit = async (key: string): Promise<RateLimitCheck> => {
    const id = env.RATE_LIMITER.idFromName(key);
    const stub = env.RATE_LIMITER.get(id);
    const res = await stub.fetch(
      new Request(`https://rl/check?free=${freeLimit}&hard=${hardLimit}`)
    );
    return res.json<RateLimitCheck>();
  };

  const ipCheck = await checkRateLimit(visitorIpHash);
  const cookieCheck = cookieHash ? await checkRateLimit(cookieHash) : null;

  const captchaRequired = ipCheck.captchaRequired || (cookieCheck?.captchaRequired ?? false);
  const allowed = ipCheck.allowed && (cookieCheck?.allowed ?? true);
  const requestsBeforeCaptcha = Math.min(
    ipCheck.requestsBeforeCaptcha,
    cookieCheck?.requestsBeforeCaptcha ?? Infinity
  );

  if (!allowed) {
    c.header("X-Requests-Before-Captcha", "0");
    return c.json({ error: "rate_limited", retryAfterS: 60 }, 429);
  }

  if (captchaRequired) {
    if (!body.captchaToken) {
      c.header("X-Requests-Before-Captcha", "0");
      return c.json({ error: "captcha_required" }, 429);
    }

    const turnstile = await verifyTurnstile(body.captchaToken, ip, env.TURNSTILE_SECRET_KEY);
    if (!turnstile.ok) {
      c.header("X-Requests-Before-Captcha", "0");
      return c.json(
        { error: "captcha_invalid", details: turnstile.errors },
        429
      );
    }
  }

  // Call the Gateway
  let answers: Record<string, unknown>;
  let inputTokens: number;
  let latencyMs: number;

  try {
    const result = await callDecide(env.AI_GATEWAY_API_KEY, env.MODEL_ID, state, questions, images);
    answers = result.answers;
    inputTokens = result.inputTokens;
    latencyMs = result.latencyMs;
  } catch (err) {
    if (err instanceof GatewayError) {
      if (err.message === "rate_limited") {
        return c.json(
          {
            error: "busy",
            retryAfterS: parseInt(err.retryAfter ?? "5", 10),
          },
          503
        );
      }
      if (err.message === "credit_exhausted") {
        await creditStub.fetch(new Request("https://credit/pause?days=30"));
        return c.json({ error: "paused", message: "Free credit exhausted." }, 503);
      }
    }
    console.error("Gateway error:", err);
    return c.json({ error: "unavailable" }, 503);
  }

  // Record cost and rate limit
  const actualCost = (inputTokens * parseFloat(env.COST_PER_MILLION_INPUT)) / 1_000_000;
  await creditStub.fetch(new Request(`https://credit/record?cost=${actualCost}`));

  // Record rate limit for both keys
  const recordRL = async (key: string) => {
    const id = env.RATE_LIMITER.idFromName(key);
    const stub = env.RATE_LIMITER.get(id);
    await stub.fetch(new Request("https://rl/record"));
  };
  await recordRL(visitorIpHash);
  if (cookieHash) await recordRL(cookieHash);

  // Log
  try {
    await writeLog(
      env.DB,
      {
        requestId,
        visitorHash: visitorIpHash,
        cookieHash,
        country,
        model: env.MODEL_ID,
        inputTokens,
        questionCount,
        hasImages,
        captchaUsed: captchaRequired,
        status: 200,
        latencyMs,
        costUsd: actualCost,
        logConsent: body.logConsent,
      },
      body.logConsent
        ? {
            requestId,
            state,
            questions,
            answers: answers as Record<string, any>,
          }
        : undefined
    );
  } catch (err) {
    console.error("Logging error:", err);
  }

  // Respond
  const afterCaptcha = Math.max(0, requestsBeforeCaptcha - 1);
  c.header("X-Request-Id", requestId);
  c.header("X-Requests-Before-Captcha", String(afterCaptcha));

  return c.json({
    answers,
    model: env.MODEL_ID,
    latencyMs,
    inputTokens,
    requestId,
  });
});

// --- GET /api/status ---
app.get("/api/status", async (c) => {
  const env = c.env;
  const ip = c.req.header("CF-Connecting-IP") ?? c.req.header("X-Forwarded-For") ?? "unknown";
  const ipPrefix = ip.includes(":") ? ip.replace(/:[\da-fA-F]{0,4}$/, "::/64") : ip;
  const salt = env.HMAC_SECRET + ":" + monthlySalt();
  const visitorIpHash = await hmacHash(salt, `ip:${ipPrefix}`);

  // Credit status
  const creditId = env.CREDIT_TRACKER.idFromName("global");
  const creditStub = env.CREDIT_TRACKER.get(creditId);
  const creditRes = await creditStub.fetch(
    new Request(
      `https://credit/status?allowance=${env.FREE_CREDIT_USD}&margin=${env.SAFETY_MARGIN_USD}`
    )
  );
  const credit = await creditRes.json<{ paused: boolean; resumesAt?: string }>();

  // Rate limit status
  const rlId = env.RATE_LIMITER.idFromName(visitorIpHash);
  const rlStub = env.RATE_LIMITER.get(rlId);
  const rlRes = await rlStub.fetch(
    new Request(
      `https://rl/check?free=${env.FREE_REQUESTS_BEFORE_CAPTCHA}&hard=${env.MAX_REQUESTS_PER_VISITOR_PER_HOUR}`
    )
  );
  const rl = await rlRes.json<{ requestsBeforeCaptcha: number }>();

  return c.json({
    paused: credit.paused,
    resumesAt: credit.resumesAt,
    requestsBeforeCaptcha: rl.requestsBeforeCaptcha,
  });
});

// --- POST /api/privacy/delete ---
app.post("/api/privacy/delete", async (c) => {
  let body: { requestId?: string };
  try {
    body = await c.req.json();
  } catch {
    return c.json({ error: "invalid_request" }, 400);
  }

  if (!body.requestId || typeof body.requestId !== "string") {
    return c.json({ error: "invalid_request", details: "requestId required." }, 400);
  }

  const deleted = await deleteLogByRequestId(c.env.DB, body.requestId);
  if (deleted) {
    return c.json({ deleted: true });
  }
  return c.json({ deleted: false, details: "No record found." }, 404);
});

// --- Scheduled handler (cron) ---
const scheduled: ExportedHandlerScheduledHandler<Env> = async (event, env) => {
  // Hourly: nothing extra needed beyond DO self-management
  // Daily (3am): purge expired logs
  if (event.cron === "0 3 * * *") {
    await purgeExpiredLogs(env.DB);
    console.log("Purged expired logs");
  }
};

export default {
  fetch: app.fetch,
  scheduled,
};
