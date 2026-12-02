"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import { SparkyFallback } from "@/components/campus/SparkyFallback";

export default function RouteError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("Unhandled route error:", error);
  }, [error]);

  return (
    <div
      className="min-h-dvh flex items-center justify-center px-4 sm:px-6 lg:px-8 py-12 overflow-x-clip"
      style={{ backgroundColor: "var(--bg-canvas)", color: "var(--text-primary)" }}
    >
      <main
        id="main"
        className="w-full max-w-2xl paper-card paper-card-lifted rounded-3xl p-6 sm:p-10 space-y-6"
      >
        <div className="flex flex-col sm:flex-row sm:items-center gap-6">
          <div className="rounded-2xl border border-[var(--border-default)] surface-elevated p-4 self-start shrink-0">
            <SparkyFallback size="docked" activeAgent="health" />
          </div>

          <div className="space-y-2 min-w-0">
            <div className="font-mono text-xs uppercase tracking-widest text-red-600 dark:text-red-400 font-semibold">
              VIEW RENDER INTERRUPTED
            </div>
            <h1 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[var(--text-primary)]">
              Something went off-script.
            </h1>
            <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
              This view ran into an unexpected error while rendering. You can safely retry loading it or return to the home page.
            </p>
            {error.digest && (
              <p className="font-mono text-[11px] text-[var(--text-muted)]">
                Reference ID: {error.digest}
              </p>
            )}
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3 pt-2 border-t border-[var(--border-default)]">
          <button
            type="button"
            onClick={reset}
            className="btn-primary inline-flex min-h-[44px] items-center justify-center px-6 py-2.5 text-sm font-semibold cursor-pointer"
          >
            Try again
          </button>
          <Link
            href="/"
            className="btn-secondary inline-flex min-h-[44px] items-center justify-center px-5 py-2.5 text-sm font-medium"
          >
            Back to home
          </Link>
        </div>
      </main>
    </div>
  );
}
