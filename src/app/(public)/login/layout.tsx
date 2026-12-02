import type { Metadata } from "next";
import React from "react";
import { siteConfig } from "@/lib/siteConfig";

const LOGIN_DESCRIPTION =
  "Sign in to CampusAI to access your personalized event schedule, offline QR entry passes, guided study chats, and career tools.";

export const metadata: Metadata = {
  title: "Sign in",
  description: LOGIN_DESCRIPTION,
  alternates: {
    canonical: "/login",
  },
  openGraph: {
    type: "website",
    siteName: siteConfig.siteName,
    title: `Sign in | ${siteConfig.siteName}`,
    description: LOGIN_DESCRIPTION,
    url: "/login",
  },
  twitter: {
    card: "summary_large_image",
    title: `Sign in | ${siteConfig.siteName}`,
    description: LOGIN_DESCRIPTION,
  },
};

export default function LoginLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}
