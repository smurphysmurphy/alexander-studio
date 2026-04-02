import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Alexander Studio — Artist Command Center",
  description: "Drop campaigns, collector strategy, and content calendar",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-[#0f0f0f] text-[#e5e5e5] min-h-screen">
        <div className="max-w-6xl mx-auto px-6 py-8">
          <header className="mb-12">
            <h1 className="text-3xl font-bold tracking-tight mb-2">
              Alexander Studio
            </h1>
            <p className="text-[#888] text-sm">
              Command Center — Chapters, Content & Collectors
            </p>
          </header>
          {children}
        </div>
      </body>
    </html>
  );
}
