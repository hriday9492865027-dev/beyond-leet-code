"use client";

import React, { useState } from "react";
import { Check, ChevronDown, ChevronUp, Flag } from "lucide-react";
import { Question } from "@/content/types";
import { useProgress } from "./ProgressContext";

interface QuestionNavigatorProps {
  questions: Question[];
  activeIndex: number;
  onSelectQuestion: (index: number) => void;
}

export function QuestionNavigator({
  questions,
  activeIndex,
  onSelectQuestion,
}: QuestionNavigatorProps) {
  const { getQuestionProgress } = useProgress();
  const [mobileExpanded, setMobileExpanded] = useState(false);

  const answeredCount = questions.filter(
    (q) => getQuestionProgress(q.id)?.submitted
  ).length;
  const flaggedCount = questions.filter(
    (q) => getQuestionProgress(q.id)?.flagged
  ).length;
  const notAnsweredCount = questions.length - answeredCount;

  const gridBody = (
    <div className="space-y-4">
      <div className="text-xs text-gray-400">
        {answeredCount} answered · {flaggedCount} marked to review ·{" "}
        {notAnsweredCount} not answered
      </div>

      <div className="grid grid-cols-5 gap-2" role="list" aria-label="Question numbers">
        {questions.map((q, idx) => {
          const qp = getQuestionProgress(q.id);
          const isCurrent = idx === activeIndex;
          const isAnswered = !!qp?.submitted;
          const isFlagged = !!qp?.flagged;

          return (
            <button
              key={q.id}
              type="button"
              onClick={() => onSelectQuestion(idx)}
              aria-current={isCurrent ? "step" : undefined}
              aria-label={`Question ${q.questionNumber}${isAnswered ? ", answered" : ""}${isFlagged ? ", marked to review" : ""}`}
              className={`relative flex h-9 items-center justify-center rounded-md border text-xs font-semibold transition-colors ${
                isCurrent
                  ? "border-blue-400 bg-blue-600 text-white ring-2 ring-blue-500/40"
                  : isAnswered
                  ? "border-emerald-500/40 bg-emerald-500/15 text-emerald-300 hover:bg-emerald-500/25"
                  : isFlagged
                  ? "border-amber-500/40 bg-amber-500/15 text-amber-300 hover:bg-amber-500/25"
                  : "border-[#252b36] bg-[#1a1f29] text-gray-300 hover:border-gray-500 hover:text-white"
              }`}
            >
              <span>{q.questionNumber}</span>
              {isAnswered && (
                <Check
                  className="absolute right-0.5 top-0.5 h-2.5 w-2.5 text-emerald-400"
                  aria-hidden="true"
                />
              )}
              {isFlagged && (
                <Flag
                  className="absolute left-0.5 top-0.5 h-2.5 w-2.5 text-amber-400"
                  aria-hidden="true"
                />
              )}
            </button>
          );
        })}
      </div>

      {/* Source legend */}
      <div className="space-y-1.5 border-t border-[#252b36] pt-3 text-xs text-gray-400">
        <div className="flex items-center gap-2">
          <Check className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
          <span>Answered (tick)</span>
        </div>
        <div className="flex items-center gap-2">
          <Flag className="h-3.5 w-3.5 text-amber-400" aria-hidden="true" />
          <span>Marked to review (flag)</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="inline-block h-3 w-3 rounded border border-[#252b36] bg-[#1a1f29]" />
          <span>Not answered</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="inline-block h-3 w-3 rounded border border-blue-400 bg-blue-600" />
          <span>You are here</span>
        </div>
      </div>
    </div>
  );

  return (
    <aside
      aria-label="Question navigator"
      className="rounded-xl border border-[#252b36] bg-[#13161c] p-4"
    >
      <div className="flex items-center justify-between lg:mb-3">
        <h3 className="text-sm font-semibold text-white">Questions</h3>
        <button
          type="button"
          onClick={() => setMobileExpanded((v) => !v)}
          className="inline-flex items-center gap-1 text-xs text-gray-400 hover:text-white lg:hidden"
          aria-expanded={mobileExpanded}
        >
          <span>
            {answeredCount}/{questions.length}
          </span>
          {mobileExpanded ? (
            <ChevronUp className="h-4 w-4" aria-hidden="true" />
          ) : (
            <ChevronDown className="h-4 w-4" aria-hidden="true" />
          )}
        </button>
      </div>

      <div className={`${mobileExpanded ? "mt-3 block" : "hidden"} lg:block`}>
        {gridBody}
      </div>
    </aside>
  );
}
