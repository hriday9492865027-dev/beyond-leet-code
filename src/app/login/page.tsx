"use client";

import React, { Suspense, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, KeyRound, Lock, UserCheck } from "lucide-react";
import { BrandLogo } from "@/components/BrandLogo";
import { LoadingSpinner } from "@/components/LoadingSpinner";

function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const nextPath = searchParams.get("next") || "/course";

  const [rollNo, setRollNo] = useState("");
  const [passkey, setPasskey] = useState("");
  const [requiresPasskey, setRequiresPasskey] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          rollNo: rollNo.trim(),
          passkey: requiresPasskey ? passkey.trim() : undefined,
        }),
      });
      const data = (await res.json()) as {
        ok?: boolean;
        requiresPasskey?: boolean;
        error?: string;
      };

      if (data.ok) {
        router.push(nextPath.startsWith("/") ? nextPath : "/course");
        router.refresh();
        return;
      }

      if (data.requiresPasskey && !requiresPasskey) {
        setRequiresPasskey(true);
        setError(null);
      } else {
        setError(data.error || "Login failed. Please try again.");
      }
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-[#0b0d11] px-4 py-12 text-gray-100">
      <div className="w-full max-w-md rounded-2xl border border-[#252b36] bg-[#13161c] p-7 shadow-2xl">
        <div className="flex items-center justify-between">
          <BrandLogo size="md" showWordmark showSubtitle />
          <Link
            href="/"
            className="inline-flex items-center gap-1 text-xs text-gray-400 hover:text-white transition-colors"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            Home
          </Link>
        </div>

        <div className="mt-6 border-t border-[#252b36] pt-6">
          <h1 className="text-xl font-bold text-white">Student Access</h1>
          <p className="mt-1.5 text-xs text-gray-400">
            Enter your Roll Number to access the Beyond LeetCode four-day workshop.
          </p>

          <form onSubmit={handleSubmit} className="mt-5 space-y-4">
            <div>
              <label
                htmlFor="rollNo"
                className="block text-xs font-medium text-gray-300 mb-1.5"
              >
                Roll Number
              </label>
              <div className="relative">
                <UserCheck
                  className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-500"
                  aria-hidden="true"
                />
                <input
                  id="rollNo"
                  type="text"
                  required
                  autoFocus
                  disabled={loading}
                  value={rollNo}
                  onChange={(e) => {
                    setRollNo(e.target.value);
                    if (requiresPasskey) {
                      setRequiresPasskey(false);
                      setPasskey("");
                      setError(null);
                    }
                  }}
                  placeholder="Enter your roll number"
                  className="w-full rounded-lg border border-[#252b36] bg-[#0b0d11] py-2.5 pl-9 pr-3.5 text-sm uppercase text-white placeholder-gray-500 focus:border-blue-500 focus:outline-none"
                />
              </div>
            </div>

            {requiresPasskey && (
              <div>
                <label
                  htmlFor="passkey"
                  className="block text-xs font-medium text-gray-300 mb-1.5"
                >
                  Passkey Required
                </label>
                <div className="relative">
                  <KeyRound
                    className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-amber-400"
                    aria-hidden="true"
                  />
                  <input
                    id="passkey"
                    type="password"
                    required
                    autoFocus
                    disabled={loading}
                    value={passkey}
                    onChange={(e) => setPasskey(e.target.value)}
                    placeholder="Enter course passkey"
                    className="w-full rounded-lg border border-amber-500/40 bg-[#0b0d11] py-2.5 pl-9 pr-3.5 text-sm text-white placeholder-gray-500 focus:border-blue-500 focus:outline-none"
                  />
                </div>
                <p className="mt-1.5 text-[11px] text-amber-300/90">
                  This roll number requires the shared course passkey.
                </p>
              </div>
            )}

            {error && (
              <div
                role="alert"
                className="rounded-lg border border-red-500/40 bg-red-500/10 px-3.5 py-2.5 text-xs text-red-200"
              >
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={loading || !rollNo.trim()}
              className="flex w-full items-center justify-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-blue-500 disabled:cursor-not-allowed disabled:opacity-50 transition-colors"
            >
              {loading ? (
                <>
                  <span
                    className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white"
                    aria-hidden="true"
                  />
                  <span>Verifying...</span>
                </>
              ) : (
                <>
                  <Lock className="h-4 w-4" aria-hidden="true" />
                  <span>{requiresPasskey ? "Verify Passkey & Enter" : "Login"}</span>
                </>
              )}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default function LoginPage() {
  return (
    <Suspense fallback={<LoadingSpinner label="Loading login..." size="lg" fullScreen />}>
      <LoginForm />
    </Suspense>
  );
}
