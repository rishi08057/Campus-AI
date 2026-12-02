import type { Metadata } from "next";
import React from "react";

export const metadata: Metadata = {
  title: "Gate Check-in",
  description:
    "Verify attendee QR tickets at campus venue doors using camera scanning or manual payload verification.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function GateCheckInLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}
