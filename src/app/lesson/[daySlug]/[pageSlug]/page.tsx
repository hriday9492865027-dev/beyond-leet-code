import { notFound } from "next/navigation";
import {
  getAdjacentPages,
  getAllDays,
  getPageBySlugs,
  getQuestionsForPage,
} from "@/lib/content-validation";
import { CourseSidebar } from "@/components/CourseSidebar";
import { GurujadaTopBar } from "@/components/GurujadaTopBar";
import { LessonContentRenderer } from "@/components/LessonContentRenderer";
import { PracticeSheetRunner } from "@/components/PracticeSheetRunner";
import { PreviousNextNavigation } from "@/components/PreviousNextNavigation";

export function generateStaticParams() {
  const params: { daySlug: string; pageSlug: string }[] = [];
  for (const day of getAllDays()) {
    for (const page of day.pages) {
      if (page.type !== "overview") {
        params.push({ daySlug: day.slug, pageSlug: page.slug });
      }
    }
  }
  return params;
}

export default async function LessonOrAssessmentPage({
  params,
}: {
  params: Promise<{ daySlug: string; pageSlug: string }>;
}) {
  const { daySlug, pageSlug } = await params;
  const found = getPageBySlugs(daySlug, pageSlug);
  if (!found) {
    notFound();
  }

  const { day, page } = found;
  const days = getAllDays();
  const { prev, next } = getAdjacentPages(daySlug, pageSlug);
  const isAssessment = page.type === "practice-sheet" || page.type === "timed-test";
  const questions = isAssessment ? getQuestionsForPage(day, page) : [];

  return (
    <div className="min-h-screen flex flex-col lg:flex-row bg-[#0b0d11] text-gray-100">
      <CourseSidebar days={days} activeDay={day} activePageSlug={page.slug} />

      <div className="flex-1 flex flex-col min-w-0">
        <GurujadaTopBar days={days} activeDay={day} />
        <main className="flex-1 px-4 py-8 sm:px-8 lg:px-10">
          <div className="mx-auto max-w-5xl">
            {/* Header */}
            <header className="mb-8 border-b border-[#252b36] pb-5">
              <div className="flex flex-wrap items-center gap-2 text-xs text-gray-400">
                <span>Day {day.dayNumber}</span>
                <span>·</span>
                <span>{day.title}</span>
                {page.optional && (
                  <>
                    <span>·</span>
                    <span className="rounded-full border border-[#252b36] bg-[#1a1f29] px-2 py-0.5 text-[11px] text-gray-300">
                      Optional
                    </span>
                  </>
                )}
              </div>
              <h1 className="mt-1.5 text-2xl font-bold text-white sm:text-3xl">
                {page.title}
              </h1>
            </header>

            {/* Body */}
            {isAssessment ? (
              <PracticeSheetRunner
                daySlug={day.slug}
                page={page}
                questions={questions}
              />
            ) : (
              <LessonContentRenderer daySlug={day.slug} page={page} />
            )}

            {/* Bottom navigation */}
            <PreviousNextNavigation
              daySlug={day.slug}
              currentPage={page}
              prev={prev}
              next={next}
            />
          </div>
        </main>
      </div>
    </div>
  );
}
