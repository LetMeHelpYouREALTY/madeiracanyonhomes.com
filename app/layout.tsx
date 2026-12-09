import type { Metadata } from "next";
import { Cormorant_Garamond, Outfit } from "next/font/google";
import "./globals.css";
import { headers } from "next/headers";
import { getDomainConfig } from "@/lib/domain-config";
import { Analytics } from "@vercel/analytics/react";
import CalendlyProvider from "@/components/calendly/CalendlyProvider";
import DeferredWidgetTracker from "@/components/analytics/DeferredWidgetTracker";
import GoogleAnalytics from "@/components/analytics/GoogleAnalytics";
import { generateLocalBusinessSchema } from "@/lib/gbp-schema";
import { generateWebSiteSchema } from "@/lib/schema";
import { siteConfig } from "@/lib/site-config";
import AutoBreadcrumbJsonLd from "@/components/seo/AutoBreadcrumbJsonLd";

const display = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-display",
  display: "swap",
});

const sans = Outfit({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans",
  display: "swap",
});

const SITE_URL =
  (process.env.NEXT_PUBLIC_SITE_URL || siteConfig.url).replace(/\/$/, "") ||
  "https://www.madeiracanyonhomes.com";

export async function generateMetadata(): Promise<Metadata> {
  const hdrs = await headers();
  const domain = hdrs.get("x-domain") || "";
  const pathname = (hdrs.get("x-pathname") || "/").split("?")[0] || "/";
  const config = getDomainConfig(domain);
  const isMadeira =
    config.domain === "madeiracanyonhomes.com" ||
    domain.replace(/^www\./, "").toLowerCase() === "madeiracanyonhomes.com" ||
    !domain;
  const title = isMadeira
    ? "Madeira Canyon Homes for Sale | Luxury Realtor Dr. Jan Duffy"
    : `${config.neighborhood} | Dr. Jan Duffy, REALTOR®`;

  const googleVerification =
    process.env.GOOGLE_SITE_VERIFICATION ||
    process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION ||
    undefined;

  // Default www canonical for every route (pages may override). Primary host: www.
  const canonical =
    pathname === "/" ? SITE_URL : `${SITE_URL}${pathname.replace(/\/$/, "")}`;

  return {
    metadataBase: new URL(SITE_URL),
    title,
    description: config.description,
    keywords: config.keywords,
    authors: [{ name: "Dr. Jan Duffy", url: `${SITE_URL}/about` }],
    creator: "Dr. Jan Duffy",
    publisher: siteConfig.fullName,
    alternates: {
      canonical,
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-image-preview": "large",
        "max-snippet": -1,
        "max-video-preview": -1,
      },
    },
    ...(googleVerification
      ? {
          verification: {
            google: googleVerification,
          },
        }
      : {}),
    icons: {
      icon: [
        { url: "/favicon.ico", sizes: "any" },
        { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
        { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      ],
      apple: [
        { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
      ],
    },
    manifest: "/site.webmanifest",
    openGraph: {
      title: isMadeira
        ? "Madeira Canyon | Homes by Dr Jan Duffy"
        : config.heroHeadline,
      description: config.description,
      type: "website",
      url: isMadeira ? SITE_URL : undefined,
      siteName: siteConfig.name,
      locale: "en_US",
      images: [
        {
          url: "/images/hero/club-madeira-luxury-estate-pool-hero.jpg",
          width: 1280,
          height: 720,
          alt: "Club Madeira luxury estate infinity pool at blue hour — Madeira Canyon Homes Henderson NV",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: isMadeira
        ? "Madeira Canyon | Homes by Dr Jan Duffy"
        : config.heroHeadline,
      description: config.description,
      images: ["/images/hero/club-madeira-luxury-estate-pool-hero.jpg"],
    },
  };
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // Sitewide LocalBusiness / RealEstateAgent JSON-LD — NAP + hours match GBP
  const localBusinessSchema = generateLocalBusinessSchema();
  const webSiteSchema = generateWebSiteSchema();

  return (
    <html
      lang="en"
      className={`${sans.variable} ${display.variable} ${sans.className}`}
    >
      <head>
        {/* dns-prefetch only — full preconnect steals early bandwidth from LCP hero */}
        <link rel="dns-prefetch" href="https://em.realscout.com" />
        <link rel="dns-prefetch" href="https://www.realscout.com" />
        <link rel="dns-prefetch" href="https://assets.calendly.com" />
        <link rel="dns-prefetch" href="https://calendly.com" />
        <link rel="dns-prefetch" href="https://maps.google.com" />
        <link rel="dns-prefetch" href="https://www.google.com" />
        <link rel="dns-prefetch" href="https://widgetbe.com" />
        <link rel="dns-prefetch" href="https://news.google.com" />
      </head>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(localBusinessSchema),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(webSiteSchema),
          }}
        />
        <AutoBreadcrumbJsonLd />
        {children}
        {/* Favorites publisher.js loads from GoogleFavoritesButton near footer (LCP-safe) */}
        <GoogleAnalytics />
        <CalendlyProvider />
        {/* Production only: keeps Vercel preview URLs out of the FUB Pixel install list */}
        {process.env.VERCEL_ENV === "production" && <DeferredWidgetTracker />}
        <Analytics />
      </body>
    </html>
  );
}
