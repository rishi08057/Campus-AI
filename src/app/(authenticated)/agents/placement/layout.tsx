import type { Metadata } from "next";
import React from "react";

export const metadata: Metadata = {
  title: "Career & Placement",
  description:
    "Prepare for campus placements with structured readiness checklists, interview prep modes, and hiring guidance.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function CareerPlacementLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}
