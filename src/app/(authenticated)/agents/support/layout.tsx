import type { Metadata } from "next";
import React from "react";

export const metadata: Metadata = {
  title: "Academic Support",
  description:
    "Consult the CampusAI Academic Support desk for handbook guidance, rubric clarification, and structured study triage.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function AcademicSupportLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}
