import type { Metadata } from "next";
import React from "react";

export const metadata: Metadata = {
  title: "My Tickets",
  description:
    "Access your encrypted QR entry passes for registered campus events, available for fast venue verification.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function MyTicketsLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}
