import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { SportsProvider } from "@/context/SportsContext";
import Header from "@/components/Header";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "LiveScore - Real-Time Sports Scoreboard",
  description: "Real-time sports scoreboard with live scores, match commentary, standings, player stats, and push notifications across multiple sports."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <SportsProvider>
          <Header />
          <main className="max-w-7xl mx-auto px-4 py-6">{children}</main>
        </SportsProvider>
      </body>
    </html>
  );
}

/*
 * ===========================================
 * REQUIREMENTS & STEPS TO RUN
 * ===========================================
 * Root layout component.
 * Dependencies: next, @/context/SportsContext, @/components/Header
 * Provides: SportsProvider context, Header navigation, main content area
 * To run: cd client && npm run dev
 */
