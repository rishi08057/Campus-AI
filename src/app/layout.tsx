import type { Metadata } from "next";
import { Space_Grotesk, Inter, JetBrains_Mono, Caveat } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme/ThemeProvider";
import { SmoothScroll } from "@/components/campus/fx/SmoothScroll";
import { CustomCursor } from "@/components/campus/fx/CustomCursor";
import { Loader } from "@/components/campus/Loader";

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

/* ─── Metadata ─── */

export const metadata: Metadata = {
  title: "CampusAI · The Living Paper Student Companion",
  description:
    "An autonomous student hub with 4 AI specialists: semantic event discovery, instant offline QR passes, 24/7 academic QA, placement radar, and student wellness sanctuary.",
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
      <body className="antialiased min-h-screen relative selection:bg-[var(--accent)] selection:text-white">
        <ThemeProvider>
          <SmoothScroll>
            <CustomCursor />
            <Loader />
            {children}
          </SmoothScroll>
        </ThemeProvider>
      </body>
    </html>
  );
}
