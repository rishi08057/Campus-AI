"use client";

import React from "react";
import { Odometer } from "./fx/Odometer";
import { PLACEHOLDER_STATS } from "@/lib/placeholderStats";

export function CampusMetrics() {
  const metrics = [
    {
      value: PLACEHOLDER_STATS.averageLatencyMs,
      suffix: "ms",
      prefix: "< ",
      label: "Average Query Latency",
      detail: "Gemini vector semantic RAG",
    },
    {
      value: PLACEHOLDER_STATS.gateScanSpeedMs,
      suffix: "ms",
      prefix: "< ",
      label: "Gate Check-in Speed",
      detail: "Hardware camera QR decode",
    },
    {
      value: PLACEHOLDER_STATS.passesIssuedCount,
      suffix: "+",
      prefix: "",
      label: "Offline Passes Issued",
      detail: "100% SHA-256 verifiable",
    },
    {
      value: PLACEHOLDER_STATS.autonomousSpecialistsCount,
      suffix: "",
      prefix: "",
      label: "Autonomous Specialists",
      detail: "Event, Support, Career, Health",
    },
  ];

  return (
    <section className="relative py-24 border-t border-[var(--border-default)] overflow-hidden" style={{ backgroundColor: "var(--bg-canvas)" }}>
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 relative z-10">
        {/* Metrics 4-Column Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {metrics.map((m) => (
            <div
              key={m.label}
              className="surface p-6 sm:p-8 rounded-3xl border border-[var(--border-default)] shadow-lg hover:shadow-xl transition-shadow relative paper-crease"
            >
              <div className="font-display font-extrabold text-3xl sm:text-4xl lg:text-5xl text-[var(--text-primary)]">
                <Odometer value={m.value} prefix={m.prefix} suffix={m.suffix} />
              </div>
              <div className="font-display font-bold text-xs sm:text-sm text-[var(--text-primary)] mt-2">
                {m.label}
              </div>
              <div className="text-[11px] font-mono text-[var(--text-muted)] mt-1">
                {m.detail}
              </div>
            </div>
          ))}
        </div>

        {/* Oversized Typographic Poster Moment ("AUTONOMY") */}
        <div className="mt-20 text-center select-none overflow-hidden">
          <div
            className="font-display font-black text-[15vw] leading-none tracking-tighter text-transparent uppercase opacity-15 dark:opacity-20"
            style={{
              WebkitTextStroke: "2px var(--text-primary)",
            }}
          >
            AUTONOMY
          </div>
        </div>
      </div>
    </section>
  );
}
