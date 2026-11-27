// Shared types for Beyond LeetCode course content
// All content is source-derived from the original Gurujada workshop recordings

export interface VideoEmbed {
  file: string;
  label: string; // "vid 1" or "vid 2"
}

export interface LessonSection {
  heading: string;
  lines: string[];
}

export interface LessonTable {
  title?: string;
  headers: string[];
  rows: string[][];
}

export interface LessonPage {
  id: string;
  title: string;
  type: "overview" | "lesson" | "practice-sheet" | "timed-test";
  slug: string;
  optional?: boolean;
  questionCount?: number;
  durationMinutes?: number;
  videos?: VideoEmbed[];
  tables?: LessonTable[];
  sections?: LessonSection[];
}

export type QuestionType = "single-choice" | "numeric" | "fill-blanks" | "match" | "put-in-order" | "unknown";

export interface Question {
  id: string;
  context: string; // "test-1", "test-2", "exercises", "recap", "unknown"
  questionNumber: number;
  totalQuestions: number;
  type: QuestionType;
  prompt: string;
  code?: string;
  promptAfterCode?: string;
  options?: string[];
  correctAnswer: string | null; // null = NEEDS_VERIFICATION
  feedback?: string;
  sourceScreenshot: string;
  verification: "TRANSCRIBED" | "VERIFIED" | "NEEDS_VERIFICATION";
}

export interface DayData {
  id: string;
  dayNumber: number;
  title: string;
  slug: string;
  description: string;
  pages: LessonPage[];
  questions: Question[];
}

export interface CourseData {
  title: string;
  subtitle: string;
  days: DayData[];
}
