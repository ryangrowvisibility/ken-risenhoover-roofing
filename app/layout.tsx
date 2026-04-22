import type { Metadata } from "next";
import { Cormorant_Garamond, Source_Serif_4, Inter_Tight, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";

const display = Cormorant_Garamond({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  display: "swap",
});

const serif = Source_Serif_4({
  variable: "--font-serif",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  display: "swap",
});

const body = Inter_Tight({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const mono = IBM_Plex_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Ken Risenhoover Roofing — Kingsburg, CA · BBB A+ Roofer",
  description:
    "Family-owned roofing contractor in Kingsburg, CA. Licensed, bonded, CSLB-licensed, BBB A+ accredited. Residential roofing: new installations, repairs, full replacements.",
  openGraph: {
    title: "Ken Risenhoover Roofing — Kingsburg, CA",
    description:
      "BBB A+ accredited, CSLB licensed, family-owned. Residential roofing in Kingsburg and the Central Valley.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${display.variable} ${serif.variable} ${body.variable} ${mono.variable} antialiased`}
    >
      <body className="min-h-[100dvh] flex flex-col">
        <a href="#main" className="skip-link">Skip to content</a>
        {children}
      </body>
    </html>
  );
}
