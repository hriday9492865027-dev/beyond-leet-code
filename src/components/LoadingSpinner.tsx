import React from "react";

interface LoadingSpinnerProps {
  label?: string;
  size?: "sm" | "md" | "lg";
  fullScreen?: boolean;
}

const SIZE_CLASSES = {
  sm: "h-5 w-5 border-2",
  md: "h-8 w-8 border-[3px]",
  lg: "h-12 w-12 border-4",
};

export function LoadingSpinner({
  label = "Loading...",
  size = "md",
  fullScreen = false,
}: LoadingSpinnerProps) {
  const spinner = (
    <div
      role="status"
      aria-live="polite"
      className="flex flex-col items-center justify-center gap-3"
    >
      <div
        className={`${SIZE_CLASSES[size]} animate-spin rounded-full border-blue-500/25 border-t-blue-500`}
        aria-hidden="true"
      />
      <span className="text-xs font-medium text-gray-400">{label}</span>
    </div>
  );

  if (fullScreen) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#0b0d11] text-gray-100">
        {spinner}
      </div>
    );
  }

  return spinner;
}
