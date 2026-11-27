"use client";

import React from "react";
import { BookOpen, CheckCircle2, Circle } from "lucide-react";
import { LessonPage } from "@/content/types";
import { LessonVideoPlayer } from "./LessonVideoPlayer";
import { useProgress } from "./ProgressContext";

interface LessonContentRendererProps {
  daySlug: string;
  page: LessonPage;
}

export function LessonContentRenderer({ daySlug, page }: LessonContentRendererProps) {
  const { state, getPageStatus } = useProgress();
  const pageCompleted = getPageStatus(daySlug, page.slug) === "completed";
  const hasVideos = !!(page.videos && page.videos.length > 0);

  return (
    <div className="space-y-8">
      {/* Gurujada-style "Still to do" checklist */}
      {!page.optional && (
        <div className="rounded-xl border border-[#252b36] bg-[#13161c] p-4">
          <h2 className="text-xs font-semibold uppercase tracking-wider text-gray-400 mb-2.5">
            Still to do
          </h2>
          <ul className="space-y-2 text-sm">
            <li className="flex items-center gap-2 text-gray-300">
              {pageCompleted ? (
                <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0" aria-hidden="true" />
              ) : (
                <Circle className="h-4 w-4 text-gray-500 shrink-0" aria-hidden="true" />
              )}
              <span>Read to the end of the page</span>
            </li>
            {hasVideos &&
              page.videos!.map((v, idx) => {
                const watched = !!state.videosWatched[v.file];
                return (
                  <li key={v.file} className="flex items-center gap-2 text-gray-300">
                    {watched ? (
                      <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0" aria-hidden="true" />
                    ) : (
                      <Circle className="h-4 w-4 text-gray-500 shrink-0" aria-hidden="true" />
                    )}
                    <span>Watch the video in part {idx + 1} ({v.label})</span>
                  </li>
                );
              })}
          </ul>
        </div>
      )}

      {/* Embedded lesson videos (vid 1, vid 2) */}
      {hasVideos && (
        <LessonVideoPlayer videos={page.videos!} lessonTitle={page.title} />
      )}

      {/* Source-verified tables */}
      {page.tables && page.tables.length > 0 && (
        <div className="space-y-6">
          {page.tables.map((tbl, tIdx) => (
            <div
              key={tIdx}
              className="rounded-xl border border-[#252b36] bg-[#13161c] p-5"
            >
              {tbl.title && (
                <p className="mb-3 text-sm font-medium text-gray-200">
                  {tbl.title}
                </p>
              )}
              <div className="overflow-x-auto">
                <table className="w-full border-collapse text-left text-sm">
                  <thead>
                    <tr className="border-b border-[#252b36] bg-[#0b0d11]">
                      {tbl.headers.map((h, hIdx) => (
                        <th
                          key={hIdx}
                          className="border border-[#252b36] px-3.5 py-2.5 text-xs font-semibold text-white whitespace-nowrap"
                        >
                          {h}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {tbl.rows.map((row, rIdx) => (
                      <tr
                        key={rIdx}
                        className="border-b border-[#252b36] hover:bg-[#1a1f29]/60 transition-colors"
                      >
                        {row.map((cell, cIdx) => (
                          <td
                            key={cIdx}
                            className="border border-[#252b36] px-3.5 py-2 text-xs text-gray-200"
                          >
                            {cell}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Source-extracted lesson sections */}
      {page.sections && page.sections.length > 0 ? (
        <div className="space-y-5">
          {page.sections.map((section, idx) => (
            <section
              key={`${section.heading}-${idx}`}
              className="rounded-xl border border-[#252b36] bg-[#13161c] p-5"
            >
              <h2 className="flex items-center gap-2 text-base font-semibold text-white">
                <BookOpen className="h-4 w-4 text-blue-400 shrink-0" aria-hidden="true" />
                <span>{section.heading}</span>
              </h2>
              <div className="mt-3 space-y-2 text-sm leading-relaxed text-gray-300">
                {section.lines.map((line, lIdx) => {
                  const looksLikeCode =
                    /^(for |if |else|while |return |def |write |left|right|[a-z_]+\s*=)/.test(
                      line.trim()
                    );
                  if (looksLikeCode) {
                    return (
                      <pre
                        key={lIdx}
                        className="overflow-x-auto rounded-md bg-[#0b0d11] px-3 py-1.5 font-mono text-xs text-emerald-300 border border-[#252b36]"
                      >
                        {line}
                      </pre>
                    );
                  }
                  return <p key={lIdx}>{line}</p>;
                })}
              </div>
            </section>
          ))}
        </div>
      ) : (
        !hasVideos && (
          <div className="rounded-xl border border-[#252b36] bg-[#13161c] p-6 text-sm text-gray-400">
            <p>
              This optional section ({page.title}) is part of the original Day sidebar
              navigation.
            </p>
          </div>
        )
      )}
    </div>
  );
}
