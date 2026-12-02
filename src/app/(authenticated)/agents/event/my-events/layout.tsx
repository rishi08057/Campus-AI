import type { Metadata } from "next";
import React from "react";

export const metadata: Metadata = {
  title: "My Events",
  description:
    "Manage your saved events and registered campus RSVPs in one organized workspace schedule.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function MyEventsLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}
