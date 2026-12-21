export interface Env {
  // Secrets
  AI_GATEWAY_API_KEY: string;

  // Vars
  ALLOWED_ORIGIN: string;
  MODEL_ID: string;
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
  state: string;
  questions: Record<string, Question>;
  images?: string[];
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
}
