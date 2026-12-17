import type { Metadata, Viewport } from "next";
import type { CSSProperties } from "react";
import { Bricolage_Grotesque, Instrument_Serif, Inter } from "next/font/google";
import { brand } from "@/config/brand";
import "./globals.css";

// Headings: chunky, confident display font. Swap here to change the brand voice.
const display = Bricolage_Grotesque({
  variable: "--font-brand-display",
  subsets: ["latin"],
  weight: ["600", "800"],
  display: "swap",
});

// Accent: italic serif for single words (and the "&" in the name). Gives the editorial, printed-menu feel.
const serif = Instrument_Serif({
  variable: "--font-brand-serif",
  subsets: ["latin"],
  weight: "400",
  style: ["italic"],
  display: "swap",
});

// Body: clean, highly legible on small screens.
const body = Inter({
  variable: "--font-brand-body",
  subsets: ["latin"],
  display: "swap",
});

const title = `${brand.name} | Order on WhatsApp`;

// The share image comes from src/app/opengraph-image.tsx automatically.
export const metadata: Metadata = {
  metadataBase: new URL(brand.siteUrl),
  title,
  description: brand.description,
  applicationName: brand.name,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_NG",
    url: "/",
    siteName: brand.name,
    title,
    description: brand.description,
  },
  twitter: {
    card: "summary_large_image",
    title,
    description: brand.description,
  },
  formatDetection: { telephone: false },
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

// Structured data so search engines understand this is a restaurant.
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Restaurant",
  name: brand.name,
  description: brand.description,
  url: brand.siteUrl,
  image: `${brand.siteUrl}${brand.heroImage}`,
  telephone: `+${brand.whatsappNumber.replace(/\D/g, "")}`,
  address: { "@type": "PostalAddress", streetAddress: brand.address, addressCountry: "NG" },
  servesCuisine: "Nigerian",
  currenciesAccepted: "NGN",
  sameAs: Object.values(brand.socials).filter(Boolean),
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-NG" className={`${display.variable} ${serif.variable} ${body.variable} antialiased`} style={brandVars}>
      <body className="min-h-dvh">
        <a
          href="#main"
          className="sr-only z-50 rounded-full bg-ink px-5 py-3 font-semibold text-background focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
        >
          Skip to content
        </a>
        {children}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
        />
      </body>
    </html>
  );
}
