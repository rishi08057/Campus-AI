import type { Metadata } from "next";
import React from "react";

export const metadata: Metadata = {
  title: "Event Agent",
  description:
    "Explore verified campus events, semantic recommendations, offline QR entry tickets, and AI event assistance.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function EventAgentLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}
