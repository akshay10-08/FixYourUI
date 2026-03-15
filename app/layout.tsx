import type { Metadata } from "next";
import { Inter, Syne } from "next/font/google";
import "./globals.css";
import CursorBlob from "@/components/ui/CursorBlob";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const syne = Syne({
  subsets: ["latin"],
  variable: "--font-syne",
  display: "swap",
});

export const metadata: Metadata = {
  title: "FixYourUI — AI Website Intelligence Platform",
  description:
    "Audit, prioritize, and fix what's holding your site back. AI-powered UX, SEO, performance, and conversion intelligence.",
  keywords: [
    "website audit",
    "UX optimization",
    "SEO intelligence",
    "conversion rate optimization",
    "AI website analysis",
    "performance optimization",
    "accessibility audit",
  ],
  openGraph: {
    title: "FixYourUI — AI Website Intelligence Platform",
    description:
      "Your website is leaking growth. AI will show you where — and fix it.",
    type: "website",
  },
};



export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${syne.variable}`}>
      <body className="font-sans bg-background text-text-primary antialiased">
        <CursorBlob />
        {children}
      </body>
    </html>
  );
}
