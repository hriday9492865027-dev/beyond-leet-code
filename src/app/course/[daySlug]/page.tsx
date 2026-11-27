import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowRight, BookOpen, Clock, FileText, PlayCircle } from "lucide-react";
import { getAllDays, getDayBySlug } from "@/lib/content-validation";
import { CourseSidebar } from "@/components/CourseSidebar";
import { GurujadaTopBar } from "@/components/GurujadaTopBar";

export function generateStaticParams() {
  return getAllDays().map((d) => ({ daySlug: d.slug }));
}

export default async function DayOverviewPage({
  params,
}: {
  params: Promise<{ daySlug: string }>;
}) {
  const { daySlug } = await params;
  const day = getDayBySlug(daySlug);
  if (!day) {
    notFound();
  }
  const days = getAllDays();
  const firstLesson = day.pages.find((p) => p.type !== "overview");

  return (
    <div className="min-h-screen flex flex-col lg:flex-row bg-[#0b0d11] text-gray-100">
      <CourseSidebar days={days} activeDay={day} activePageSlug="overview" />

      <div className="flex-1 flex flex-col min-w-0">
        <GurujadaTopBar days={days} activeDay={day} />
        <main className="flex-1 px-4 py-8 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-4xl">
          <div className="mb-8 border-b border-[#252b36] pb-6">
            <span className="text-xs font-semibold uppercase tracking-wider text-blue-400">
              Day {day.dayNumber} Overview
            </span>
            <h1 className="mt-1.5 text-3xl font-bold text-white">{day.title}</h1>
            <p className="mt-3 text-sm leading-relaxed text-gray-300">
              {day.description}
            </p>
            {firstLesson && (
              <div className="mt-5">
                <Link
                  href={`/lesson/${day.slug}/${firstLesson.slug}`}
                  className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-medium text-white hover:bg-blue-500 transition-colors"
                >
                  Start with {firstLesson.title}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            )}
          </div>

          <h2 className="text-base font-semibold text-white mb-4">
            Original Workshop Sequence ({day.pages.length} pages)
          </h2>

          <div className="space-y-3">
            {day.pages
              .filter((p) => p.type !== "overview")
              .map((page, idx) => (
                <Link
                  key={page.id}
                  href={`/lesson/${day.slug}/${page.slug}`}
                  className="group flex items-center justify-between gap-4 rounded-xl border border-[#252b36] bg-[#13161c] p-4 hover:border-blue-500/40 hover:bg-[#161a22] transition-colors"
                >
                  <div className="flex items-center gap-3.5">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#1a1f29] text-xs font-semibold text-gray-300 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                      {idx + 1}
                    </span>
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-sm font-semibold text-white">
                          {page.title}
                        </span>
                        {page.optional && (
                          <span className="rounded-full border border-[#252b36] bg-[#1a1f29] px-2 py-0.5 text-[11px] text-gray-400">
                            Optional
                          </span>
                        )}
                      </div>
                      <div className="mt-1 flex flex-wrap items-center gap-3 text-xs text-gray-400">
                        {page.type === "lesson" && (
                          <span className="inline-flex items-center gap-1">
                            <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                            Lesson
                          </span>
                        )}
                        {page.type === "practice-sheet" && (
                          <span className="inline-flex items-center gap-1 text-sky-400">
                            <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                            Practice sheet
                          </span>
                        )}
                        {page.type === "timed-test" && (
                          <span className="inline-flex items-center gap-1 text-amber-400">
                            <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                            Timed test
                          </span>
                        )}
                        {page.videos && page.videos.length > 0 && (
                          <span className="inline-flex items-center gap-1">
                            <PlayCircle className="h-3.5 w-3.5" aria-hidden="true" />
                            {page.videos.length} video{page.videos.length > 1 ? "s" : ""}
                          </span>
                        )}
                        {page.questionCount && (
                          <span>{page.questionCount} questions</span>
                        )}
                      </div>
                    </div>
                  </div>
                  <ArrowRight className="h-4 w-4 text-gray-500 group-hover:text-white shrink-0" aria-hidden="true" />
                </Link>
              ))}
          </div>
        </div>
      </main>
      </div>
    </div>
  );
}
