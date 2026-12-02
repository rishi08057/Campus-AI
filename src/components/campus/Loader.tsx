"use client";

import React, { useEffect, useState } from "react";

/**
 * Non-blocking top-edge ink-line progress cue.
 * Never obscures first paint/LCP, never locks body scroll, and runs zero rAF setState loops.
 */
export function Loader() {
  const [phase, setPhase] = useState<"active" | "fading" | "done">("active");

  useEffect(() => {
    document.documentElement.setAttribute("data-campus-loaded", "true");
    window.dispatchEvent(new CustomEvent("campus-loaded"));

    const fadeTimer = window.setTimeout(() => setPhase("fading"), 140);
    const doneTimer = window.setTimeout(() => setPhase("done"), 340);

    return () => {
      window.clearTimeout(fadeTimer);
      window.clearTimeout(doneTimer);
    };
  }, []);

  if (phase === "done") return null;

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none fixed top-0 left-0 right-0 z-[9998] h-[2px] overflow-hidden transition-opacity duration-200 ${
        phase === "fading" ? "opacity-0" : "opacity-100"
      }`}
    >
      <div
        className="h-full w-full accent-gradient origin-left transition-transform duration-200 ease-out"
        style={{
          transform: phase === "active" ? "scaleX(0.75)" : "scaleX(1)",
        }}
      />
    </div>
  );
}
