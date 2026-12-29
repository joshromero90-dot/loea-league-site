import { Suspense } from "react";
import type { Metadata } from "next";
import localFont from "next/font/local";

import "./globals.css";
import Nav from "@/components/Nav";
import NavPlaceholder from "@/components/NavPlaceholder";
import ScrollingBanner from "@/components/ScrollingBanner";

const displayFont = localFont({
  src: [
    { path: "../../public/fonts/fraunces-normal.woff2", weight: "700", style: "normal" },
    { path: "../../public/fonts/fraunces-italic.woff2", weight: "700", style: "italic" },
  ],
  variable: "--font-heritage-display",
  display: "swap",
});
const labelFont = localFont({
  src: "../../public/fonts/oswald-normal.woff2",
  weight: "600",
  variable: "--font-heritage-label",
  display: "swap",
});

export const metadata: Metadata = {
  title: "The League of Extraordinary Assholes",
  description: "League hub: polls, notes, trades, news, and history.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${displayFont.variable} ${labelFont.variable} h-full antialiased`}>
      <body className="league-canvas min-h-full flex flex-col bg-neo-paper">
        <a href="#main-content" className="skip-link">Skip to content</a>
        <Suspense fallback={<NavPlaceholder />}><Nav /></Suspense>
        <ScrollingBanner />
        <main id="main-content" className="league-main mx-auto w-full max-w-6xl flex-1">
          {children}
        </main>
        <footer className="heritage-footer">
          <div className="heritage-footer-inner">
            <span className="label-kicker">The League of</span>
            <p>Extraordinary Assholes.</p>
            <div className="heritage-footer-meta">
              <span>Est. 2013</span><span aria-hidden="true">✦</span><span>10 Teams · 1 Champion</span>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
