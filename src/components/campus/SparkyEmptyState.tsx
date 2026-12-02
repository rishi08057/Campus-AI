"use client";

import React from "react";
import Link from "next/link";
import { SparkyFallback } from "./SparkyFallback";
import { CampusAgentType } from "./AgentGlyphs";

interface SparkyEmptyStateProps {
  title: string;
  description: string;
  actionHref?: string;
  actionLabel?: string;
  agent?: CampusAgentType;
  className?: string;
  asHeading?: "h2" | "h3";
}

/**
 * Editorial tactile empty state vignette featuring Sparky's illustrated personality.
 */
export function SparkyEmptyState({
  title,
  description,
  actionHref,
  actionLabel,
  agent = "event",
  className = "",
  asHeading = "h2",
}: SparkyEmptyStateProps) {
  const HeadingTag = asHeading;

  return (
    <div
      className={`surface rounded-3xl p-8 sm:p-12 border border-[var(--border-default)] text-center flex flex-col items-center justify-center paper-crease relative overflow-hidden ${className}`}
    >
      <div className="washi-tape top-[-7px] left-1/2 -translate-x-1/2 w-24" />

      {/* Sparky Illustrated Vignette */}
      <div className="mb-4">
        <SparkyFallback size="docked" activeAgent={agent} />
      </div>

      <HeadingTag className="font-display font-extrabold text-lg sm:text-xl text-[var(--text-primary)]">
        {title}
      </HeadingTag>

      <p className="mt-2 text-xs sm:text-sm text-[var(--text-secondary)] max-w-sm mx-auto leading-relaxed">
        {description}
      </p>

      {actionHref && actionLabel && (
        <div className="mt-6">
          <Link
            href={actionHref}
            className="btn-primary min-h-[44px] px-5 py-2 text-xs font-semibold inline-flex items-center gap-1.5 shadow-md shadow-purple-500/20"
          >
            <span>{actionLabel}</span>
            <span>→</span>
          </Link>
        </div>
      )}
    </div>
  );
}
