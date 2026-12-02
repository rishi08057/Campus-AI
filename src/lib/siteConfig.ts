function normalizeTel(raw: string | undefined): string {
  if (!raw) return "";
  const cleaned = raw.trim().replace(/[^+\d-]/g, "");
  return /\d{3,}/.test(cleaned) ? cleaned : "";
}

function normalizeUrl(raw: string | undefined): string {
  if (!raw) return "";
  const trimmed = raw.trim();
  if (trimmed.startsWith("https://") || trimmed.startsWith("http://")) {
    return trimmed;
  }
  return "";
}

export const siteConfig = {
  siteName: process.env.NEXT_PUBLIC_SITE_NAME?.trim() || "CampusAI",
  siteTagline:
    process.env.NEXT_PUBLIC_SITE_TAGLINE?.trim() ||
    "Your autonomous campus companion",
  siteUrl: normalizeUrl(process.env.NEXT_PUBLIC_SITE_URL) || "http://localhost:3000",
  supportEmail: process.env.NEXT_PUBLIC_SUPPORT_EMAIL?.trim() || "",
  supportPhoneDisplay: process.env.NEXT_PUBLIC_SUPPORT_PHONE_DISPLAY?.trim() || "",
  supportPhoneTel: normalizeTel(process.env.NEXT_PUBLIC_SUPPORT_PHONE_TEL),
  careHotlineDisplay: process.env.NEXT_PUBLIC_CARE_HOTLINE_DISPLAY?.trim() || "",
  careHotlineTel: normalizeTel(process.env.NEXT_PUBLIC_CARE_HOTLINE_TEL),
  social: {
    github: normalizeUrl(process.env.NEXT_PUBLIC_GITHUB_URL),
    twitter: normalizeUrl(process.env.NEXT_PUBLIC_TWITTER_URL),
    instagram: normalizeUrl(process.env.NEXT_PUBLIC_INSTAGRAM_URL),
  },
} as const;
