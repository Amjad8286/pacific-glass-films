import type { Metadata, Viewport } from "next";
import { Sora, Inter, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";
import { openGraphBase, site } from "@/lib/site";
import { localBusinessSchema } from "@/lib/schema";
import { JsonLd } from "@/components/JsonLd";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { MobileCTA } from "@/components/MobileCTA";
import { RevealObserver } from "@/components/RevealObserver";

// Sora carries the brand: geometric, engineered, confident at display sizes —
// it sets the wordmark and every heading. Inter does the reading; IBM Plex Mono
// is kept for figures only (spec readouts, counters).
const display = Sora({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});
const body = Inter({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});
const mono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-mono",
  display: "swap",
});

const { city, locality } = site.address;

const DESCRIPTION = `Window film and glass film, mirror and glass stickers, and window blinds fitted across ${city}. Based in ${locality}: free site visit and written quote.`;

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    // Short name: the full name would push titles past the ~60 char limit.
    default: `${site.shortName} — Window Film & Glass, ${locality}, ${city}`,
    template: `%s · ${site.shortName}`,
  },
  description: DESCRIPTION,
  applicationName: site.shortName,
  keywords: [
    `window film ${city}`,
    `glass film ${city}`,
    `glass film ${locality}`,
    `sun control film ${city}`,
    `frosted glass film ${city}`,
    "privacy window film",
    `window blinds ${city}`,
    `mirror sticker ${city}`,
  ],
  alternates: { canonical: "/" },
  openGraph: {
    ...openGraphBase,
    url: site.url,
    title: `${site.name} — Window Film & Glass, ${city}`,
    description: DESCRIPTION,
  },
  twitter: { card: "summary_large_image", title: site.name, description: DESCRIPTION },
  robots: { index: true, follow: true },
};

// Every page opens on a black band under a transparent header: matching the
// browser chrome to it makes the bar read as part of the page on mobile.
export const viewport: Viewport = {
  themeColor: "#070708",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" className={`${display.variable} ${body.variable} ${mono.variable}`}>
      <body>
        <JsonLd data={localBusinessSchema()} />
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[70] focus:rounded-full focus:bg-gold-light focus:px-5 focus:py-2.5 focus:font-display focus:text-sm focus:font-semibold focus:text-ink"
        >
          Skip to content
        </a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <MobileCTA />
        <RevealObserver />
      </body>
    </html>
  );
}
