export interface Env {
  // Bindings
  DB: D1Database;
  RATE_LIMITER: DurableObjectNamespace;
  CREDIT_TRACKER: DurableObjectNamespace;

  // Secrets
  AI_GATEWAY_API_KEY: string;
  TURNSTILE_SECRET_KEY: string;
  HMAC_SECRET: string;

  // Vars
  ALLOWED_ORIGIN: string;
  MODEL_ID: string;
  FREE_CREDIT_USD: string;
  SAFETY_MARGIN_USD: string;
  COST_PER_MILLION_INPUT: string;
  MAX_REQUESTS_PER_VISITOR_PER_HOUR: string;
  MAX_REQUESTS_GLOBAL_PER_HOUR: string;
  FREE_REQUESTS_BEFORE_CAPTCHA: string;
}

// --- Request/response types ---

export interface BooleanQuestion {
  type: "boolean";
  instructions: string;
}

export interface ChoiceQuestion {
  type: "choice";
  instructions: string;
  criteria: Record<string, string>;
}

export interface ScoreQuestion {
  type: "score";
  instructions: string;
  criteria: string[];
}

export type Question = BooleanQuestion | ChoiceQuestion | ScoreQuestion;

export interface DecideRequestBody {
  request: {
    state: string;
    questions: Record<string, Question>;
    images?: string[];
  };
  captchaToken?: string;
  logConsent: boolean;
}

export interface BooleanAnswer {
  type: "boolean";
  value: boolean;
  probability: number;
}

export interface ChoiceAnswer {
  type: "choice";
  choice: string;
  confidence: number;
  probabilities: Record<string, number>;
}

export interface ScoreAnswer {
  type: "score";
  score: number;
  expectedLevel: number;
  confidence: number;
  probabilities: Record<string, number>;
}

export type Answer = BooleanAnswer | ChoiceAnswer | ScoreAnswer;

export interface DecideResponse {
  answers: Record<string, Answer>;
  model: string;
  latencyMs: number;
  inputTokens: number;
  requestId: string;
}

// --- Rate limiter ---

export interface RateLimitCheck {
  allowed: boolean;
  captchaRequired: boolean;
  requestsInWindow: number;
  requestsBeforeCaptcha: number;
}

// --- Credit tracker ---

export interface CreditStatus {
  paused: boolean;
  resumesAt?: string;
  usedUsd: number;
  allowanceUsd: number;
}
