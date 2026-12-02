import type { Metadata } from "next";
import React from "react";
import dynamic from "next/dynamic";
import { siteConfig } from "@/lib/siteConfig";

const LANDING_DESCRIPTION =
  "CampusAI unites campus events, offline QR passes, academic Q&A, career prep, and private student wellness in one Living Paper workspace.";

export const metadata: Metadata = {
  title: `${siteConfig.siteName} - ${siteConfig.siteTagline}`,
  description: LANDING_DESCRIPTION,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    siteName: siteConfig.siteName,
    title: `${siteConfig.siteName} - ${siteConfig.siteTagline}`,
    description: LANDING_DESCRIPTION,
    url: "/",
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteConfig.siteName} - ${siteConfig.siteTagline}`,
    description: LANDING_DESCRIPTION,
  },
};
import { CampusHero } from "@/components/campus/CampusHero";
import { CampusLiveTicker } from "@/components/campus/CampusLiveTicker";
import { LandingClientShell } from "@/components/campus/LandingClientShell";

const CampusArcCarousel = dynamic(
  () => import("@/components/campus/CampusArcCarousel").then((m) => m.CampusArcCarousel),
  { ssr: true }
);

const CampusAgentsGrid = dynamic(
  () => import("@/components/campus/CampusAgentsGrid").then((m) => m.CampusAgentsGrid),
  { ssr: true }
);

const CampusEventFeatures = dynamic(
  () => import("@/components/campus/CampusEventFeatures").then((m) => m.CampusEventFeatures),
  { ssr: true }
);

const CampusLiveTryIt = dynamic(
  () => import("@/components/campus/CampusLiveTryIt").then((m) => m.CampusLiveTryIt),
  { ssr: true }
);

const CampusComparison = dynamic(
  () => import("@/components/campus/CampusComparison").then((m) => m.CampusComparison),
  { ssr: true }
);

const CampusMetrics = dynamic(
  () => import("@/components/campus/CampusMetrics").then((m) => m.CampusMetrics),
  { ssr: true }
);

const CampusFAQ = dynamic(
  () => import("@/components/campus/CampusFAQ").then((m) => m.CampusFAQ),
  { ssr: true }
);

const CampusCTA = dynamic(
  () => import("@/components/campus/CampusCTA").then((m) => m.CampusCTA),
  { ssr: true }
);

export default function CampusAILandingPage() {
  return (
    <div
      className="relative w-full overflow-x-clip"
      style={{ backgroundColor: "var(--bg-canvas)", color: "var(--text-primary)" }}
    >
      <LandingClientShell />

      {/* Above-the-fold Hero & Live Activity Strip */}
      <CampusHero />
      <CampusLiveTicker />

      {/* Circular Arc Card Carousel (12 Agents & Campus Moments) */}
      <CampusArcCarousel />

      {/* Below-the-fold Sections (Code-split via next/dynamic with SSR preserved) */}
      <CampusAgentsGrid />
      <CampusEventFeatures />
      <CampusLiveTryIt />
      <CampusComparison />
      <CampusMetrics />
      <CampusFAQ />
      <CampusCTA />
    </div>
  );
}
