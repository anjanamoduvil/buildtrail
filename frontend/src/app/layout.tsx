import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Link from "next/link";
import { AuthNav } from "@/components/AuthNav";
import Image from "next/image";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "BuildTrail",
  description: "A student project-sharing platform built around the build journey.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} antialiased dark bg-[#0B0E14] text-white min-h-screen selection:bg-primary/30`}
    >
      <body className="min-h-screen bg-background">
        {/* Global Navigation - LeetCode Style */}
        <header className="sticky top-0 z-50 w-full border-b border-white/5 bg-black">
          <div className="max-w-7xl mx-auto px-4 h-14 flex items-center justify-between">
            
            <div className="flex items-center gap-6">
              <Link href="/" className="flex items-center gap-2 mr-4">
                <div className="w-8 h-8 rounded overflow-hidden flex items-center justify-center bg-black/20">
                  <Image src="/logo.png" alt="BuildTrail Logo" width={32} height={32} className="object-cover" />
                </div>
                <span className="font-bold text-lg tracking-tight">BuildTrail</span>
              </Link>

              <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-white/60">
                <Link href="/explore" className="hover:text-white transition-colors py-4">Explore</Link>
                <Link href="/network" className="hover:text-white transition-colors py-4">Network</Link>
                <Link href="/leaderboard" className="hover:text-white transition-colors py-4">Leaderboard</Link>
              </nav>
            </div>
            
            <AuthNav />

          </div>
        </header>

        {/* Page Content */}
        <main className="min-h-[calc(100vh-3.5rem)] w-full max-w-[1200px] mx-auto p-4 md:p-8">
          {children}
        </main>
      </body>
    </html>
  );
}
