import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Fraunces, Spline_Sans_Mono } from "next/font/google";
import "./globals.css";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { ScrollEffects } from "@/components/ScrollEffects";
import { site } from "@/data/site";

const fontDisplay = Bricolage_Grotesque({
  subsets: ["latin"],
  axes: ["opsz"],
  variable: "--font-display",
  display: "swap",
});

const fontAccent = Fraunces({
  subsets: ["latin"],
  style: "italic",
  axes: ["opsz"],
  variable: "--font-accent",
  display: "swap",
});

const fontMono = Spline_Sans_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: "Mr. Kebap – Der beste Döner in Unterschleißheim | Morsestraße 1",
  description:
    "Mr. Kebap in Unterschleißheim: frisches Gemüse, perfekt gewürztes Fleisch und hausgemachte Soßen. 4,6 ★ bei Google (135+ Bewertungen). Vor Ort, zum Mitnehmen oder kontaktlos geliefert.",
  alternates: { canonical: "/" },
  robots: { index: true, follow: true },
  openGraph: {
    type: "website",
    locale: "de_DE",
    siteName: site.name,
    title: "Mr. Kebap – Der beste Döner in Unterschleißheim",
    description:
      "Frisches Gemüse. Perfekt gewürztes Fleisch. Hausgemachte Soßen. 4,6 ★ bei Google – Morsestraße 1, Unterschleißheim.",
    url: "/",
    // TODO: OG-Bild (1200×630) unter public/images/ ablegen
    images: [{ url: "/images/og-cover.jpg", width: 1200, height: 630 }],
  },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = {
  themeColor: "#0B0907",
};

/** Strukturierte Daten für Google (Restaurant-Rich-Result). */
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Restaurant",
  name: site.name,
  servesCuisine: ["Döner", "Kebab", "Türkisch"],
  priceRange: "€",
  address: {
    "@type": "PostalAddress",
    streetAddress: site.address.street,
    postalCode: site.address.zip,
    addressLocality: site.address.city,
    addressCountry: "DE",
  },
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: String(site.rating.value),
    reviewCount: String(site.rating.count),
  },
  url: site.url,
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="de"
      className={`${fontDisplay.variable} ${fontAccent.variable} ${fontMono.variable}`}
    >
      <body>
        <a className="skip-link" href="#main">
          Zum Inhalt springen
        </a>
        <div className="grain" aria-hidden="true" />
        <Nav />
        {children}
        <Footer />
        <ScrollEffects />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </body>
    </html>
  );
}
