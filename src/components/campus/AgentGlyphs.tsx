"use client";

import React from "react";

export type CampusAgentType = "event" | "support" | "placement" | "health";
export type LegacyAgentType = "orchestrator" | "researcher" | "coder" | "critic" | "writer" | "verifier";
export type AgentType = CampusAgentType | LegacyAgentType;

export interface AgentGlyphProps {
  type: AgentType;
  className?: string;
  size?: number;
  color?: string;
}

export const campusAgentColors: Record<CampusAgentType, {
  hex: string;
  name: string;
  role: string;
  route: string;
  bgRgba: string;
  borderRgba: string;
  glowRgba: string;
  badge: string;
}> = {
  event: {
    hex: "#047857",
    name: "Event Agent",
    role: "RAG Event Discovery, RSVP & Digital Tickets",
    route: "/agents/event",
    bgRgba: "rgba(4, 120, 87, 0.09)",
    borderRgba: "rgba(4, 120, 87, 0.28)",
    glowRgba: "rgba(4, 120, 87, 0.2)",
    badge: "EMERALD",
  },
  support: {
    hex: "#B45309",
    name: "Academic & Support Agent",
    role: "Faculty Office Hours, Handbook QA & Campus Navigation",
    route: "/agents/support",
    bgRgba: "rgba(180, 83, 9, 0.09)",
    borderRgba: "rgba(180, 83, 9, 0.28)",
    glowRgba: "rgba(180, 83, 9, 0.2)",
    badge: "AMBER",
  },
  placement: {
    hex: "#4F46E5",
    name: "Career & Placement Agent",
    role: "Campus Drives, ATS Resumes & Mock Technical Interviews",
    route: "/agents/placement",
    bgRgba: "rgba(79, 70, 229, 0.09)",
    borderRgba: "rgba(79, 70, 229, 0.28)",
    glowRgba: "rgba(79, 70, 229, 0.2)",
    badge: "INDIGO",
  },
  health: {
    hex: "#BE185D",
    name: "Health & Wellness Agent",
    role: "Box Breathing Pacer, Sleep Hygiene & Confidential Care",
    route: "/agents/health",
    bgRgba: "rgba(190, 24, 93, 0.09)",
    borderRgba: "rgba(190, 24, 93, 0.28)",
    glowRgba: "rgba(190, 24, 93, 0.2)",
    badge: "ROSE",
  },
};

export function AgentGlyph({ type, className = "", size = 20, color }: AgentGlyphProps) {
  const defaultColor =
    color ||
    (type in campusAgentColors
      ? campusAgentColors[type as CampusAgentType].hex
      : "#6D28D9");

  switch (type) {
    case "event":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          stroke={defaultColor}
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={className}
          aria-hidden="true"
        >
          <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
          <line x1="16" y1="2" x2="16" y2="6" />
          <line x1="8" y1="2" x2="8" y2="6" />
          <line x1="3" y1="10" x2="21" y2="10" />
          <path d="m9 16 2 2 4-4" />
        </svg>
      );

    case "support":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          stroke={defaultColor}
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={className}
          aria-hidden="true"
        >
          <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1-2.5-2.5Z" />
          <path d="M6 6h10" />
          <path d="M6 10h10" />
          <path d="M6 14h6" />
        </svg>
      );

    case "placement":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          stroke={defaultColor}
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={className}
          aria-hidden="true"
        >
          <rect x="2" y="7" width="20" height="14" rx="2" ry="2" />
          <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
          <circle cx="12" cy="14" r="2" />
        </svg>
      );

    case "health":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          stroke={defaultColor}
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={className}
          aria-hidden="true"
        >
          <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
        </svg>
      );

    case "orchestrator":
    default:
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          stroke={defaultColor}
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={className}
          aria-hidden="true"
        >
          <polygon points="12 2 2 7 12 12 22 7 12 2" />
          <polyline points="2 17 12 22 22 17" />
          <polyline points="2 12 12 17 22 12" />
        </svg>
      );
  }
}
