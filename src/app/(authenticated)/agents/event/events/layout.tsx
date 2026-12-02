import type { Metadata } from "next";
import React from "react";

export const metadata: Metadata = {
  title: "Event Directory",
  description:
    "Browse upcoming workshops, hackathons, seminars, and cultural events across campus and RSVP in one click.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function EventDirectoryLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}
