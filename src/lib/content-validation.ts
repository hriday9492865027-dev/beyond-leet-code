// Course lookup helpers and build-time Day 5 exclusion validation

import { courseData } from "@/content/course";
import { DayData, LessonPage, Question } from "@/content/types";

/**
 * Validates that no Day 5 content, route, or media exists anywhere in the course data.
 * Throws immediately if a violation is detected.
 */
export function validateNoDay5(): void {
  for (const day of courseData.days) {
    if (
      day.dayNumber === 5 ||
      day.id.toLowerCase().includes("day-5") ||
      day.slug.toLowerCase().includes("day-5")
    ) {
      throw new Error(`DAY 5 EXCLUSION VIOLATION in day: ${day.id}`);
    }
    for (const page of day.pages) {
      if (page.videos) {
        for (const v of page.videos) {
          if (v.file.toLowerCase().includes("day-5")) {
            throw new Error(`DAY 5 EXCLUSION VIOLATION in video: ${v.file}`);
          }
        }
      }
    }
  }
}

// Run validation at module load time
validateNoDay5();

export function getAllDays(): DayData[] {
  return courseData.days;
}

export function getDayBySlug(daySlug: string): DayData | undefined {
  if (daySlug.toLowerCase().includes("day-5")) return undefined;
  return courseData.days.find((d) => d.slug === daySlug || d.id === daySlug);
}

export function getPageBySlugs(
  daySlug: string,
  pageSlug: string
): { day: DayData; page: LessonPage; pageIndex: number } | undefined {
  const day = getDayBySlug(daySlug);
  if (!day) return undefined;
  const pageIndex = day.pages.findIndex((p) => p.slug === pageSlug || p.id === pageSlug);
  if (pageIndex === -1) return undefined;
  return { day, page: day.pages[pageIndex], pageIndex };
}

export function getAdjacentPages(
  daySlug: string,
  pageSlug: string
): {
  prev: { daySlug: string; page: LessonPage } | null;
  next: { daySlug: string; page: LessonPage } | null;
} {
  const found = getPageBySlugs(daySlug, pageSlug);
  if (!found) return { prev: null, next: null };

  const { day, pageIndex } = found;
  const prevPage = pageIndex > 0 ? day.pages[pageIndex - 1] : null;
  const nextPage = pageIndex < day.pages.length - 1 ? day.pages[pageIndex + 1] : null;

  return {
    prev: prevPage ? { daySlug: day.slug, page: prevPage } : null,
    next: nextPage ? { daySlug: day.slug, page: nextPage } : null,
  };
}

export function getQuestionsForPage(day: DayData, page: LessonPage): Question[] {
  if (page.type !== "practice-sheet" && page.type !== "timed-test") {
    return [];
  }
  if (page.slug === "test-1") {
    return day.questions.filter((q) => q.context === "test-1");
  }
  if (page.slug === "test-2") {
    return day.questions.filter((q) => q.context === "test-2");
  }
  if (page.slug.startsWith("recap")) {
    return day.questions.filter((q) => q.context === "recap");
  }
  if (page.slug.startsWith("exercises")) {
    // On Day 2, OCR classified some exercises under test-1 due to page header overlap;
    // return all exercises (and fallback test-1 on Day 2 since Day 2 has no Test 1)
    const ex = day.questions.filter((q) => q.context === "exercises");
    if (day.dayNumber === 2 && ex.length < 5) {
      return day.questions;
    }
    return ex;
  }
  return [];
}
