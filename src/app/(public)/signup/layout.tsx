import type { Metadata } from "next";
import React from "react";
import { siteConfig } from "@/lib/siteConfig";

const SIGNUP_DESCRIPTION =
  "Create a CampusAI student account to register for verified campus events, generate QR passes, and explore four specialized AI agents.";

export const metadata: Metadata = {
  title: "Create your account",
  description: SIGNUP_DESCRIPTION,
  alternates: {
    canonical: "/signup",
  },
  openGraph: {
    type: "website",
    siteName: siteConfig.siteName,
    title: `Create your account | ${siteConfig.siteName}`,
    description: SIGNUP_DESCRIPTION,
    url: "/signup",
  },
  twitter: {
    card: "summary_large_image",
    title: `Create your account | ${siteConfig.siteName}`,
    description: SIGNUP_DESCRIPTION,
  },
};

export default function SignupLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}
