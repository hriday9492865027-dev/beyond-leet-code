"use client";

import React, { createContext, useContext, useSyncExternalStore } from "react";
import {
  CompletionStatus,
  CourseProgressState,
  QuestionProgress,
  getPageKey,
  loadProgress,
  resetAllProgress,
  saveProgress,
} from "@/lib/progress";

interface ProgressContextValue {
  state: CourseProgressState;
  hydrated: boolean;
  getPageStatus: (daySlug: string, pageSlug: string) => CompletionStatus;
  setPageStatus: (daySlug: string, pageSlug: string, status: CompletionStatus) => void;
  getQuestionProgress: (questionId: string) => QuestionProgress | undefined;
  saveQuestionAnswer: (questionId: string, answer: string, submitted: boolean) => void;
  toggleQuestionFlag: (questionId: string) => void;
  markVideoWatched: (videoFile: string) => void;
  resetProgress: () => void;
}

const DEFAULT_SNAPSHOT: CourseProgressState = {
  pages: {},
  questions: {},
  videosWatched: {},
};

let listeners: Array<() => void> = [];
let cachedRaw: string | null = null;
let cachedState: CourseProgressState = DEFAULT_SNAPSHOT;

function subscribe(listener: () => void) {
  listeners = [...listeners, listener];
  const onStorage = () => listener();
  window.addEventListener("storage", onStorage);
  return () => {
    listeners = listeners.filter((l) => l !== listener);
    window.removeEventListener("storage", onStorage);
  };
}

function getSnapshot(): CourseProgressState {
  if (typeof window === "undefined") return DEFAULT_SNAPSHOT;
  try {
    const raw = window.localStorage.getItem("beyond_leetcode_progress_v1");
    if (raw === cachedRaw) return cachedState;
    cachedRaw = raw;
    cachedState = raw ? loadProgress() : DEFAULT_SNAPSHOT;
    return cachedState;
  } catch {
    return DEFAULT_SNAPSHOT;
  }
}

function getServerSnapshot(): CourseProgressState {
  return DEFAULT_SNAPSHOT;
}

function emitChange() {
  for (const listener of listeners) {
    listener();
  }
}

const ProgressContext = createContext<ProgressContextValue | null>(null);

export function ProgressProvider({ children }: { children: React.ReactNode }) {
  const state = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const hydrated = useSyncExternalStore(
    subscribe,
    () => true,
    () => false
  );

  const updateState = (updater: (prev: CourseProgressState) => CourseProgressState) => {
    const next = updater(getSnapshot());
    saveProgress(next);
    cachedRaw = null;
    emitChange();
  };

  const getPageStatus = (daySlug: string, pageSlug: string): CompletionStatus => {
    return state.pages[getPageKey(daySlug, pageSlug)] ?? "not_started";
  };

  const setPageStatus = (daySlug: string, pageSlug: string, status: CompletionStatus) => {
    const key = getPageKey(daySlug, pageSlug);
    updateState((prev) => ({
      ...prev,
      pages: { ...prev.pages, [key]: status },
    }));
  };

  const getQuestionProgress = (questionId: string) => state.questions[questionId];

  const saveQuestionAnswer = (questionId: string, answer: string, submitted: boolean) => {
    updateState((prev) => {
      const existing = prev.questions[questionId];
      return {
        ...prev,
        questions: {
          ...prev.questions,
          [questionId]: {
            answer,
            submitted,
            flagged: existing?.flagged ?? false,
            updatedAt: Date.now(),
          },
        },
      };
    });
  };

  const toggleQuestionFlag = (questionId: string) => {
    updateState((prev) => {
      const existing = prev.questions[questionId];
      return {
        ...prev,
        questions: {
          ...prev.questions,
          [questionId]: {
            answer: existing?.answer ?? "",
            submitted: existing?.submitted ?? false,
            flagged: !(existing?.flagged ?? false),
            updatedAt: Date.now(),
          },
        },
      };
    });
  };

  const markVideoWatched = (videoFile: string) => {
    updateState((prev) => ({
      ...prev,
      videosWatched: { ...prev.videosWatched, [videoFile]: true },
    }));
  };

  const resetProgress = () => {
    resetAllProgress();
    cachedRaw = null;
    emitChange();
  };

  return (
    <ProgressContext.Provider
      value={{
        state,
        hydrated,
        getPageStatus,
        setPageStatus,
        getQuestionProgress,
        saveQuestionAnswer,
        toggleQuestionFlag,
        markVideoWatched,
        resetProgress,
      }}
    >
      {children}
    </ProgressContext.Provider>
  );
}

export function useProgress() {
  const ctx = useContext(ProgressContext);
  if (!ctx) {
    throw new Error("useProgress must be used within a ProgressProvider");
  }
  return ctx;
}
