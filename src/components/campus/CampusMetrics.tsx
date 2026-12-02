"use client";

import React from "react";

export function CampusMetrics() {
  const highlights = [
    {
      headline: "4 Specialists",
      label: "Dedicated Agent Hubs",
      detail: "Event, Support, Placement & Health UIs",
    },
    {
      headline: "QR Passes",
      label: "Wallet & Door Scanner",
      detail: "Client-side SVG QR & camera check-in",
    },
    {
      headline: "Web Audio",
      label: "Wellness Sanctuary",
      detail: "Local sine-wave tones & 4-4-4 breathing",
    },
    {
      headline: "Light & Dark",
      label: "Living Paper Themes",
      detail: "Opt-in Night Ink & local chat storage",
    },
  ];

  return (
    <section className="relative py-24 border-t border-[var(--border-default)] overflow-x-clip" style={{ backgroundColor: "var(--bg-canvas)" }}>
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 relative z-10">
        {/* Capabilities 4-Column Grid (Factual architecture highlights) */}
        <div className="grid grid-cols-1 min-[360px]:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {highlights.map((m) => (
            <div
              key={m.label}
              className="surface p-5 sm:p-8 rounded-3xl border border-[var(--border-default)] shadow-lg hover:shadow-xl transition-shadow relative paper-crease min-w-0"
            >
              <div className="font-display font-extrabold text-2xl sm:text-3xl lg:text-4xl text-[var(--text-primary)]">
                {m.headline}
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
        <div className="mt-20 text-center select-none overflow-hidden max-w-full">
          <div
            className="font-display font-black text-[13vw] sm:text-[14vw] leading-none tracking-tighter text-transparent uppercase opacity-15 dark:opacity-20 whitespace-nowrap"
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
