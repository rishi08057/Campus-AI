import type { Metadata } from "next";
import React from "react";

export async function generateMetadata(): Promise<Metadata> {
  return {
    title: "Ticket",
    description:
      "View your digital QR entry pass and event registration verification details in CampusAI.",
    robots: {
      index: false,
      follow: false,
    },
  };
}

export default function TicketDetailLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}
