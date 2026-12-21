// Shared types between frontend and worker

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
export type QuestionType = Question["type"];

export interface DecideRequest {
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
  requestId: string;
}

export interface ApiError {
  error: string;
  details?: string;
  retryAfterS?: number;
  resumesAt?: string;
  message?: string;
}

export interface StatusResponse {
  paused: boolean;
  resumesAt?: string;
  requestsBeforeCaptcha: number;
}

// Form state helpers

export interface QuestionFormState {
  id: string; // internal form ID (not the key)
  key: string;
  type: QuestionType;
  instructions: string;
  // For choice
  options: { key: string; description: string }[];
  // For score
  levels: string[];
}

export interface Template {
  name: string;
  description: string;
  state: string;
  questions: QuestionFormState[];
}
