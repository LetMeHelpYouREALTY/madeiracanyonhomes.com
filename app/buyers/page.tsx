import Navbar from "@/components/layouts/Navbar";
import Footer from "@/components/layouts/Footer";
import RealScoutListings from "@/components/realscout/RealScoutListings";
import Link from "next/link";
import { Phone, ArrowRight, CheckCircle } from "lucide-react";
import type { Metadata } from "next";
import PageHero from "@/components/sections/PageHero";
import { getHero } from "@/lib/hero-images";
import { marketStats } from "@/lib/site-config";
import { REALSCOUT_SEARCH_URL } from "@/lib/realscout";
import MadeiraInternalLinks from "@/components/seo/MadeiraInternalLinks";

export const metadata: Metadata = {
  title: "Buy a Home in Madeira Canyon | Luxury Buyer Agent Dr. Jan Duffy",
  description:
    "Buy Madeira Canyon Homes in Henderson — Club Madeira, Videiras, and open Madeira. Pre-approval, private tours, HOA clarity. Call (702) 500-1955.",
  keywords: [
    "Buy Madeira Canyon home",
    "Madeira Canyon Homes for Sale",
    "Club Madeira homes for sale",
    "Videiras Henderson homes",
    "Madeira Canyon buyer agent",
  ],
  alternates: { canonical: "https://www.madeiracanyonhomes.com/buyers" },
};

const buyerSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Madeira Canyon Home Buying Services",
  provider: {
    "@type": "RealEstateAgent",
    name: "Madeira Canyon | Homes by Dr Jan Duffy",
    telephone: "+17025001955",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Suite A, 2721 Bonaparte Ln",
      addressLocality: "Henderson",
      addressRegion: "NV",
      postalCode: "89044",
    },
  },
  areaServed: "Madeira Canyon, Club Madeira, Videiras, Henderson NV 89044",
  serviceType: "Buyer's Agent Help",
};

const steps = [
  {
    title: "Pre-approve for Madeira Canyon price bands",
    body: "Club Madeira often lands near $900K–$1.3M+; open Madeira and mid villages span roughly $515K–$1M. Know your ceiling before touring gated villages.",
  },
  {
    title: "Match village to square footage and elevation",
    body: "Club Madeira, Videiras, Vareda, and non-gated Madeira streets price differently. We filter by lot, views, garage count, and HOA rules — not a valley-wide list dump.",
  },
  {
    title: "Tour with HOA rules in hand",
    body: "Age, rental, and architectural rules vary by association. Review the packet before you write so inspection periods are not wasted on deal-breakers.",
  },
  {
    title: "Write a village-smart offer",
    body: "Comps from the same pocket of Madeira Canyon beat citywide averages. Contingencies protect you; timing protects the house you want.",
  },
  {
    title: "Close near Madeira Canyon",
    body: "Typical Madeira Canyon marketing near 45 days in public summaries — your timeline varies. We coordinate lender, title, and keys with a Madeira Canyon specialist.",
  },
];

export default function BuyersPage() {
  const hero = getHero("madeiraCanyonBuy");
  const mc = marketStats.madeiraCanyon;

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(buyerSchema) }}
      />
      <Navbar />
      <PageHero
        title="Buy a home in Madeira Canyon"
        subtitle="Buy Madeira Canyon Homes with a local agent — Club Madeira, Videiras, and open Madeira in Henderson, NV 89044."
        image={hero}
      />
      <main className="pb-16 bg-[var(--mc-paper)]">
        <section className="container mx-auto px-4 max-w-5xl -mt-6 mb-16 relative z-10">
          <div className="bg-white border border-[var(--mc-stone)]/25 p-6 md:p-8 grid md:grid-cols-3 gap-6">
            <div>
              <p className="text-xs uppercase tracking-widest text-[var(--mc-copper-text)] font-semibold mb-1">
                Neighborhood median
              </p>
              <p className="font-display text-3xl text-[var(--mc-ink)]">
                {mc.medianPriceFormatted}
              </p>
              <p className="text-sm text-[var(--mc-ink-muted)]">
                {mc.yearOverYearChange} YoY · public summaries
              </p>
            </div>
            <div>
              <p className="text-xs uppercase tracking-widest text-[var(--mc-copper-text)] font-semibold mb-1">
                Price band
              </p>
              <p className="font-display text-3xl text-[var(--mc-ink)]">
                {mc.priceBand}
              </p>
              <p className="text-sm text-[var(--mc-ink-muted)]">
                Open Madeira to Club Madeira
              </p>
            </div>
            <div className="flex flex-col justify-center gap-3">
              <a
                href={REALSCOUT_SEARCH_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex justify-center bg-[var(--mc-copper)] text-[var(--mc-ink)] px-5 py-3 font-semibold no-underline hover:bg-[var(--mc-ink)] hover:text-white"
              >
                Search Madeira Canyon Homes
              </a>
              <a
                href="tel:+17025001955"
                className="inline-flex justify-center items-center gap-2 border border-[var(--mc-ink)] px-5 py-3 font-semibold no-underline"
              >
                <Phone className="h-4 w-4" /> (702) 500-1955
              </a>
            </div>
          </div>
        </section>

        <section className="container mx-auto px-4 max-w-5xl mb-20">
          <h2 className="font-display text-3xl md:text-4xl text-[var(--mc-ink)] mb-4">
            Madeira Canyon buyer roadmap
          </h2>
          <p className="text-[var(--mc-ink-muted)] mb-10 max-w-2xl">
            Five steps tailored to ZIP 89044 — amenities like Madeira Canyon
            Park and Club Madeira clubhouse access, plus commute times to the
            Strip corridor (about 20–30 minutes depending on traffic).
          </p>
          <ol className="space-y-8">
            {steps.map((step, i) => (
              <li
                key={step.title}
                className="grid md:grid-cols-[4rem_1fr] gap-4"
              >
                <div className="font-display text-3xl text-[var(--mc-copper-text)]">
                  {String(i + 1).padStart(2, "0")}
                </div>
                <div>
                  <h3 className="font-display text-2xl text-[var(--mc-ink)] mb-2">
                    {step.title}
                  </h3>
                  <p className="text-[var(--mc-ink-muted)] leading-relaxed">
                    {step.body}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section className="container mx-auto px-4 max-w-5xl mb-20">
          <h2 className="font-display text-3xl md:text-4xl text-[var(--mc-ink)] mb-6">
            Where Madeira Canyon buyers focus first
          </h2>
          <ul className="grid md:grid-cols-2 gap-4">
            {[
              {
                href: "/neighborhoods/club-madeira",
                label: "Club Madeira homes — gated resort village",
              },
              {
                href: "/neighborhoods/madeira-canyon",
                label: "Madeira Canyon Homes overview",
              },
              {
                href: "/guides/club-madeira-hoa",
                label: "Club Madeira HOA FAQ",
              },
              {
                href: "/guides/buying-madeira-canyon-homes",
                label: "Full Madeira Canyon buying guide",
              },
              {
                href: "/guides/madeira-canyon-schools",
                label: "Assigned schools by address (CCSD)",
              },
              {
                href: "/home-valuation",
                label: "Compare seller pricing before you bid",
              },
            ].map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="flex items-center gap-3 border border-[var(--mc-stone)]/30 bg-white p-4 no-underline hover:border-[var(--mc-copper)]"
                >
                  <CheckCircle className="h-5 w-5 text-[var(--mc-copper-text)] shrink-0" />
                  <span className="text-[var(--mc-ink)] font-medium">
                    {item.label}
                  </span>
                  <ArrowRight className="h-4 w-4 ml-auto text-[var(--mc-ink-muted)]" />
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <RealScoutListings />

        <section className="container mx-auto px-4 max-w-3xl text-center py-16">
          <h2 className="font-display text-3xl md:text-4xl mb-4">
            Tour Madeira Canyon with Dr. Jan Duffy
          </h2>
          <p className="text-[var(--mc-ink-muted)] mb-8">
            Call (702) 500-1955 to schedule Madeira Canyon and Club Madeira
            tours.
          </p>
          <a
            href="tel:+17025001955"
            className="inline-flex items-center gap-2 bg-[var(--mc-ink)] text-white px-8 py-4 font-semibold no-underline"
          >
            <Phone className="h-5 w-5" /> Call (702) 500-1955
          </a>
        </section>
        <div className="container mx-auto px-4 max-w-5xl">
          <MadeiraInternalLinks pathname="/buyers" />
        </div>
      </main>
      <Footer />
    </>
  );
}
