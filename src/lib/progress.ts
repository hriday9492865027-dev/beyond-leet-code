// LocalStorage progress persistence for Beyond LeetCode
// Stores stable day, page/lesson, and question IDs with browser-local persistence.

export type CompletionStatus = "not_started" | "in_progress" | "completed";

export interface QuestionProgress {
  answer: string;
  submitted: boolean;
  flagged: boolean;
  updatedAt: number;
}

export interface CourseProgressState {
  pages: Record<string, CompletionStatus>; // key: `${daySlug}/${pageSlug}`
  questions: Record<string, QuestionProgress>; // key: question.id
  videosWatched: Record<string, boolean>; // key: video filename
}

const STORAGE_KEY = "beyond_leetcode_progress_v1";

const DEFAULT_STATE: CourseProgressState = {
  pages: {},
  questions: {},
  videosWatched: {},
};

export function loadProgress(): CourseProgressState {
  if (typeof window === "undefined") return DEFAULT_STATE;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_STATE;
    const parsed = JSON.parse(raw) as Partial<CourseProgressState>;
    return {
      pages: parsed.pages ?? {},
      questions: parsed.questions ?? {},
      videosWatched: parsed.videosWatched ?? {},
    };
  } catch {
    return DEFAULT_STATE;
  }
}

export function saveProgress(state: CourseProgressState): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota errors
  }
}

export function resetAllProgress(): CourseProgressState {
  if (typeof window !== "undefined") {
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore
    }
  }
  return DEFAULT_STATE;
}

export function getPageKey(daySlug: string, pageSlug: string): string {
  return `${daySlug}/${pageSlug}`;
}
