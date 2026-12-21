"use client";

import { type QuestionFormState, type QuestionType } from "@/lib/demo-types";

interface Props {
  question: QuestionFormState;
  index: number;
  onChange: (q: QuestionFormState) => void;
  onRemove: () => void;
  canRemove: boolean;
}

const typeLabels: Record<QuestionType, string> = {
  boolean: "True / false",
  choice: "Pick one option",
  score: "Score on a scale",
};

export default function QuestionEditor({
  question,
  index,
  onChange,
  onRemove,
  canRemove,
}: Props) {
  const update = (patch: Partial<QuestionFormState>) =>
    onChange({ ...question, ...patch });

  const updateOption = (
    i: number,
    field: "key" | "description",
    value: string
  ) => {
    const next = [...question.options];
    next[i] = { ...next[i], [field]: value };
    update({ options: next });
  };

  const addOption = () =>
    update({ options: [...question.options, { key: "", description: "" }] });

  const removeOption = (i: number) =>
    update({ options: question.options.filter((_, idx) => idx !== i) });

  const updateLevel = (i: number, value: string) => {
    const next = [...question.levels];
    next[i] = value;
    update({ levels: next });
  };

  const addLevel = () => update({ levels: [...question.levels, ""] });

  const removeLevel = (i: number) =>
    update({ levels: question.levels.filter((_, idx) => idx !== i) });

  const handleTypeChange = (type: QuestionType) => {
    const patch: Partial<QuestionFormState> = { type };
    if (type === "choice" && question.options.length < 2) {
      patch.options = [
        { key: "option_a", description: "" },
        { key: "option_b", description: "" },
      ];
    }
    if (type === "score" && question.levels.length < 2) {
      patch.levels = ["Low", "High"];
    }
    update(patch);
  };

  return (
    <div className="rounded-lg border border-ink/10 bg-paper p-4 space-y-3">
      {/* Header */}
      <div className="flex items-center justify-between gap-3">
        <span className="text-eyebrow font-medium uppercase text-slate">
          Question {index + 1}
        </span>
        <div className="flex items-center gap-2">
          <select
            value={question.type}
            onChange={(e) => handleTypeChange(e.target.value as QuestionType)}
            className="rounded border border-ink/10 bg-cream px-2 py-1 text-sm text-ink focus:border-teal focus:outline-none"
          >
            {(Object.keys(typeLabels) as QuestionType[]).map((t) => (
              <option key={t} value={t}>
                {typeLabels[t]}
              </option>
            ))}
          </select>
          {canRemove && (
            <button
              type="button"
              onClick={onRemove}
              className="text-slate hover:text-ink transition-colors"
              aria-label="Remove question"
            >
              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
              </svg>
            </button>
          )}
        </div>
      </div>

      {/* Key */}
      <div>
        <label className="block text-xs font-medium text-slate mb-1">Key</label>
        <input
          type="text"
          value={question.key}
          onChange={(e) =>
            update({ key: e.target.value.toLowerCase().replace(/[^a-z0-9_]/g, "") })
          }
          placeholder="e.g. action"
          maxLength={40}
          className="w-full rounded border border-ink/10 bg-cream px-3 py-1.5 text-sm text-ink placeholder:text-slate/50 focus:border-teal focus:outline-none"
        />
      </div>

      {/* Instructions */}
      <div>
        <label className="block text-xs font-medium text-slate mb-1">Instructions</label>
        <input
          type="text"
          value={question.instructions}
          onChange={(e) => update({ instructions: e.target.value })}
          placeholder="What should be decided?"
          maxLength={500}
          className="w-full rounded border border-ink/10 bg-cream px-3 py-1.5 text-sm text-ink placeholder:text-slate/50 focus:border-teal focus:outline-none"
        />
      </div>

      {/* Choice options */}
      {question.type === "choice" && (
        <div className="space-y-2">
          <label className="block text-xs font-medium text-slate">Options</label>
          {question.options.map((opt, i) => (
            <div key={i} className="flex items-center gap-2">
              <input
                type="text"
                value={opt.key}
                onChange={(e) =>
                  updateOption(
                    i,
                    "key",
                    e.target.value.toLowerCase().replace(/[^a-z0-9_]/g, "")
                  )
                }
                placeholder="key"
                className="w-28 shrink-0 rounded border border-ink/10 bg-cream px-2 py-1 text-sm text-ink placeholder:text-slate/50 focus:border-teal focus:outline-none"
              />
              <input
                type="text"
                value={opt.description}
                onChange={(e) => updateOption(i, "description", e.target.value)}
                placeholder="Description"
                className="flex-1 rounded border border-ink/10 bg-cream px-2 py-1 text-sm text-ink placeholder:text-slate/50 focus:border-teal focus:outline-none"
              />
              {question.options.length > 2 && (
                <button
                  type="button"
                  onClick={() => removeOption(i)}
                  className="text-slate hover:text-ink transition-colors"
                  aria-label="Remove option"
                >
                  <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              )}
            </div>
          ))}
          {question.options.length < 50 && (
            <button
              type="button"
              onClick={addOption}
              className="text-sm text-teal-ink hover:text-teal transition-colors"
            >
              + Add option
            </button>
          )}
        </div>
      )}

      {/* Score levels */}
      {question.type === "score" && (
        <div className="space-y-2">
          <label className="block text-xs font-medium text-slate">Levels (low to high)</label>
          {question.levels.map((level, i) => (
            <div key={i} className="flex items-center gap-2">
              <span className="w-6 text-xs text-slate text-right">{i + 1}</span>
              <input
                type="text"
                value={level}
                onChange={(e) => updateLevel(i, e.target.value)}
                placeholder={`Level ${i + 1}`}
                className="flex-1 rounded border border-ink/10 bg-cream px-2 py-1 text-sm text-ink placeholder:text-slate/50 focus:border-teal focus:outline-none"
              />
              {question.levels.length > 2 && (
                <button
                  type="button"
                  onClick={() => removeLevel(i)}
                  className="text-slate hover:text-ink transition-colors"
                  aria-label="Remove level"
                >
                  <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              )}
            </div>
          ))}
          {question.levels.length < 10 && (
            <button
              type="button"
              onClick={addLevel}
              className="text-sm text-teal-ink hover:text-teal transition-colors"
            >
              + Add level
            </button>
          )}
        </div>
      )}
    </div>
  );
}
