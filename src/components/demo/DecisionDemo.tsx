"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import type {
  QuestionFormState,
  DecideResponse,
  DecideRequest,
  Question,
  ApiError,
} from "@/lib/demo-types";
import { templates } from "@/lib/demo-templates";
import { decide, getStatus, deleteRequest } from "@/lib/demo-api";
import QuestionEditor from "./QuestionEditor";
import ResultsDisplay from "./ResultsDisplay";

const TURNSTILE_SITE_KEY = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY ?? "";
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

function getVisitorId(): string {
  if (typeof window === "undefined") return "";
  let id = localStorage.getItem("visitor_id");
  if (!id) {
    id = crypto.randomUUID();
    localStorage.setItem("visitor_id", id);
  }
  return id;
}

export default function DecisionDemo() {
  // Form state
  const [state, setState] = useState("");
  const [questions, setQuestions] = useState<QuestionFormState[]>([
    makeEmptyQuestion(),
  ]);
  const [logConsent, setLogConsent] = useState(false);
  const [jsonMode, setJsonMode] = useState(false);
  const [jsonText, setJsonText] = useState("");

  // Status
  const [requestsBeforeCaptcha, setRequestsBeforeCaptcha] = useState<number>(2);
  const [paused, setPaused] = useState(false);
  const [resumesAt, setResumesAt] = useState<string | undefined>();

  // Result
  const [result, setResult] = useState<DecideResponse | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [deleting, setDeleting] = useState(false);

  // Turnstile
  const [captchaToken, setCaptchaToken] = useState<string | undefined>();
  const turnstileRef = useRef<HTMLDivElement>(null);
  const turnstileWidgetId = useRef<string | null>(null);

  const captchaNeeded = requestsBeforeCaptcha <= 0;

  // Load status on mount
  useEffect(() => {
    getStatus(getVisitorId()).then((s) => {
      if (s) {
        setRequestsBeforeCaptcha(s.requestsBeforeCaptcha);
        setPaused(s.paused);
        setResumesAt(s.resumesAt);
      }
    });
  }, []);

  // Render Turnstile widget when captcha becomes needed
  useEffect(() => {
    if (!captchaNeeded || !TURNSTILE_SITE_KEY) return;
    if (!turnstileRef.current) return;

    // Load Turnstile script if not present
    const scriptId = "cf-turnstile-script";
    if (!document.getElementById(scriptId)) {
      const script = document.createElement("script");
      script.id = scriptId;
      script.src =
        "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";
      script.async = true;
      script.onload = () => renderWidget();
      document.head.appendChild(script);
    } else {
      renderWidget();
    }

    function renderWidget() {
      if (!turnstileRef.current) return;
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const turnstile = (window as unknown as Record<string, unknown>).turnstile as Record<string, (...args: unknown[]) => unknown> | undefined;
      if (!turnstile) return;
      // Clear any previous widget
      if (turnstileWidgetId.current) {
        try {
          turnstile.remove(turnstileWidgetId.current);
        } catch {}
      }
      turnstileRef.current.innerHTML = "";
      turnstileWidgetId.current = turnstile.render(turnstileRef.current, {
        sitekey: TURNSTILE_SITE_KEY,
        callback: (token: string) => setCaptchaToken(token),
        "expired-callback": () => setCaptchaToken(undefined),
        theme: "light",
      }) as string;
    }
  }, [captchaNeeded]);

  // Reset Turnstile after each submission so a fresh token is obtained
  const resetTurnstile = useCallback(() => {
    setCaptchaToken(undefined);
    const turnstile = (window as unknown as Record<string, unknown>).turnstile as Record<string, (...args: unknown[]) => unknown> | undefined;
    if (turnstile && turnstileWidgetId.current) {
      try {
        turnstile.reset(turnstileWidgetId.current);
      } catch {}
    }
  }, []);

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

    if (paused) {
      setError(
        `The demo is paused until ${resumesAt ? new Date(resumesAt).toLocaleDateString() : "the next billing period"}.`
      );
      return;
    }

    if (captchaNeeded && !captchaToken) {
      setError("Please complete the CAPTCHA verification.");
      return;
    }

    const req = buildRequest();
    if (!req) return;

    if (!req.state.trim()) {
      setError("Enter a state description.");
      return;
    }

    setLoading(true);
    setResult(null);

    const { data, error: apiErr, requestsBeforeCaptcha: rbc } = await decide(
      req,
      captchaToken,
      logConsent,
      getVisitorId()
    );

    setLoading(false);

    if (rbc !== undefined) {
      setRequestsBeforeCaptcha(rbc);
    }

    if (apiErr) {
      handleApiError(apiErr);
      resetTurnstile();
      return;
    }

    if (data) {
      setResult(data);
      resetTurnstile();
    }
  };

  const handleApiError = (err: ApiError) => {
    switch (err.error) {
      case "captcha_required":
        setRequestsBeforeCaptcha(0);
        setError("CAPTCHA verification required. Please complete it below.");
        break;
      case "captcha_invalid":
        setError("CAPTCHA verification failed. Please try again.");
        break;
      case "rate_limited":
        setError("Too many requests. Please wait a minute.");
        break;
      case "paused":
        setPaused(true);
        setResumesAt(err.resumesAt);
        setError(
          `The demo is paused until ${err.resumesAt ? new Date(err.resumesAt).toLocaleDateString() : "the next billing period"}.`
        );
        break;
      case "busy":
        setError(
          `The demo is busy. Try again in ${err.retryAfterS ?? 5} seconds.`
        );
        break;
      default:
        setError(err.details ?? err.message ?? "Something went wrong.");
    }
  };

  const handleDelete = async (requestId: string) => {
    setDeleting(true);
    const ok = await deleteRequest(requestId);
    setDeleting(false);
    if (ok) {
      setResult(null);
    } else {
      setError("Could not delete the request. It may have already been removed.");
    }
  };

  // Apply template
  const applyTemplate = (index: number) => {
    const tpl = templates[index];
    setState(tpl.state);
    setQuestions(
      tpl.questions.map((q) => ({ ...q, id: nextFormId() }))
    );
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

        {/* Privacy notice + consent */}
        <div className="space-y-2 text-xs text-slate border-t border-ink/5 pt-4">
          <p>
            Don&apos;t enter personal or confidential information. Requests are
            sent to Vercel and Perplexity and logged as described in our{" "}
            <a href="/privacy" className="text-teal-ink hover:text-teal">
              Privacy notice
            </a>
            .
          </p>
          <label className="flex items-start gap-2 cursor-pointer">
            <input
              type="checkbox"
              checked={logConsent}
              onChange={(e) => setLogConsent(e.target.checked)}
              className="mt-0.5 rounded border-ink/20 text-teal focus:ring-teal"
            />
            <span>
              Let us keep the text of this request for 30 days to improve the
              demo (optional).
            </span>
          </label>
        </div>

        {/* Turnstile */}
        {captchaNeeded && TURNSTILE_SITE_KEY && (
          <div ref={turnstileRef} className="min-h-[65px]" />
        )}

        {/* Submit */}
        <div className="flex items-center gap-4">
          <button
            type="button"
            onClick={handleSubmit}
            disabled={loading || paused || (captchaNeeded && !captchaToken)}
            className="rounded-lg bg-deep-teal px-6 py-2.5 text-sm font-medium text-paper hover:bg-teal transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? "Running..." : "Get decision"}
          </button>
          {!captchaNeeded && (
            <span className="text-xs text-slate">
              {requestsBeforeCaptcha} request
              {requestsBeforeCaptcha !== 1 ? "s" : ""} left this hour without a
              CAPTCHA
            </span>
          )}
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
            <ResultsDisplay
              result={result}
              onDelete={handleDelete}
              deleting={deleting}
            />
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
