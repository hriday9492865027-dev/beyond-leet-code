"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowLeft, Clock, FileText, Timer } from "lucide-react";
import { LessonPage, Question } from "@/content/types";
import { QuestionNavigator } from "./QuestionNavigator";
import { QuestionRenderer } from "./QuestionRenderer";
import { useProgress } from "./ProgressContext";

interface PracticeSheetRunnerProps {
  daySlug: string;
  page: LessonPage;
  questions: Question[];
}

function formatMMSS(totalSec: number): string {
  const m = Math.floor(totalSec / 60);
  const s = totalSec % 60;
  return `${m}:${String(s).padStart(2, "0")}`;
}

export function PracticeSheetRunner({
  daySlug,
  page,
  questions,
}: PracticeSheetRunnerProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [questionSec, setQuestionSec] = useState(0);
  const [totalSec, setTotalSec] = useState(0);
  const [remainingSec, setRemainingSec] = useState(
    page.durationMinutes ? page.durationMinutes * 60 : null
  );
  const { getQuestionProgress, setPageStatus, getPageStatus } = useProgress();

  // Live Gurujada-style question + total practice + countdown timers
  useEffect(() => {
    const id = window.setInterval(() => {
      setQuestionSec((q) => q + 1);
      setTotalSec((t) => t + 1);
      setRemainingSec((r) => (r !== null && r > 0 ? r - 1 : r));
    }, 1000);
    return () => window.clearInterval(id);
  }, []);

  const handleSelectQuestion = (idx: number) => {
    setActiveIndex(idx);
    setQuestionSec(0);
  };

  if (questions.length === 0) {
    return (
      <div className="rounded-xl border border-[#252b36] bg-[#13161c] p-6 text-sm text-gray-300">
        <div className="flex items-center gap-2 text-white font-medium mb-2">
          <FileText className="h-4 w-4 text-sky-400" aria-hidden="true" />
          <span>{page.title}</span>
        </div>
        <p className="text-gray-400">
          Individual question prompts for this sheet were not fully captured in the
          inspected screenshots/recordings and are tracked under{" "}
          <code>NEEDS_VERIFICATION</code>.
        </p>
      </div>
    );
  }

  const currentQuestion = questions[activeIndex] ?? questions[0];
  const answeredCount = questions.filter(
    (q) => getQuestionProgress(q.id)?.submitted
  ).length;
  const isSheetSubmitted = getPageStatus(daySlug, page.slug) === "completed";

  const handleSubmitSheet = () => {
    setPageStatus(daySlug, page.slug, "completed");
  };

  return (
    <div className="space-y-5">
      {/* Gurujada-style Sheet Timer & Leave Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#252b36] bg-[#13161c] px-4 py-3 text-xs">
        <div className="flex flex-wrap items-center gap-4 text-gray-300">
          {remainingSec !== null && (
            <span className="inline-flex items-center gap-1.5 rounded-md bg-amber-500/15 px-2.5 py-1 font-semibold text-amber-300">
              <Clock className="h-3.5 w-3.5" aria-hidden="true" />
              {formatMMSS(remainingSec)} left
            </span>
          )}
          <span className="inline-flex items-center gap-1.5 text-gray-400">
            <Timer className="h-3.5 w-3.5" aria-hidden="true" />
            Question: <strong className="text-gray-200">{questionSec} s</strong>
          </span>
          <span className="text-gray-400">
            Total practice: <strong className="text-gray-200">{totalSec} s</strong>
          </span>
        </div>

        <Link
          href={`/course/${daySlug}`}
          className="inline-flex items-center gap-1.5 rounded-md border border-[#252b36] bg-[#1a1f29] px-3 py-1.5 font-medium text-gray-200 hover:text-white transition-colors"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          Leave sheet
        </Link>
      </div>

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-[minmax(0,1fr)_280px]">
        <div className="space-y-4">
          <QuestionRenderer
            key={currentQuestion.id}
            question={currentQuestion}
            hasNextQuestion={activeIndex < questions.length - 1}
            onNextQuestion={() =>
              handleSelectQuestion(Math.min(questions.length - 1, activeIndex + 1))
            }
          />
        </div>

        <div className="space-y-4">
          <QuestionNavigator
            questions={questions}
            activeIndex={activeIndex}
            onSelectQuestion={handleSelectQuestion}
          />

          <button
            type="button"
            onClick={handleSubmitSheet}
            className={`w-full rounded-lg border px-4 py-2.5 text-sm font-medium transition-colors ${
              isSheetSubmitted
                ? "border-emerald-500/50 bg-emerald-600/30 text-emerald-100"
                : "border-emerald-500/40 bg-emerald-600/20 text-emerald-200 hover:bg-emerald-600/30"
            }`}
          >
            {isSheetSubmitted
              ? `Sheet Submitted (${answeredCount}/${questions.length})`
              : `Submit sheet (${answeredCount}/${questions.length} answered)`}
          </button>
        </div>
      </div>
    </div>
  );
}
