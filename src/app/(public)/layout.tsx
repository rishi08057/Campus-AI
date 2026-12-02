import { CampusNavbar } from "@/components/campus/CampusNavbar";
import { CampusFooter } from "@/components/campus/CampusFooter";
import { ScrollProgressBar } from "@/components/campus/motion";

export default function PublicLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="relative min-h-screen flex flex-col" style={{ backgroundColor: "var(--bg-canvas)", color: "var(--text-primary)" }}>
      <ScrollProgressBar />
      <CampusNavbar />
      <main className="flex-1">{children}</main>
      <CampusFooter />
    </div>
  );
}
