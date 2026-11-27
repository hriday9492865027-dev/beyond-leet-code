import Link from "next/link";
import Image from "next/image";
import { ArrowRight, BookOpen, CheckCircle2, PlayCircle, Sparkles } from "lucide-react";
import { getAllDays } from "@/lib/content-validation";

export default function LandingPage() {
  const days = getAllDays();

  return (
    <div className="min-h-screen flex flex-col bg-[#0b0d11] text-gray-100">
      {/* Top nav */}
      <header className="border-b border-[#252b36] bg-[#13161c]/80 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6">
          <div className="flex items-center gap-2.5">
            <Image
              src="/logo.png"
              alt="Beyond LeetCode logo"
              width={36}
              height={36}
              className="h-9 w-9 rounded-lg object-contain"
            />
            <span className="font-semibold text-white tracking-tight">
              Beyond LeetCode
            </span>
          </div>
          <Link
            href="/course"
            className="inline-flex items-center gap-1.5 rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-500 transition-colors"
          >
            Start Learning
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </header>

      {/* Hero */}
      <main className="flex-1">
        <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:py-24">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-blue-500/30 bg-blue-500/10 px-3 py-1 text-xs font-medium text-blue-300">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Four-Day Open Workshop Reconstruction</span>
            </div>
            <h1 className="mt-5 text-4xl font-bold tracking-tight text-white sm:text-5xl">
              Learn to read the limits, choose the right method, and solve with clarity.
            </h1>
            <p className="mt-5 text-lg leading-relaxed text-gray-300">
              A free, self-paced reconstruction of the four-day{" "}
              <strong className="text-white">Beyond LeetCode</strong> workshop —
              preserving the original lesson flow, embedded walkthrough videos, and
              real-world practice sheets across Two Pointers, Sliding Window,
              Running Totals, and Binary Search on the Answer.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                href="/course"
                className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-6 py-3.5 text-base font-semibold text-white hover:bg-blue-500 transition-colors"
              >
                Start Learning
                <ArrowRight className="h-5 w-5" aria-hidden="true" />
              </Link>
              <Link
                href="/course/day-1-two-pointers"
                className="inline-flex items-center gap-2 rounded-xl border border-[#252b36] bg-[#13161c] px-6 py-3.5 text-base font-medium text-gray-200 hover:border-gray-600 hover:text-white transition-colors"
              >
                Jump to Day 1
              </Link>
            </div>
          </div>

          {/* 4-Day Curriculum Grid */}
          <div className="mt-16 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {days.map((day) => {
              const lessonCount = day.pages.filter((p) => p.type === "lesson" && !p.optional).length;
              const videoCount = day.pages.reduce(
                (acc, p) => acc + (p.videos?.length ?? 0),
                0
              );
              return (
                <Link
                  key={day.id}
                  href={`/course/${day.slug}`}
                  className="group flex flex-col justify-between rounded-xl border border-[#252b36] bg-[#13161c] p-5 hover:border-blue-500/50 hover:bg-[#161a22] transition-colors"
                >
                  <div>
                    <span className="text-xs font-semibold uppercase tracking-wider text-blue-400">
                      Day {day.dayNumber}
                    </span>
                    <h2 className="mt-1.5 text-lg font-semibold text-white group-hover:text-blue-300 transition-colors">
                      {day.title}
                    </h2>
                    <p className="mt-2 text-xs leading-relaxed text-gray-400">
                      {day.description}
                    </p>
                  </div>
                  <div className="mt-5 flex items-center gap-4 border-t border-[#252b36] pt-3 text-xs text-gray-400">
                    <span className="inline-flex items-center gap-1">
                      <BookOpen className="h-3.5 w-3.5 text-gray-500" aria-hidden="true" />
                      {lessonCount} lessons
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <PlayCircle className="h-3.5 w-3.5 text-gray-500" aria-hidden="true" />
                      {videoCount} videos
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>

          {/* Features */}
          <div className="mt-14 grid grid-cols-1 gap-4 rounded-xl border border-[#252b36] bg-[#13161c] p-6 sm:grid-cols-3">
            <div className="flex items-start gap-3">
              <CheckCircle2 className="mt-0.5 h-5 w-5 text-emerald-400 shrink-0" aria-hidden="true" />
              <div>
                <h3 className="text-sm font-semibold text-white">No Account Required</h3>
                <p className="mt-1 text-xs text-gray-400">
                  Your lesson progress and scratchpad notes save locally in your browser.
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <PlayCircle className="mt-0.5 h-5 w-5 text-blue-400 shrink-0" aria-hidden="true" />
              <div>
                <h3 className="text-sm font-semibold text-white">25 Lesson Videos</h3>
                <p className="mt-1 text-xs text-gray-400">
                  Original walkthrough clips embedded directly in each matching lesson.
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <BookOpen className="mt-0.5 h-5 w-5 text-amber-400 shrink-0" aria-hidden="true" />
              <div>
                <h3 className="text-sm font-semibold text-white">Source-Faithful Exercises</h3>
                <p className="mt-1 text-xs text-gray-400">
                  Practice sheets and timed tests reconstructed directly from workshop records.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-[#252b36] py-6 text-center text-xs text-gray-500">
        Beyond LeetCode — Four-Day Open Learning Reconstruction (Days 1–4)
      </footer>
    </div>
  );
}
