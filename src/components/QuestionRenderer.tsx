"use client";

import React, { useState } from "react";
import { CheckCircle2, Flag, HelpCircle, Keyboard, NotebookPen } from "lucide-react";
import { Question } from "@/content/types";
import { useProgress } from "./ProgressContext";

interface QuestionRendererProps {
  question: Question;
  onNextQuestion?: () => void;
  hasNextQuestion?: boolean;
}

const TYPE_LABEL_MAP: Record<Question["type"], string> = {
  numeric: "Type a whole number",
  "single-choice": "Choose one answer",
  "fill-blanks": "Fill in the blanks",
  match: "Match each item",
  "put-in-order": "Put in order",
  unknown: "Question",
};

const MATHS_SYMBOLS = ["≤", "≥", "≠", "²", "³", "^", "//", "[", "]", "-", "+"];

export function QuestionRenderer({
  question,
  onNextQuestion,
  hasNextQuestion,
}: QuestionRendererProps) {
  const { getQuestionProgress, saveQuestionAnswer, toggleQuestionFlag } =
    useProgress();
  const saved = getQuestionProgress(question.id);

  const [draftAnswer, setDraftAnswer] = useState(saved?.answer ?? "");
  const [scratchpadOpen, setScratchpadOpen] = useState(false);
  const [scratchpadText, setScratchpadText] = useState("");
  const [mathsOpen, setMathsOpen] = useState(false);

  const isSubmitted = !!saved?.submitted;
  const isFlagged = !!saved?.flagged;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!draftAnswer.trim()) return;
    saveQuestionAnswer(question.id, draftAnswer.trim(), true);
  };

  const hasVerifiedKey = question.correctAnswer !== null;
  const isCorrect =
    hasVerifiedKey &&
    isSubmitted &&
    draftAnswer.trim().toLowerCase() ===
      question.correctAnswer!.trim().toLowerCase();

  return (
    <div className="space-y-5">
      {/* Header row matching Gurujada: Question X of Y - Type (+1) */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#252b36] pb-3">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-sm font-semibold text-white">
            Question {question.questionNumber} of {question.totalQuestions}
          </span>
          <span className="text-gray-500">·</span>
          <span className="text-xs font-medium text-gray-300">
            {TYPE_LABEL_MAP[question.type]} (+1)
          </span>
        </div>

        <button
          type="button"
          onClick={() => toggleQuestionFlag(question.id)}
          aria-pressed={isFlagged}
          className={`inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1 text-xs font-medium transition-colors ${
            isFlagged
              ? "border-amber-500/40 bg-amber-500/15 text-amber-300"
              : "border-[#252b36] bg-[#1a1f29] text-gray-300 hover:text-white"
          }`}
        >
          <Flag className="h-3.5 w-3.5" aria-hidden="true" />
          {isFlagged ? "Marked to review" : "Mark to review"}
        </button>
      </div>

      {/* Question prompt */}
      <div className="rounded-xl border border-[#252b36] bg-[#13161c] p-5">
        <p className="whitespace-pre-line text-sm leading-relaxed text-gray-100">
          {question.prompt}
        </p>

        {question.code && (
          <pre className="mt-4 overflow-x-auto rounded-lg border border-[#252b36] bg-[#0b0d11] p-4 font-mono text-xs leading-relaxed text-gray-100">
            <code>{question.code}</code>
          </pre>
        )}

        {question.promptAfterCode && (
          <p className="mt-4 whitespace-pre-line text-sm leading-relaxed text-gray-100">
            {question.promptAfterCode}
          </p>
        )}

        {/* Answer form */}
        <form onSubmit={handleSubmit} className="mt-5 space-y-4">
          {question.options && question.options.length > 0 ? (
            <fieldset className="space-y-2.5">
              <legend className="sr-only">Answer choices</legend>
              {question.options.map((opt) => {
                const selected = draftAnswer === opt;
                return (
                  <label
                    key={opt}
                    className={`flex cursor-pointer items-start gap-3 rounded-lg border px-4 py-3 text-sm transition-colors ${
                      selected
                        ? "border-blue-500 bg-blue-600/15 text-white"
                        : "border-[#252b36] bg-[#1a1f29] text-gray-200 hover:border-gray-500"
                    }`}
                  >
                    <input
                      type="radio"
                      name={`q-${question.id}`}
                      value={opt}
                      checked={selected}
                      onChange={(e) => setDraftAnswer(e.target.value)}
                      className="mt-0.5 h-4 w-4 shrink-0 accent-blue-500"
                    />
                    <span className="leading-snug">{opt}</span>
                  </label>
                );
              })}
            </fieldset>
          ) : (
            <div className="space-y-2">
              <div className="flex items-center justify-between max-w-md">
                <label
                  htmlFor={`input-${question.id}`}
                  className="block text-xs font-medium text-gray-400"
                >
                  {question.type === "numeric"
                    ? "Your whole number"
                    : "Your answer"}
                </label>
                <button
                  type="button"
                  onClick={() => setMathsOpen((v) => !v)}
                  className="inline-flex items-center gap-1 text-xs text-blue-400 hover:text-blue-300"
                >
                  <Keyboard className="h-3.5 w-3.5" aria-hidden="true" />
                  Maths keyboard
                </button>
              </div>
              <input
                id={`input-${question.id}`}
                type={question.type === "numeric" ? "number" : "text"}
                inputMode={question.type === "numeric" ? "numeric" : "text"}
                value={draftAnswer}
                onChange={(e) => setDraftAnswer(e.target.value)}
                placeholder={
                  question.type === "numeric"
                    ? "Type a whole number..."
                    : "Enter your answer..."
                }
                className="w-full max-w-md rounded-lg border border-[#252b36] bg-[#0b0d11] px-3.5 py-2.5 text-sm text-white placeholder-gray-500 focus:border-blue-500 focus:outline-none"
              />
              {mathsOpen && (
                <div className="flex flex-wrap gap-1.5 max-w-md rounded-lg border border-[#252b36] bg-[#0b0d11] p-2">
                  {MATHS_SYMBOLS.map((sym) => (
                    <button
                      key={sym}
                      type="button"
                      onClick={() => setDraftAnswer((prev) => prev + sym)}
                      className="rounded border border-[#252b36] bg-[#1a1f29] px-2.5 py-1 text-xs font-mono text-gray-200 hover:border-blue-500 hover:text-white"
                    >
                      {sym}
                    </button>
                  ))}
                </div>
              )}
            </div>
          )}

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="submit"
              disabled={!draftAnswer.trim()}
              className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-500 disabled:cursor-not-allowed disabled:opacity-40 transition-colors"
            >
              {isSubmitted ? "Update answer" : "Save answer"}
            </button>

            {hasNextQuestion && onNextQuestion && (
              <button
                type="button"
                onClick={onNextQuestion}
                className="rounded-lg border border-[#252b36] bg-[#1a1f29] px-4 py-2 text-sm font-medium text-gray-200 hover:bg-[#232936] hover:text-white transition-colors"
              >
                Next question
              </button>
            )}
          </div>
        </form>

        {/* Feedback state */}
        {isSubmitted && (
          <div
            role="status"
            className={`mt-4 rounded-lg border p-3.5 text-sm ${
              hasVerifiedKey
                ? isCorrect
                  ? "border-emerald-500/40 bg-emerald-500/10 text-emerald-200"
                  : "border-red-500/40 bg-red-500/10 text-red-200"
                : "border-sky-500/30 bg-sky-500/10 text-sky-200"
            }`}
          >
            {hasVerifiedKey ? (
              <div className="flex items-start gap-2">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                <div>
                  <p className="font-medium">
                    {isCorrect ? "Right answer" : "Recorded — compare with verified answer:"}
                  </p>
                  {!isCorrect && (
                    <p className="mt-1 text-xs">
                      Verified answer: <strong>{question.correctAnswer}</strong>
                    </p>
                  )}
                  {question.feedback && (
                    <p className="mt-1.5 text-xs text-gray-300">{question.feedback}</p>
                  )}
                </div>
              </div>
            ) : (
              <div className="flex items-start gap-2">
                <HelpCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                <div>
                  <p className="font-medium">Answer saved locally ({saved?.answer}).</p>
                  <p className="mt-0.5 text-xs text-sky-300/80">
                    Official answer key for this item is marked{" "}
                    <code>NEEDS_VERIFICATION</code> (not revealed in the source recording).
                  </p>
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Scratchpad (matching Gurujada UI) */}
      <div className="rounded-xl border border-[#252b36] bg-[#13161c] p-4">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <NotebookPen className="h-4 w-4 text-gray-400" aria-hidden="true" />
            <div>
              <h4 className="text-sm font-medium text-white">Scratchpad</h4>
              <p className="text-xs text-gray-400">
                Space for rough working on this question. Only you see it in this browser.
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setScratchpadOpen((v) => !v)}
            className="rounded-md border border-[#252b36] bg-[#1a1f29] px-3 py-1.5 text-xs font-medium text-gray-200 hover:text-white"
          >
            {scratchpadOpen ? "Hide scratchpad" : "Start scratchpad"}
          </button>
        </div>

        {scratchpadOpen && (
          <textarea
            value={scratchpadText}
            onChange={(e) => setScratchpadText(e.target.value)}
            rows={5}
            placeholder="Write your dry run, two-pointer indices, or running totals here..."
            aria-label="Scratchpad rough working area"
            className="mt-3 w-full rounded-lg border border-[#252b36] bg-[#0b0d11] p-3 font-mono text-xs text-gray-200 placeholder-gray-500 focus:border-blue-500 focus:outline-none"
          />
        )}
      </div>
    </div>
  );
}
