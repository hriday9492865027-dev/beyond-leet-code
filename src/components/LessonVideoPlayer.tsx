"use client";

import React, { useState } from "react";
import { CheckCircle2, Film } from "lucide-react";
import { VideoEmbed } from "@/content/types";
import { useProgress } from "./ProgressContext";
import { LoadingSpinner } from "./LoadingSpinner";

interface LessonVideoPlayerProps {
  videos: VideoEmbed[];
  lessonTitle: string;
}

export function LessonVideoPlayer({ videos, lessonTitle }: LessonVideoPlayerProps) {
  const { state, markVideoWatched } = useProgress();
  const [errorFiles, setErrorFiles] = useState<Record<string, boolean>>({});
  const [bufferingFiles, setBufferingFiles] = useState<Record<string, boolean>>({});

  if (!videos || videos.length === 0) return null;

  const setBuffering = (file: string, isBuffering: boolean) => {
    setBufferingFiles((prev) =>
      prev[file] === isBuffering ? prev : { ...prev, [file]: isBuffering }
    );
  };

  return (
    <section aria-label="Lesson videos" className="space-y-6">
      {videos.map((v, idx) => {
        const src = `/media/lesson-videos/${encodeURIComponent(v.file)}`;
        const isWatched = !!state.videosWatched[v.file];
        const hasError = !!errorFiles[v.file];
        const isBuffering = !!bufferingFiles[v.file];

        return (
          <div
            key={v.file}
            className="overflow-hidden rounded-xl border border-[#252b36] bg-[#13161c]"
          >
            <div className="flex items-center justify-between border-b border-[#252b36] px-4 py-3">
              <div className="flex items-center gap-2">
                <Film className="h-4 w-4 text-blue-400" aria-hidden="true" />
                <h3 className="text-sm font-medium text-white">
                  {lessonTitle} — Part {idx + 1} ({v.label})
                </h3>
              </div>
              {isWatched && (
                <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/15 px-2.5 py-0.5 text-xs font-medium text-emerald-300">
                  <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                  Watched
                </span>
              )}
            </div>

            {!hasError ? (
              <div className="relative bg-black">
                {isBuffering && (
                  <div className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center bg-black/55">
                    <LoadingSpinner label="Loading video..." size="md" />
                  </div>
                )}
                <video
                  controls
                  preload="metadata"
                  playsInline
                  className="aspect-video w-full"
                  onLoadStart={() => setBuffering(v.file, true)}
                  onWaiting={() => setBuffering(v.file, true)}
                  onLoadedData={() => setBuffering(v.file, false)}
                  onCanPlay={() => setBuffering(v.file, false)}
                  onPlaying={() => setBuffering(v.file, false)}
                  onEnded={() => markVideoWatched(v.file)}
                  onError={() => {
                    setBuffering(v.file, false);
                    setErrorFiles((prev) => ({ ...prev, [v.file]: true }));
                  }}
                >
                  <source src={src} type="video/mp4" />
                  Your browser does not support HTML5 video playback.
                </video>
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center p-8 text-center text-gray-400">
                <p className="text-sm font-medium text-gray-200">
                  Video unavailable: {v.file}
                </p>
                <p className="mt-1 text-xs text-gray-400">
                  Check that the lesson video file is present in{" "}
                  <code className="text-gray-300">/public/media/lesson-videos/</code>.
                </p>
              </div>
            )}
          </div>
        );
      })}
    </section>
  );
}
