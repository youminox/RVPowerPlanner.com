import type { Metadata, Viewport } from "next";
import { Outfit, Inter } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import { ADSENSE_CLIENT, SITE_DOMAIN, SITE_URL, organizationLd, personLd } from "@/lib/site";
import ChatWidget from "@/components/ChatWidget";
import SmoothScroll from "@/components/SmoothScroll";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { JsonLd } from "@/components/Breadcrumbs";

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  weight: ["500", "600", "700", "800"],
  display: "swap",
});
const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "RVPowerPlanner.com — RV Boondocking Autonomy Calculator & Off-Grid Power Guide",
    template: "%s | RVPowerPlanner.com",
  },
  description:
    "Calculate how many nights your RV can camp off-grid from usable battery capacity, appliance wattage, and solar harvest. Compare battery vs. solar upgrade ROI.",
  applicationName: SITE_DOMAIN,
  alternates: { canonical: `${SITE_URL}/` },
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: SITE_DOMAIN,
    url: `${SITE_URL}/`,
  },
  twitter: { card: "summary_large_image" },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
  },
  verification: { google: "google07464c8c60a81e7a" },
  other: { "google-adsense-account": ADSENSE_CLIENT },
};

export const viewport: Viewport = {
  themeColor: "#0E7C7B",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-US" className={`${outfit.variable} ${inter.variable}`}>
      <body className="antialiased selection:bg-rvsolar selection:text-[#08131A]">
        <Script
          async
          src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${ADSENSE_CLIENT}`}
          crossOrigin="anonymous"
          strategy="afterInteractive"
        />
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@graph": [
              {
                "@type": "WebSite",
                "@id": `${SITE_URL}/#website`,
                url: `${SITE_URL}/`,
                name: SITE_DOMAIN,
                inLanguage: "en-US",
                publisher: { "@id": `${SITE_URL}/#org` },
              },
              organizationLd,
              personLd,
            ],
          }}
        />
        <Header />
        <main>{children}</main>
        <Footer />
        <ChatWidget />
        <SmoothScroll />
      </body>
    </html>
  );
}
