"use client";

import React, { useState } from "react";
import dynamic from "next/dynamic";
import { useScrollThreshold } from "@/lib/perf";
import { CampusAgentType } from "./AgentGlyphs";
import { CursorGlow } from "./CursorGlow";

const PerfDebugOverlay = dynamic(
  () => import("./PerfDebugOverlay").then((m) => m.PerfDebugOverlay),
  { ssr: false }
);

const RobotCompanion = dynamic(
  () => import("./RobotCompanion").then((m) => m.RobotCompanion),
  { ssr: false }
);

const CampusStickyCTA = dynamic(
  () => import("./CampusStickyCTA").then((m) => m.CampusStickyCTA),
  { ssr: false }
);

/**
 * Lightweight client island for scroll-activated floating extras (docked Sparky,
 * sticky mini-CTA, pointer glow, and dev-only FPS overlay).
 */
export function LandingClientShell() {
  const showDockedCompanion = useScrollThreshold(550);
  const [dockedAgent, setDockedAgent] = useState<CampusAgentType>("event");

  return (
    <>
      <CursorGlow />

      {showDockedCompanion && (
        <RobotCompanion
          size="docked"
          activeAgent={dockedAgent}
          onAgentClick={(agent) => setDockedAgent(agent)}
        />
      )}

      <CampusStickyCTA />
      <PerfDebugOverlay />
    </>
  );
}
