"use client";

import { useState, useCallback, useEffect } from "react";
import type {
  QuestionFormState,
  DecideResponse,
  DecideRequest,
  Question,
  ApiError,
} from "@/lib/demo-types";
import { templates } from "@/lib/demo-templates";
import { decide } from "@/lib/demo-api";
import QuestionEditor from "./QuestionEditor";
import ResultsDisplay from "./ResultsDisplay";

const MAX_STATE_CHARS = 32_000;

let formIdCounter = 100;
const nextFormId = () => String(formIdCounter++);

function makeEmptyQuestion(): QuestionFormState {
  return {
    id: nextFormId(),
    key: "",
    type: "choice",
    instructions: "",
    options: [
      { key: "option_a", description: "" },
      { key: "option_b", description: "" },
    ],
    levels: [],
  };
}

function estimateTokens(text: string): number {
  return Math.ceil(text.length / 4);
}

export default function DecisionDemo() {
  // Form state
  const [state, setState] = useState("");
  const [questions, setQuestions] = useState<QuestionFormState[]>([
    makeEmptyQuestion(),
  ]);
  const [jsonMode, setJsonMode] = useState(false);
  const [jsonText, setJsonText] = useState("");

  // Result
  const [result, setResult] = useState<DecideResponse | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  // Build request from form state
  const buildRequest = useCallback((): DecideRequest | null => {
    if (jsonMode) {
      try {
        const parsed = JSON.parse(jsonText);
        return parsed as DecideRequest;
      } catch {
        setError("Invalid JSON. Check your syntax.");
        return null;
      }
    }

    const questionsObj: Record<string, Question> = {};
    for (const q of questions) {
      if (!q.key.trim()) {
        setError(`Question ${questions.indexOf(q) + 1} needs a key.`);
        return null;
      }
      if (questionsObj[q.key]) {
        setError(`Duplicate key "${q.key}".`);
        return null;
      }
      if (!q.instructions.trim()) {
        setError(`Question "${q.key}" needs instructions.`);
        return null;
      }

      if (q.type === "boolean") {
        questionsObj[q.key] = {
          type: "boolean",
          instructions: q.instructions,
        };
      } else if (q.type === "choice") {
        const criteria: Record<string, string> = {};
        for (const opt of q.options) {
          if (!opt.key.trim()) {
            setError(`Question "${q.key}": every option needs a key.`);
            return null;
          }
          criteria[opt.key] = opt.description;
        }
        if (Object.keys(criteria).length < 2) {
          setError(`Question "${q.key}": at least 2 options required.`);
          return null;
        }
        questionsObj[q.key] = {
          type: "choice",
          instructions: q.instructions,
          criteria,
        };
      } else if (q.type === "score") {
        const filtered = q.levels.filter((l) => l.trim());
        if (filtered.length < 2) {
          setError(`Question "${q.key}": at least 2 levels required.`);
          return null;
        }
        questionsObj[q.key] = {
          type: "score",
          instructions: q.instructions,
          criteria: filtered,
        };
      }
    }

    return { state: state.trim(), questions: questionsObj };
  }, [state, questions, jsonMode, jsonText]);

  // Submit
  const handleSubmit = async () => {
    setError(null);

    const req = buildRequest();
    if (!req) return;

    if (!req.state.trim()) {
      setError("Enter a state description.");
      return;
    }

    setLoading(true);
    setResult(null);

    const { data, error: apiErr } = await decide(req);

    setLoading(false);

    if (apiErr) {
      handleApiError(apiErr);
      return;
    }

    if (data) {
      setResult(data);
    }
  };

  const handleApiError = (err: ApiError) => {
    if (err.error === "busy") {
      setError(
        `The demo is busy. Try again in ${err.retryAfterS ?? 5} seconds.`
      );
    } else {
      setError(err.details ?? err.message ?? "Something went wrong.");
    }
  };

  // Apply template
  const applyTemplate = (index: number) => {
    const tpl = templates[index];
    setState(tpl.state);
    setQuestions(tpl.questions.map((q) => ({ ...q, id: nextFormId() })));
    setResult(null);
    setError(null);
    setJsonMode(false);
  };

  // Question management
  const updateQuestion = (index: number, q: QuestionFormState) => {
    const next = [...questions];
    next[index] = q;
    setQuestions(next);
  };

  const removeQuestion = (index: number) => {
    setQuestions(questions.filter((_, i) => i !== index));
  };

  const addQuestion = () => {
    if (questions.length < 10) {
      setQuestions([...questions, makeEmptyQuestion()]);
    }
  };

  // Sync JSON mode
  useEffect(() => {
    if (jsonMode) {
      const req = buildRequest();
      if (req) {
        setJsonText(JSON.stringify(req, null, 2));
      }
    }
    // Only run when switching to JSON mode
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [jsonMode]);

  const tokenEstimate = estimateTokens(state);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
      {/* Left: Form */}
      <div className="space-y-5">
        {/* Template selector */}
        <div className="flex items-center gap-3">
          <label className="text-xs font-medium text-slate">Template</label>
          <select
            onChange={(e) => {
              const idx = parseInt(e.target.value, 10);
              if (!isNaN(idx)) applyTemplate(idx);
            }}
            defaultValue=""
            className="rounded border border-ink/10 bg-cream px-3 py-1.5 text-sm text-ink focus:border-teal focus:outline-none"
          >
            <option value="" disabled>
              Choose an example...
            </option>
            {templates.map((t, i) => (
              <option key={i} value={i}>
                {t.name}
              </option>
            ))}
          </select>
        </div>

        {/* Mode toggle */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setJsonMode(false)}
            className={`rounded px-3 py-1 text-xs font-medium transition-colors ${
              !jsonMode
                ? "bg-teal text-paper"
                : "bg-ink/5 text-slate hover:text-ink"
            }`}
          >
            Form
          </button>
          <button
            type="button"
            onClick={() => setJsonMode(true)}
            className={`rounded px-3 py-1 text-xs font-medium transition-colors ${
              jsonMode
                ? "bg-teal text-paper"
                : "bg-ink/5 text-slate hover:text-ink"
            }`}
          >
            JSON
          </button>
        </div>

        {jsonMode ? (
          /* JSON editor */
          <div>
            <label className="block text-xs font-medium text-slate mb-1">
              Request JSON
            </label>
            <textarea
              value={jsonText}
              onChange={(e) => setJsonText(e.target.value)}
              rows={18}
              spellCheck={false}
              className="w-full rounded-lg border border-ink/10 bg-paper px-4 py-3 font-mono text-sm text-ink placeholder:text-slate/50 focus:border-teal focus:outline-none resize-y"
            />
          </div>
        ) : (
          <>
            {/* State */}
            <div>
              <label className="block text-xs font-medium text-slate mb-1">
                State
              </label>
              <textarea
                value={state}
                onChange={(e) => setState(e.target.value)}
                rows={5}
                maxLength={MAX_STATE_CHARS}
                placeholder="Describe the situation, context, or input data..."
                className="w-full rounded-lg border border-ink/10 bg-paper px-4 py-3 text-sm text-ink placeholder:text-slate/50 focus:border-teal focus:outline-none resize-y"
              />
              <div className="mt-1 text-xs text-slate">
                ~{tokenEstimate.toLocaleString()} tokens of 8,000
                {tokenEstimate > 8000 && (
                  <span className="ml-2 text-red-600 font-medium">
                    Over limit — shorten the state
                  </span>
                )}
              </div>
            </div>

            {/* Questions */}
            <div className="space-y-3">
              {questions.map((q, i) => (
                <QuestionEditor
                  key={q.id}
                  question={q}
                  index={i}
                  onChange={(updated) => updateQuestion(i, updated)}
                  onRemove={() => removeQuestion(i)}
                  canRemove={questions.length > 1}
                />
              ))}
              {questions.length < 10 && (
                <button
                  type="button"
                  onClick={addQuestion}
                  className="text-sm text-teal-ink hover:text-teal transition-colors"
                >
                  + Add question
                </button>
              )}
            </div>
          </>
        )}

        {/* Privacy notice */}
        <div className="text-xs text-slate border-t border-ink/5 pt-4">
          <p>
            Don&apos;t enter personal or confidential information. Requests are
            sent to Vercel and Perplexity as described in our{" "}
            <a href="/privacy" className="text-teal-ink hover:text-teal">
              Privacy notice
            </a>
            .
          </p>
        </div>

        {/* Submit */}
        <div>
          <button
            type="button"
            onClick={handleSubmit}
            disabled={loading}
            className="rounded-lg bg-deep-teal px-6 py-2.5 text-sm font-medium text-paper hover:bg-teal transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? "Running..." : "Get decision"}
          </button>
        </div>

        {/* Error */}
        {error && (
          <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
            {error}
          </div>
        )}
      </div>

      {/* Right: Results */}
      <div>
        {loading && (
          <div className="flex items-center gap-3 text-sm text-slate py-8">
            <svg
              className="h-5 w-5 animate-spin text-teal"
              fill="none"
              viewBox="0 0 24 24"
            >
              <circle
                className="opacity-25"
                cx="12"
                cy="12"
                r="10"
                stroke="currentColor"
                strokeWidth="4"
              />
              <path
                className="opacity-75"
                fill="currentColor"
                d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
              />
            </svg>
            Waiting for decision...
          </div>
        )}

        {result && !loading && (
          <div>
            <h2 className="text-eyebrow font-medium uppercase text-slate mb-4">
              Results
            </h2>
            <ResultsDisplay result={result} />
          </div>
        )}

        {!result && !loading && (
          <div className="py-8 text-sm text-slate/60 text-center lg:text-left">
            Choose a template or build a request, then click &ldquo;Get
            decision&rdquo; to see results.
          </div>
        )}
      </div>
    </div>
  );
}
