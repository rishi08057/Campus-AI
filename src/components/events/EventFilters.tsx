"use client";

import React from "react";
import { motion } from "framer-motion";

export type EventFiltersProps = {
  categories: string[];
  activeFilter: string;
  onFilterChange: (filter: string) => void;
  isLoading?: boolean;
  resultsCount?: number;
};

export function EventFilters({
  categories,
  activeFilter,
  onFilterChange,
  isLoading = false,
  resultsCount = 0,
}: EventFiltersProps) {
  if (categories.length === 0) return null;

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="font-mono text-xs uppercase tracking-widest text-[var(--text-muted)]">
          Filter by category
        </span>

        {resultsCount > 0 && (
          <span className="rounded-full border border-[var(--agent-event)]/30 bg-[var(--agent-event)]/10 px-3 py-0.5 font-mono text-[11px] font-semibold text-[var(--agent-event)]">
            {resultsCount} result{resultsCount !== 1 ? "s" : ""}
          </span>
        )}
      </div>

      <div className="flex flex-nowrap overflow-x-auto pb-1.5 -mx-1 px-1 sm:flex-wrap sm:overflow-visible sm:pb-0 sm:mx-0 sm:px-0 gap-2">
        {categories.map((category) => {
          const isActive = activeFilter === category;
          const label = category === "all" ? "All categories" : category;

          return (
            <button
              key={category}
              type="button"
              aria-pressed={isActive}
              onClick={() => onFilterChange(category)}
              disabled={isLoading}
              className={`shrink-0 min-h-[44px] relative inline-flex items-center gap-2 rounded-full px-4 py-2 font-mono text-xs font-semibold transition-colors cursor-pointer select-none ${
                isActive
                  ? "text-[var(--agent-event)] font-bold"
                  : "text-[var(--text-secondary)] hover:text-[var(--text-primary)] disabled:opacity-50"
              }`}
            >
              {/* Smooth Gliding Active Pill via Framer Motion layoutId */}
              {isActive && (
                <motion.div
                  layoutId="activeFilterPill"
                  transition={{ type: "spring", stiffness: 450, damping: 32 }}
                  className="absolute inset-0 rounded-full border border-[var(--agent-event)] bg-[var(--agent-event-soft)] shadow-sm -z-10"
                />
              )}

              {isActive && (
                <span className="flex h-1.5 w-1.5 rounded-full bg-[var(--agent-event)] animate-pulse" />
              )}
              <span>{label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
