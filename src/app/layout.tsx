import type { Metadata, Viewport } from "next";
import type { CSSProperties } from "react";
import { Bricolage_Grotesque, Inter } from "next/font/google";
import { brand } from "@/config/brand";
import "./globals.css";

// Headings: chunky, confident display font. Swap here to change the brand voice.
const display = Bricolage_Grotesque({
  variable: "--font-brand-display",
  subsets: ["latin"],
  weight: ["600", "800"],
  display: "swap",
});

// Body: clean, highly legible on small screens.
const body = Inter({
  variable: "--font-brand-body",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(brand.siteUrl),
  title: `${brand.name} | Order on WhatsApp`,
  description: brand.description,
};

export const viewport: Viewport = {
  themeColor: brand.colors.primary,
  width: "device-width",
  initialScale: 1,
};

const brandVars = {
  "--brand-primary": brand.colors.primary,
  "--brand-on-primary": brand.colors.onPrimary,
  "--brand-accent": brand.colors.accent,
  "--brand-on-accent": brand.colors.onAccent,
  "--brand-background": brand.colors.background,
  "--brand-surface": brand.colors.surface,
  "--brand-ink": brand.colors.ink,
  "--brand-muted": brand.colors.muted,
} as CSSProperties;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-NG" className={`${display.variable} ${body.variable} antialiased`} style={brandVars}>
      <body className="min-h-dvh">{children}</body>
    </html>
  );
}
