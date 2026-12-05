import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import { profile } from "@/data/portfolio";
import { socialMetadata } from "@/lib/seo";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

const title = `${profile.name} — ${profile.role.en}`;
const description =
  "Full Stack & Frontend Engineer from Guadalajara, MX. Performance-obsessed: -50% JS payload, LCP from 4s to <2s, and 476+ businesses served in production.";

export const metadata: Metadata = {
  metadataBase: new URL(profile.siteUrl),
  title: {
    default: title,
    template: `%s | ${profile.name}`,
  },
  description,
  applicationName: `${profile.name} Portfolio`,
  authors: [{ name: profile.name, url: profile.siteUrl }],
  creator: profile.name,
  keywords: [
    "Daniel Montes",
    "Full Stack Engineer",
    "Frontend Engineer",
    "Next.js",
    "Vue",
    "TypeScript",
    "Core Web Vitals",
    "Guadalajara",
    "Remote",
  ],
  alternates: {
    canonical: "/",
    languages: { en: "/", es: "/es" },
  },
  ...socialMetadata("en", "/", title, description),
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#0D1117",
  colorScheme: "dark",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${inter.variable} ${jetbrainsMono.variable}`}>
      <body className="min-h-screen">{children}</body>
    </html>
  );
}
