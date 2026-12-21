import type { Question } from "./demo-types";

const KEY_PATTERN = /^[a-z0-9_]{1,40}$/;
const MAX_QUESTIONS = 10;
const MAX_CHOICE_OPTIONS = 50;
const MIN_OPTIONS = 2;
const MAX_SCORE_LEVELS = 10;
const MAX_INSTRUCTIONS_LENGTH = 500;
const MAX_STATE_CHARS = 32_000; // ~8,000 tokens
const MAX_IMAGES = 2;

interface ValidationResult {
  ok: boolean;
  error?: string;
  details?: string;
}

interface RequestBody {
  state: unknown;
  questions: unknown;
  images?: unknown;
}

export function validateRequest(body: unknown): ValidationResult {
  if (!body || typeof body !== "object") {
    return { ok: false, error: "invalid_request", details: "Body must be a JSON object." };
  }

  const b = body as RequestBody;

  // State
  if (typeof b.state !== "string" || b.state.trim().length === 0) {
    return { ok: false, error: "invalid_request", details: "State must be a non-empty string." };
  }
  if (b.state.length > MAX_STATE_CHARS) {
    return { ok: false, error: "too_long", details: `State exceeds ${MAX_STATE_CHARS} characters.` };
  }

  // Questions
  if (!b.questions || typeof b.questions !== "object" || Array.isArray(b.questions)) {
    return { ok: false, error: "invalid_request", details: "Questions must be a keyed object." };
  }

  const questions = b.questions as Record<string, unknown>;
  const keys = Object.keys(questions);
  if (keys.length === 0) {
    return { ok: false, error: "invalid_request", details: "At least one question is required." };
  }
  if (keys.length > MAX_QUESTIONS) {
    return { ok: false, error: "invalid_request", details: `At most ${MAX_QUESTIONS} questions.` };
  }

  for (const key of keys) {
    if (!KEY_PATTERN.test(key)) {
      return {
        ok: false,
        error: "invalid_request",
        details: `Key "${key}" must match ${KEY_PATTERN}.`,
      };
    }

    const q = questions[key] as Question;
    const v = validateQuestion(key, q);
    if (!v.ok) return v;
  }

  // Images
  if (b.images !== undefined) {
    if (!Array.isArray(b.images)) {
      return { ok: false, error: "invalid_request", details: "Images must be an array." };
    }
    if (b.images.length > MAX_IMAGES) {
      return { ok: false, error: "invalid_request", details: `At most ${MAX_IMAGES} images.` };
    }
  }

  return { ok: true };
}

function validateQuestion(key: string, q: Question): ValidationResult {
  if (!q || typeof q !== "object") {
    return { ok: false, error: "invalid_request", details: `Question "${key}" is not an object.` };
  }

  if (!["boolean", "choice", "score"].includes(q.type)) {
    return {
      ok: false,
      error: "invalid_request",
      details: `Question "${key}": type must be boolean, choice, or score.`,
    };
  }

  if (typeof q.instructions !== "string" || q.instructions.trim().length === 0) {
    return {
      ok: false,
      error: "invalid_request",
      details: `Question "${key}": instructions required.`,
    };
  }
  if (q.instructions.length > MAX_INSTRUCTIONS_LENGTH) {
    return {
      ok: false,
      error: "invalid_request",
      details: `Question "${key}": instructions exceed ${MAX_INSTRUCTIONS_LENGTH} chars.`,
    };
  }

  if (q.type === "choice") {
    if (!q.criteria || typeof q.criteria !== "object" || Array.isArray(q.criteria)) {
      return {
        ok: false,
        error: "invalid_request",
        details: `Question "${key}": choice needs a criteria object.`,
      };
    }
    const optCount = Object.keys(q.criteria).length;
    if (optCount < MIN_OPTIONS || optCount > MAX_CHOICE_OPTIONS) {
      return {
        ok: false,
        error: "invalid_request",
        details: `Question "${key}": ${MIN_OPTIONS}–${MAX_CHOICE_OPTIONS} options required.`,
      };
    }
  }

  if (q.type === "score") {
    if (!Array.isArray(q.criteria)) {
      return {
        ok: false,
        error: "invalid_request",
        details: `Question "${key}": score needs a criteria array.`,
      };
    }
    if (q.criteria.length < MIN_OPTIONS || q.criteria.length > MAX_SCORE_LEVELS) {
      return {
        ok: false,
        error: "invalid_request",
        details: `Question "${key}": ${MIN_OPTIONS}–${MAX_SCORE_LEVELS} levels required.`,
      };
    }
  }

  return { ok: true };
}
