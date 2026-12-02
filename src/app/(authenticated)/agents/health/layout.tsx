import type { Metadata } from "next";
import React from "react";

export const metadata: Metadata = {
  title: "Health & Wellness",
  description:
    "Use the private CampusAI wellness sanctuary with guided 4-4-4 breathing exercises and Web Audio calming tones.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function HealthWellnessLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}
