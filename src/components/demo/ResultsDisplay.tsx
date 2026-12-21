"use client";

import type { DecideResponse, Answer } from "@/lib/demo-types";

interface Props {
  result: DecideResponse;
  onDelete: (requestId: string) => void;
  deleting: boolean;
}

export default function ResultsDisplay({ result, onDelete, deleting }: Props) {
  const copyJson = () => {
    navigator.clipboard.writeText(JSON.stringify(result, null, 2));
  };

  return (
    <div className="space-y-5">
      {Object.entries(result.answers).map(([key, answer]) => (
        <AnswerCard key={key} questionKey={key} answer={answer} />
      ))}

      {/* Meta */}
      <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate pt-2 border-t border-ink/5">
        <span>{result.latencyMs} ms</span>
        <span>{result.inputTokens} tokens</span>
        <span className="font-mono">{result.requestId}</span>
      </div>

      {/* Actions */}
      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={copyJson}
          className="rounded border border-ink/10 px-3 py-1.5 text-xs text-ink hover:bg-beige transition-colors"
        >
          Copy JSON
        </button>
        <button
          type="button"
          onClick={() => onDelete(result.requestId)}
          disabled={deleting}
          className="rounded border border-ink/10 px-3 py-1.5 text-xs text-slate hover:text-ink hover:bg-beige transition-colors disabled:opacity-50"
        >
          {deleting ? "Deleting..." : "Delete my request"}
        </button>
      </div>
    </div>
  );
}

function AnswerCard({
  questionKey,
  answer,
}: {
  questionKey: string;
  answer: Answer;
}) {
  if (answer.type === "boolean") {
    return (
      <div className="space-y-1">
        <div className="flex items-baseline gap-2">
          <span className="font-mono text-sm text-teal-ink">{questionKey}</span>
          <span className="text-sm text-slate">&rarr;</span>
          <span className="text-sm font-medium text-ink">
            {answer.value ? "true" : "false"}
          </span>
        </div>
        <div className="text-xs text-slate">
          P(true) = {(answer.probability * 100).toFixed(1)}%
        </div>
        <ProbBar
          items={[
            { label: "true", value: answer.probability },
            { label: "false", value: 1 - answer.probability },
          ]}
          winner={answer.value ? "true" : "false"}
        />
      </div>
    );
  }

  if (answer.type === "choice") {
    const sorted = Object.entries(answer.probabilities).sort(
      ([, a], [, b]) => b - a
    );
    return (
      <div className="space-y-1">
        <div className="flex items-baseline gap-2">
          <span className="font-mono text-sm text-teal-ink">{questionKey}</span>
          <span className="text-sm text-slate">&rarr;</span>
          <span className="text-sm font-medium text-ink">{answer.choice}</span>
          <span className="text-xs text-slate">
            {(answer.confidence * 100).toFixed(0)}%
          </span>
        </div>
        <ProbBar
          items={sorted.map(([label, value]) => ({ label, value }))}
          winner={answer.choice}
        />
      </div>
    );
  }

  if (answer.type === "score") {
    const sorted = Object.entries(answer.probabilities).sort(
      ([, a], [, b]) => b - a
    );
    const winnerLabel = sorted[0]?.[0] ?? "";
    return (
      <div className="space-y-1">
        <div className="flex items-baseline gap-2">
          <span className="font-mono text-sm text-teal-ink">{questionKey}</span>
          <span className="text-sm text-slate">&rarr;</span>
          <span className="text-sm font-medium text-ink">
            Level {answer.score + 1}
          </span>
          <span className="text-xs text-slate">
            {(answer.confidence * 100).toFixed(0)}%
          </span>
        </div>
        <ProbBar
          items={sorted.map(([label, value]) => ({ label, value }))}
          winner={winnerLabel}
        />
      </div>
    );
  }

  return null;
}

function ProbBar({
  items,
  winner,
}: {
  items: { label: string; value: number }[];
  winner: string;
}) {
  return (
    <div className="space-y-1">
      {items.map(({ label, value }) => {
        const pct = value * 100;
        const isWinner = label === winner;
        return (
          <div key={label} className="flex items-center gap-2">
            <div className="relative h-5 flex-1 rounded bg-ink/5 overflow-hidden">
              <div
                className={`absolute inset-y-0 left-0 rounded transition-all duration-500 ${
                  isWinner ? "bg-teal" : "bg-ink/15"
                }`}
                style={{ width: `${Math.max(pct, 0.5)}%` }}
              />
            </div>
            <span
              className={`w-20 text-right font-mono text-xs ${
                isWinner ? "text-ink font-medium" : "text-slate"
              }`}
            >
              {label}
            </span>
            <span className="w-12 text-right font-mono text-xs text-slate">
              {pct.toFixed(0)}%
            </span>
          </div>
        );
      })}
    </div>
  );
}
