"use client";

import React from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, CheckCircle2, Circle } from "lucide-react";
import { LessonPage } from "@/content/types";
import { useProgress } from "./ProgressContext";

interface PreviousNextNavigationProps {
  daySlug: string;
  currentPage: LessonPage;
  prev: { daySlug: string; page: LessonPage } | null;
  next: { daySlug: string; page: LessonPage } | null;
}

export function PreviousNextNavigation({
  daySlug,
  currentPage,
  prev,
  next,
}: PreviousNextNavigationProps) {
  const { getPageStatus, setPageStatus } = useProgress();
  const status = getPageStatus(daySlug, currentPage.slug);
  const isCompleted = status === "completed";

  const getHref = (targetDaySlug: string, page: LessonPage) =>
    page.type === "overview"
      ? `/course/${targetDaySlug}`
      : `/lesson/${targetDaySlug}/${page.slug}`;

  return (
    <div className="mt-10 border-t border-[#252b36] pt-6 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={() =>
            setPageStatus(
              daySlug,
              currentPage.slug,
              isCompleted ? "in_progress" : "completed"
            )
          }
          className={`inline-flex items-center gap-2 rounded-lg border px-4 py-2 text-sm font-medium transition-colors ${
            isCompleted
              ? "border-emerald-500/40 bg-emerald-500/15 text-emerald-300 hover:bg-emerald-500/25"
              : "border-[#252b36] bg-[#1a1f29] text-gray-200 hover:bg-[#232936] hover:text-white"
          }`}
        >
          {isCompleted ? (
            <>
              <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
              Completed
            </>
          ) : (
            <>
              <Circle className="h-4 w-4" aria-hidden="true" />
              Mark page as completed
            </>
          )}
        </button>

        <Link
          href={`/course/${daySlug}`}
          className="text-sm text-gray-400 hover:text-white transition-colors"
        >
          Back to Day Overview
        </Link>
      </div>

      <nav
        aria-label="Lesson navigation"
        className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3"
      >
        {prev ? (
          <Link
            href={getHref(prev.daySlug, prev.page)}
            className="inline-flex items-center gap-2 rounded-lg border border-[#252b36] bg-[#13161c] px-4 py-3 text-sm text-gray-300 hover:border-gray-600 hover:text-white transition-colors"
          >
            <ArrowLeft className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>
              <span className="block text-[11px] text-gray-500">Previous</span>
              <span className="font-medium">{prev.page.title}</span>
            </span>
          </Link>
        ) : (
          <div />
        )}

        {next ? (
          <Link
            href={getHref(next.daySlug, next.page)}
            className="inline-flex items-center justify-end gap-2 rounded-lg border border-blue-500/40 bg-blue-600/15 px-4 py-3 text-sm text-white hover:bg-blue-600/25 transition-colors"
          >
            <span className="text-right">
              <span className="block text-[11px] text-blue-300">Next</span>
              <span className="font-medium">{next.page.title}</span>
            </span>
            <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
          </Link>
        ) : (
          <Link
            href="/course"
            className="inline-flex items-center justify-end gap-2 rounded-lg border border-[#252b36] bg-[#13161c] px-4 py-3 text-sm text-gray-200 hover:text-white transition-colors"
          >
            <span>Return to Course Overview</span>
            <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
          </Link>
        )}
      </nav>
    </div>
  );
}
