import type { Metadata, Viewport } from "next";
import { Space_Grotesk, Inter, JetBrains_Mono, Caveat } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme/ThemeProvider";
import { SmoothScroll } from "@/components/campus/fx/SmoothScroll";
import { CustomCursor } from "@/components/campus/fx/CustomCursor";
import { Loader } from "@/components/campus/Loader";
import { ToastProvider, OfflineBanner } from "@/components/ui/Toast";
import { siteConfig } from "@/lib/siteConfig";

/* ─── Font Loading via next/font/google ─── */

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  weight: ["600", "700"],
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  weight: ["400", "500", "600"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  weight: ["400", "500"],
  display: "swap",
});

const caveat = Caveat({
  subsets: ["latin"],
  variable: "--font-caveat",
  weight: ["500", "700"],
  display: "swap",
});

/* ─── Metadata & Viewport ─── */

const DEFAULT_DESCRIPTION =
  "CampusAI unites campus events, offline QR passes, academic Q&A, career prep, and private student wellness in one Living Paper workspace.";

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#FAF8F5" },
    { media: "(prefers-color-scheme: dark)", color: "#0E0F13" },
  ],
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.siteUrl),
  title: {
    default: `${siteConfig.siteName} - ${siteConfig.siteTagline}`,
    template: `%s | ${siteConfig.siteName}`,
  },
  description: DEFAULT_DESCRIPTION,
  keywords: [
    "CampusAI",
    "campus events",
    "student AI assistant",
    "event recommendations",
    "QR tickets",
    "event check-in",
    "placement assistant",
    "college events",
    "student hub",
    "RAG event assistant",
  ],
  openGraph: {
    type: "website",
    siteName: siteConfig.siteName,
    title: `${siteConfig.siteName} - ${siteConfig.siteTagline}`,
    description: DEFAULT_DESCRIPTION,
    url: "/",
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteConfig.siteName} - ${siteConfig.siteTagline}`,
    description: DEFAULT_DESCRIPTION,
  },
};

/* ─── Root Layout ─── */

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      data-theme="light"
      className={`${spaceGrotesk.variable} ${inter.variable} ${jetbrainsMono.variable} ${caveat.variable}`}
    >
      <head>
        {/* Zero-FOUC theme initialization script (Light Paper default; opt-in dark only) */}
        <script
          dangerouslySetInnerHTML={{
            __html: `(function() {
              try {
                var stored = localStorage.getItem('campusai_theme_v2');
                var theme = (stored === 'dark' || stored === 'light') ? stored : 'light';
                document.documentElement.setAttribute('data-theme', theme);
              } catch (e) {}
            })();`,
          }}
        />
      </head>
      <body className="antialiased min-h-dvh relative selection:bg-[var(--accent)] selection:text-white">
        <ThemeProvider>
          <ToastProvider>
            <SmoothScroll>
              <CustomCursor />
              <Loader />
              <OfflineBanner />
              {children}
            </SmoothScroll>
          </ToastProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
