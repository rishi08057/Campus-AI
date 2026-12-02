import type { Metadata } from "next";
import React from "react";

export const metadata: Metadata = {
  title: "Recommendations",
  description:
    "Review personalized campus event recommendations matched to your stated interests and past registrations.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function RecommendationsLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}
