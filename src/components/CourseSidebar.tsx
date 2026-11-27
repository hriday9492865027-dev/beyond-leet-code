"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  BookOpen,
  CheckCircle2,
  Circle,
  Clock,
  FileText,
  Home,
  LayoutGrid,
  Menu,
  PlayCircle,
  RotateCcw,
  X,
} from "lucide-react";
import { DayData, LessonPage } from "@/content/types";
import { useProgress } from "./ProgressContext";

interface CourseSidebarProps {
  days: DayData[];
  activeDay: DayData;
  activePageSlug?: string;
}

function PageTypeBadge({ page }: { page: LessonPage }) {
  if (page.type === "overview") return <span className="text-[11px] text-gray-400">Overview</span>;
  if (page.type === "timed-test")
    return (
      <span className="inline-flex items-center gap-1 text-[11px] text-amber-400">
        <Clock className="h-3 w-3" aria-hidden="true" />
        Timed test
      </span>
    );
  if (page.type === "practice-sheet")
    return (
      <span className="inline-flex items-center gap-1 text-[11px] text-sky-400">
        <FileText className="h-3 w-3" aria-hidden="true" />
        Practice sheet
      </span>
    );
  return (
    <span className="inline-flex items-center gap-1 text-[11px] text-gray-400">
      <PlayCircle className="h-3 w-3" aria-hidden="true" />
      {page.optional ? "Lesson · Optional" : "Lesson"}
    </span>
  );
}

export function CourseSidebar({ days, activeDay, activePageSlug }: CourseSidebarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [confirmReset, setConfirmReset] = useState(false);
  const { getPageStatus, resetProgress } = useProgress();

  const requiredPages = activeDay.pages.filter((p) => p.type !== "overview" && !p.optional);
  const completedCount = requiredPages.filter(
    (p) => getPageStatus(activeDay.slug, p.slug) === "completed"
  ).length;

  const sidebarContent = (
    <div className="flex h-full flex-col bg-[#13161c] border-r border-[#252b36]">
      {/* Top workspace header */}
      <div className="border-b border-[#252b36] p-4">
        <div className="flex items-center justify-between gap-2">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-gray-400 hover:text-white transition-colors"
          >
            <Home className="h-3.5 w-3.5" aria-hidden="true" />
            Home
          </Link>
          <Link
            href="/course"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-blue-400 hover:text-blue-300 transition-colors"
          >
            <LayoutGrid className="h-3.5 w-3.5" aria-hidden="true" />
            All 4 Days
          </Link>
        </div>

        <div className="mt-3 flex items-center gap-2.5">
          <Image
            src="/logo.png"
            alt="Beyond LeetCode logo"
            width={32}
            height={32}
            className="h-8 w-8 shrink-0 rounded-lg object-contain"
          />
          <div className="min-w-0">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-gray-400">
              Beyond LeetCode
            </p>
            <h2 className="mt-0.5 text-sm font-semibold text-white truncate">
              Day {activeDay.dayNumber} — {activeDay.title}
            </h2>
          </div>
        </div>
        <p className="mt-1.5 text-xs text-gray-400" aria-live="polite">
          {activeDay.pages.length} pages · {completedCount} of {requiredPages.length} core done
        </p>

        {/* Day switcher pills */}
        <nav aria-label="Switch workshop day" className="mt-3 grid grid-cols-4 gap-1.5">
          {days.map((d) => {
            const isCurrent = d.dayNumber === activeDay.dayNumber;
            return (
              <Link
                key={d.id}
                href={`/course/${d.slug}`}
                onClick={() => setMobileOpen(false)}
                className={`rounded-md px-2 py-1 text-center text-xs font-medium transition-colors ${
                  isCurrent
                    ? "bg-blue-600 text-white"
                    : "bg-[#1a1f29] text-gray-300 hover:bg-[#232936] hover:text-white"
                }`}
              >
                D{d.dayNumber}
              </Link>
            );
          })}
        </nav>
      </div>

      {/* Page list */}
      <nav aria-label={`Day ${activeDay.dayNumber} pages`} className="flex-1 overflow-y-auto p-3 space-y-1">
        {activeDay.pages.map((page) => {
          const isActive = activePageSlug
            ? page.slug === activePageSlug
            : page.type === "overview";
          const status = getPageStatus(activeDay.slug, page.slug);
          const href =
            page.type === "overview"
              ? `/course/${activeDay.slug}`
              : `/lesson/${activeDay.slug}/${page.slug}`;

          return (
            <Link
              key={page.id}
              href={href}
              onClick={() => setMobileOpen(false)}
              aria-current={isActive ? "page" : undefined}
              className={`group flex items-start gap-2.5 rounded-lg px-3 py-2.5 text-left transition-colors ${
                isActive
                  ? "bg-blue-600/15 border border-blue-500/40 text-white"
                  : "border border-transparent text-gray-300 hover:bg-[#1a1f29] hover:text-white"
              }`}
            >
              <span className="mt-0.5 shrink-0" aria-label={`Status: ${status.replace("_", " ")}`}>
                {status === "completed" ? (
                  <CheckCircle2 className="h-4 w-4 text-emerald-400" aria-hidden="true" />
                ) : status === "in_progress" ? (
                  <BookOpen className="h-4 w-4 text-amber-400" aria-hidden="true" />
                ) : (
                  <Circle className="h-4 w-4 text-gray-500" aria-hidden="true" />
                )}
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-sm font-medium leading-snug">{page.title}</span>
                <span className="mt-0.5 block">
                  <PageTypeBadge page={page} />
                </span>
              </span>
            </Link>
          );
        })}
      </nav>

      {/* Footer / Reset local progress */}
      <div className="border-t border-[#252b36] p-3">
        <p className="text-[11px] text-gray-500 mb-2">
          Progress is saved locally in this browser.
        </p>
        {!confirmReset ? (
          <button
            type="button"
            onClick={() => setConfirmReset(true)}
            className="inline-flex w-full items-center justify-center gap-1.5 rounded-md border border-[#252b36] bg-[#1a1f29] px-3 py-1.5 text-xs font-medium text-gray-300 hover:bg-[#232936] hover:text-white transition-colors"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            Reset local progress
          </button>
        ) : (
          <div className="rounded-md border border-red-500/40 bg-red-950/30 p-2.5">
            <p className="text-xs text-red-200 mb-2">Clear all saved progress?</p>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => {
                  resetProgress();
                  setConfirmReset(false);
                }}
                className="flex-1 rounded bg-red-600 px-2 py-1 text-xs font-medium text-white hover:bg-red-500"
              >
                Confirm
              </button>
              <button
                type="button"
                onClick={() => setConfirmReset(false)}
                className="flex-1 rounded bg-[#1a1f29] px-2 py-1 text-xs font-medium text-gray-300 hover:text-white"
              >
                Cancel
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );

  return (
    <>
      {/* Mobile top bar */}
      <div className="sticky top-0 z-30 flex items-center justify-between border-b border-[#252b36] bg-[#13161c] px-4 py-3 lg:hidden">
        <button
          type="button"
          onClick={() => setMobileOpen(true)}
          aria-label="Open course navigation"
          className="inline-flex items-center gap-2 rounded-md border border-[#252b36] bg-[#1a1f29] px-3 py-1.5 text-sm font-medium text-gray-200 hover:text-white"
        >
          <Menu className="h-4 w-4" aria-hidden="true" />
          <span>Day {activeDay.dayNumber} Menu</span>
        </button>
        <Link href="/course" className="text-xs font-medium text-blue-400 hover:text-blue-300">
          All 4 Days
        </Link>
      </div>

      {/* Desktop persistent sidebar */}
      <aside className="hidden lg:block lg:w-72 lg:shrink-0 lg:sticky lg:top-0 lg:h-screen">
        {sidebarContent}
      </aside>

      {/* Mobile slide-over drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden" role="dialog" aria-modal="true" aria-label="Course navigation">
          <div
            className="fixed inset-0 bg-black/70"
            onClick={() => setMobileOpen(false)}
            aria-hidden="true"
          />
          <div className="relative z-10 flex w-80 max-w-[85vw] flex-col">
            <button
              type="button"
              onClick={() => setMobileOpen(false)}
              aria-label="Close course navigation"
              className="absolute right-3 top-3 z-20 rounded-md p-1.5 text-gray-400 hover:bg-[#1a1f29] hover:text-white"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
            {sidebarContent}
          </div>
        </div>
      )}
    </>
  );
}
