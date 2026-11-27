"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, BookOpen, CheckCircle2, FileText, Home, PlayCircle } from "lucide-react";
import { getAllDays } from "@/lib/content-validation";
import { useProgress } from "@/components/ProgressContext";

export default function CourseOverviewPage() {
  const days = getAllDays();
  const { getPageStatus } = useProgress();

  return (
    <div className="min-h-screen bg-[#0b0d11] text-gray-100">
      <header className="border-b border-[#252b36] bg-[#13161c]">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-4 sm:px-6">
          <div className="flex items-center gap-3">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 text-sm text-gray-400 hover:text-white transition-colors"
            >
              <Home className="h-4 w-4" aria-hidden="true" />
              Home
            </Link>
            <span className="text-gray-600">/</span>
            <h1 className="text-sm font-semibold text-white">Course Overview</h1>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-white sm:text-3xl">
            Beyond LeetCode — Four-Day Curriculum
          </h2>
          <p className="mt-2 text-sm text-gray-400">
            Select a day below to follow the original workshop sequence. Progress is saved locally in your browser.
          </p>
        </div>

        <div className="space-y-5">
          {days.map((day) => {
            const corePages = day.pages.filter((p) => p.type !== "overview" && !p.optional);
            const completedCount = corePages.filter(
              (p) => getPageStatus(day.slug, p.slug) === "completed"
            ).length;
            const pct = corePages.length > 0 ? Math.round((completedCount / corePages.length) * 100) : 0;
            const videoCount = day.pages.reduce((sum, p) => sum + (p.videos?.length ?? 0), 0);

            return (
              <div
                key={day.id}
                className="rounded-xl border border-[#252b36] bg-[#13161c] p-6 transition-colors hover:border-gray-600"
              >
                <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                  <div className="space-y-2">
                    <div className="flex items-center gap-2.5">
                      <span className="rounded-md bg-blue-600/20 px-2.5 py-0.5 text-xs font-semibold text-blue-300">
                        Day {day.dayNumber}
                      </span>
                      {completedCount === corePages.length && corePages.length > 0 && (
                        <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/15 px-2.5 py-0.5 text-xs font-medium text-emerald-300">
                          <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                          Completed
                        </span>
                      )}
                    </div>
                    <h3 className="text-xl font-semibold text-white">{day.title}</h3>
                    <p className="max-w-2xl text-sm text-gray-400">{day.description}</p>

                    <div className="flex flex-wrap items-center gap-4 pt-2 text-xs text-gray-400">
                      <span className="inline-flex items-center gap-1.5">
                        <BookOpen className="h-3.5 w-3.5 text-gray-500" aria-hidden="true" />
                        {day.pages.length} pages
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <PlayCircle className="h-3.5 w-3.5 text-gray-500" aria-hidden="true" />
                        {videoCount} lesson videos
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <FileText className="h-3.5 w-3.5 text-gray-500" aria-hidden="true" />
                        {day.questions.length} extracted questions
                      </span>
                    </div>
                  </div>

                  <Link
                    href={`/course/${day.slug}`}
                    className="inline-flex shrink-0 items-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-medium text-white hover:bg-blue-500 transition-colors"
                  >
                    {completedCount > 0 ? "Continue Day" : "Open Day"}
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>

                {/* Progress bar */}
                <div className="mt-5">
                  <div className="flex items-center justify-between text-xs text-gray-400 mb-1.5">
                    <span>Core progress</span>
                    <span>
                      {completedCount} / {corePages.length} ({pct}%)
                    </span>
                  </div>
                  <div className="h-2 w-full overflow-hidden rounded-full bg-[#0b0d11]">
                    <div
                      className="h-full rounded-full bg-blue-500 transition-all"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </main>
    </div>
  );
}
