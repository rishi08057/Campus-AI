import { CampusNavbar } from "@/components/campus/CampusNavbar";
import { CampusFooter } from "@/components/campus/CampusFooter";
import { ScrollProgressBar } from "@/components/campus/motion";

export default function PublicLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const currentYear = new Date().getFullYear();

  return (
    <div
      className="relative min-h-dvh flex flex-col overflow-x-clip"
      style={{ backgroundColor: "var(--bg-canvas)", color: "var(--text-primary)" }}
    >
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[200] focus:inline-flex focus:min-h-[44px] focus:items-center focus:px-4 focus:py-2 focus:rounded-full focus:bg-[var(--bg-surface)] focus:text-[var(--text-primary)] focus:border focus:border-[var(--border-active)] focus:shadow-lg focus:text-sm focus:font-semibold"
      >
        Skip to content
      </a>
      <ScrollProgressBar />
      <CampusNavbar />
      <main id="main" tabIndex={-1} className="flex-1 min-w-0 outline-none">
        {children}
      </main>
      <CampusFooter currentYear={currentYear} />
    </div>
  );
}
