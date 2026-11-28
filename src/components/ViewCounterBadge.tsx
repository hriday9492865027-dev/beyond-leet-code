"use client";

import React, { useEffect, useState } from "react";
import { Eye } from "lucide-react";

const DEVICE_ID_KEY = "beyond_leetcode_device_id_v1";
const DEVICE_COUNTED_KEY = "beyond_leetcode_device_counted_v1";

export function ViewCounterBadge() {
  const [count, setCount] = useState<number | null>(null);

  useEffect(() => {
    let cancelled = false;

    async function syncViews() {
      try {
        let deviceId = window.localStorage.getItem(DEVICE_ID_KEY);
        if (!deviceId) {
          deviceId =
            typeof crypto !== "undefined" && crypto.randomUUID
              ? crypto.randomUUID()
              : `dev-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
          window.localStorage.setItem(DEVICE_ID_KEY, deviceId);
        }

        const alreadyCounted =
          window.localStorage.getItem(DEVICE_COUNTED_KEY) === "1";

        if (!alreadyCounted) {
          const res = await fetch("/api/views", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ deviceId }),
          });
          if (res.ok) {
            const data = (await res.json()) as { count?: number };
            if (typeof data.count === "number" && data.count > 0) {
              window.localStorage.setItem(DEVICE_COUNTED_KEY, "1");
            }
            if (!cancelled && typeof data.count === "number") {
              setCount(data.count);
            }
          }
        } else {
          const res = await fetch("/api/views");
          if (res.ok) {
            const data = (await res.json()) as { count?: number };
            if (!cancelled && typeof data.count === "number") {
              setCount(data.count);
            }
          }
        }
      } catch {
        // Ignore network errors silently
      }
    }

    syncViews();
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <span
      title="Unique device views"
      className="inline-flex items-center gap-1.5 rounded-full border border-[#252b36] bg-[#13161c] px-3 py-1 text-xs text-gray-300"
    >
      <Eye className="h-3.5 w-3.5 text-blue-400" aria-hidden="true" />
      <span>
        {count === null ? "— views" : `${count.toLocaleString()} unique ${count === 1 ? "view" : "views"}`}
      </span>
    </span>
  );
}
