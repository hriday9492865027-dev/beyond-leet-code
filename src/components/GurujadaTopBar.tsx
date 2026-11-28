"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Home, LogOut, Search, X } from "lucide-react";
import { DayData } from "@/content/types";
import { BrandLogo } from "./BrandLogo";
import { ViewCounterBadge } from "./ViewCounterBadge";

interface GurujadaTopBarProps {
  days: DayData[];
  activeDay: DayData;
}

export function GurujadaTopBar({ days, activeDay }: GurujadaTopBarProps) {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const [rollNo, setRollNo] = useState<string | null>(null);

  useEffect(() => {
    fetch("/api/auth/me")
      .then((r) => (r.ok ? r.json() : null))
      .then((d: { authenticated?: boolean; rollNo?: string | null } | null) => {
        if (d?.authenticated && d.rollNo) setRollNo(d.rollNo);
      })
      .catch(() => {});
  }, []);

  const handleLogout = async () => {
    await fetch("/api/auth/logout", { method: "POST" }).catch(() => {});
    router.push("/login");
    router.refresh();
  };

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    const hits: Array<{ title: string; subtitle: string; href: string }> = [];
    for (const d of days) {
      for (const p of d.pages) {
        const hay = `${p.title} ${(p.sections ?? [])
          .map((s) => `${s.heading} ${s.lines.join(" ")}`)
          .join(" ")}`.toLowerCase();
        if (hay.includes(q)) {
          hits.push({
            title: p.title,
            subtitle: `Day ${d.dayNumber} · ${d.title}`,
            href:
              p.type === "overview"
                ? `/course/${d.slug}`
                : `/lesson/${d.slug}/${p.slug}`,
          });
        }
      }
      if (hits.length >= 12) break;
    }
    return hits.slice(0, 12);
  }, [days, query]);

  return (
    <header className="sticky top-0 z-20 border-b border-[#252b36] bg-[#13161c]/95 backdrop-blur px-4 py-2.5 sm:px-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2.5 text-xs">
          <Link
            href="/"
            className="inline-flex items-center gap-1 rounded-md border border-[#252b36] bg-[#1a1f29] px-2.5 py-1 text-gray-300 hover:text-white transition-colors"
          >
            <Home className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Home</span>
          </Link>
          <BrandLogo size="sm" showWordmark={false} />
          <span className="font-semibold text-white">Gurujada</span>
          <span className="text-gray-600 hidden sm:inline">|</span>
          <span className="text-gray-300 hidden sm:inline">
            Beyond LeetCode - Vignan · Nov 2026
          </span>
          <span className="text-gray-600 hidden md:inline">›</span>
          <Link
            href={`/course/${activeDay.slug}`}
            className="font-medium text-blue-400 hover:text-blue-300 hidden md:inline"
          >
            Day {activeDay.dayNumber} - {activeDay.title}
          </Link>
        </div>

        {/* View counter + Search trigger + Logged-in Roll No */}
        <div className="flex items-center gap-2">
          <div className="hidden sm:block">
            <ViewCounterBadge />
          </div>
          <button
            type="button"
            onClick={() => setOpen(true)}
            className="inline-flex items-center gap-2 rounded-lg border border-[#252b36] bg-[#0b0d11] px-3 py-1.5 text-xs text-gray-400 hover:border-gray-600 hover:text-gray-200 transition-colors"
          >
            <Search className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Search lessons &amp; topics...</span>
          </button>

          {rollNo ? (
            <div className="inline-flex items-center gap-1.5 rounded-lg border border-[#252b36] bg-[#0b0d11] px-2.5 py-1.5 text-xs">
              <span className="font-mono font-medium text-blue-300">{rollNo}</span>
              <button
                type="button"
                onClick={handleLogout}
                title="Sign out"
                aria-label="Sign out"
                className="text-gray-400 hover:text-white transition-colors"
              >
                <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          ) : (
            <Link
              href="/login"
              className="rounded-lg border border-[#252b36] bg-[#0b0d11] px-3 py-1.5 text-xs font-medium text-gray-300 hover:border-blue-500/50 hover:text-white transition-colors"
            >
              Login
            </Link>
          )}
        </div>
      </div>

      {/* Search modal */}
      {open && (
        <div
          className="fixed inset-0 z-50 flex items-start justify-center bg-black/70 p-4 pt-20"
          role="dialog"
          aria-modal="true"
          aria-label="Search course"
        >
          <div className="w-full max-w-lg rounded-xl border border-[#252b36] bg-[#13161c] shadow-2xl">
            <div className="flex items-center gap-2 border-b border-[#252b36] px-4 py-3">
              <Search className="h-4 w-4 text-gray-400" aria-hidden="true" />
              <input
                type="text"
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search lessons, two pointers, sliding window, prefix sums..."
                className="flex-1 bg-transparent text-sm text-white placeholder-gray-500 focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close search"
                className="rounded p-1 text-gray-400 hover:text-white"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
            <div className="max-h-80 overflow-y-auto p-2">
              {!query.trim() ? (
                <p className="p-4 text-center text-xs text-gray-500">
                  Type a keyword to search across Days 1–4.
                </p>
              ) : results.length === 0 ? (
                <p className="p-4 text-center text-xs text-gray-500">
                  No matching lessons found for &ldquo;{query}&rdquo;.
                </p>
              ) : (
                <ul className="space-y-1">
                  {results.map((r) => (
                    <li key={r.href}>
                      <Link
                        href={r.href}
                        onClick={() => setOpen(false)}
                        className="block rounded-lg px-3 py-2 hover:bg-[#1a1f29] transition-colors"
                      >
                        <div className="text-sm font-medium text-white">
                          {r.title}
                        </div>
                        <div className="text-xs text-gray-400">{r.subtitle}</div>
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
