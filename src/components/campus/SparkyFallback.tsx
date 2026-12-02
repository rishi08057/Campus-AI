"use client";

import React from "react";
import { CampusAgentType, campusAgentColors } from "./AgentGlyphs";

interface SparkyFallbackProps {
  size?: "hero" | "docked";
  activeAgent?: CampusAgentType;
  className?: string;
}

/**
 * High-fidelity vector SVG fallback for Sparky when WebGL is unavailable,
 * hardwareConcurrency is low (lowPower mode), or reduced-motion is requested.
 * Zero SVG filter blurs for instant software/compositor rasterization.
 */
export function SparkyFallback({
  size = "hero",
  activeAgent = "event",
  className = "",
}: SparkyFallbackProps) {
  const agentColor = campusAgentColors[activeAgent]?.hex || "#047857";
  const isHero = size === "hero";
  const sizeClass = isHero
    ? "w-full max-w-[260px] min-[390px]:max-w-[340px] aspect-square"
    : "w-[96px] h-[96px] sm:w-[120px] sm:h-[120px]";

  return (
    <div
      className={`relative flex flex-col items-center justify-center select-none ${sizeClass} ${className}`}
      aria-label="Sparky AI Companion Robot"
      role="img"
    >
      <svg
        viewBox="0 0 200 200"
        className="w-full h-full"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Soft paper contact shadow */}
        <ellipse
          cx="100"
          cy="185"
          rx={isHero ? "65" : "35"}
          ry={isHero ? "12" : "6"}
          fill="rgba(0,0,0,0.12)"
          className="dark:fill-black/40"
        />

        {/* Torso */}
        <rect
          x="65"
          y="85"
          width="70"
          height="80"
          rx="35"
          fill="url(#chassisGrad)"
          stroke="rgba(0,0,0,0.12)"
          strokeWidth="2"
        />

        {/* Chest Accent Ring */}
        <ellipse
          cx="100"
          cy="115"
          rx="25"
          ry="6"
          fill="none"
          stroke={agentColor}
          strokeWidth="3.5"
          strokeDasharray="4 2"
        />

        {/* Left Arm & Prop */}
        <g>
          <ellipse cx="48" cy="115" rx="8" ry="8" fill="#E2E8F0" />
          <rect
            x="42"
            y="120"
            width="12"
            height="28"
            rx="6"
            fill="url(#chassisGrad)"
          />
          <circle cx="48" cy="152" r="7" fill="#CBD5E1" />
        </g>

        {/* Right Arm */}
        <g>
          <ellipse cx="152" cy="115" rx="8" ry="8" fill="#E2E8F0" />
          <rect
            x="146"
            y="120"
            width="12"
            height="28"
            rx="6"
            fill="url(#chassisGrad)"
          />
          <circle cx="152" cy="152" r="7" fill="#CBD5E1" />
        </g>

        {/* Head Shell */}
        <rect
          x="55"
          y="30"
          width="90"
          height="62"
          rx="31"
          fill="url(#chassisGrad)"
          stroke="rgba(0,0,0,0.12)"
          strokeWidth="2"
        />

        {/* Obsidian Visor */}
        <rect
          x="65"
          y="42"
          width="70"
          height="38"
          rx="19"
          fill="#0B0F19"
          stroke="rgba(255,255,255,0.15)"
          strokeWidth="1.5"
        />

        {/* Visor Glare Curve */}
        <path
          d="M72 49 Q 100 44, 128 49"
          stroke="rgba(255,255,255,0.4)"
          strokeWidth="1.5"
          strokeLinecap="round"
        />

        {/* LED Eyes (halo ellipse + crisp core, zero feGaussianBlur) */}
        <ellipse cx="86" cy="61" rx="8.5" ry="11" fill={agentColor} opacity="0.28" />
        <ellipse cx="86" cy="61" rx="5.5" ry="8" fill={agentColor} />
        <ellipse cx="114" cy="61" rx="8.5" ry="11" fill={agentColor} opacity="0.28" />
        <ellipse cx="114" cy="61" rx="5.5" ry="8" fill={agentColor} />

        {/* Ear Pods */}
        <rect
          x="46"
          y="48"
          width="10"
          height="16"
          rx="5"
          fill="#94A3B8"
          stroke={agentColor}
          strokeWidth="1.5"
        />
        <rect
          x="144"
          y="48"
          width="10"
          height="16"
          rx="5"
          fill="#94A3B8"
          stroke={agentColor}
          strokeWidth="1.5"
        />

        {/* Active Agent Prop Indicator in Chest */}
        {activeAgent === "event" && (
          <path
            d="M93 135 H107 V147 H93 Z"
            fill={agentColor}
            opacity="0.85"
            stroke="white"
            strokeWidth="1"
          />
        )}
        {activeAgent === "support" && (
          <path
            d="M92 135 Q 100 132, 108 135 V147 Q 100 144, 92 147 Z"
            fill={agentColor}
            opacity="0.85"
          />
        )}
        {activeAgent === "placement" && (
          <rect
            x="92"
            y="136"
            width="16"
            height="11"
            rx="2"
            fill={agentColor}
            opacity="0.85"
          />
        )}
        {activeAgent === "health" && (
          <path
            d="M100 146 C95 142, 92 138, 92 136 C92 133, 95 132, 97 134 L100 137 L103 134 C105 132, 108 133, 108 136 C108 138, 105 142, 100 146 Z"
            fill={agentColor}
            opacity="0.9"
          />
        )}

        <defs>
          <linearGradient id="chassisGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="60%" stopColor="#F1F5F9" />
            <stop offset="100%" stopColor="#E2E8F0" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}
