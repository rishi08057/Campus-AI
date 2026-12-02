import type { Metadata } from "next";
import React from "react";

export const metadata: Metadata = {
  title: "Profile",
  description:
    "Manage your student profile, academic details, saved interests, and active CampusAI workspace session preferences.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function ProfileLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}
