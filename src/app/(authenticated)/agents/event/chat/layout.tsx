import type { Metadata } from "next";
import React from "react";

export const metadata: Metadata = {
  title: "Chat",
  description:
    "Ask the CampusAI Event Agent natural-language questions to discover events, schedules, and personalized recommendations.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function EventChatLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}
