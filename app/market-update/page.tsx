import Navbar from "@/components/layouts/Navbar";
import Footer from "@/components/layouts/Footer";
import RealScoutListings from "@/components/realscout/RealScoutListings";
import Link from "next/link";
import { Phone, BarChart3 } from "lucide-react";
import type { Metadata } from "next";
import PageHero from "@/components/sections/PageHero";
import { getHero } from "@/lib/hero-images";
import { marketStats } from "@/lib/site-config";
import MadeiraInternalLinks from "@/components/seo/MadeiraInternalLinks";

export const metadata: Metadata = {
  title: "Madeira Canyon Market Update | December 2026 | Dr. Jan Duffy",
  description:
    "Madeira Canyon and Club Madeira market update — median prices, days on market, and available homes in Henderson NV 89044. Local analysis by Dr. Jan Duffy.",
  keywords: [
    "Madeira Canyon market update",
    "Club Madeira home prices",
    "Henderson 89044 real estate market",
    "Madeira Canyon homes for sale stats",
  ],
  alternates: {
    canonical: "https://www.madeiracanyonhomes.com/market-update",
  },
};

const articleSchema = {
  "@context": "https://schema.org",
  "@type": "NewsArticle",
  headline: "Madeira Canyon Real Estate Market Update — December 2026",
  description:
    "Madeira Canyon and Club Madeira market analysis from Dr. Jan Duffy.",
  datePublished: "2026-12-01",
  dateModified: "2026-12-07",
  author: {
    "@type": "Person",
    name: "Dr. Jan Duffy",
    jobTitle: "REALTOR®",
  },
  publisher: {
    "@type": "Organization",
    name: "Madeira Canyon | Homes by Dr Jan Duffy",
    url: "https://www.madeiracanyonhomes.com",
  },
};

export default function MarketUpdatePage() {
  const hero = getHero("market");
  const mc = marketStats.madeiraCanyon;
  const club = marketStats.clubMadeira;

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />
      <Navbar />
      <PageHero
        title="Madeira Canyon market update"
        subtitle={`Club Madeira and open Madeira stats — ${marketStats.lastUpdated}. Not a Las Vegas Valley average.`}
        image={hero}
      />
      <main className="pb-16 bg-[var(--mc-paper)]">
        <section className="container mx-auto px-4 max-w-5xl -mt-6 mb-14 relative z-10">
          <div className="bg-white border border-[var(--mc-stone)]/25 p-6 md:p-8 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div>
              <p className="text-xs uppercase tracking-widest text-[var(--mc-copper-text)] font-semibold mb-1">
                Madeira median
              </p>
              <p className="font-display text-3xl text-[var(--mc-ink)]">
                {mc.medianPriceFormatted}
              </p>
              <p className="text-sm text-[var(--mc-ink-muted)]">
                {mc.yearOverYearChange} YoY
              </p>
            </div>
            <div>
              <p className="text-xs uppercase tracking-widest text-[var(--mc-copper-text)] font-semibold mb-1">
                Club Madeira
              </p>
              <p className="font-display text-3xl text-[var(--mc-ink)]">
                {club.medianPriceFormatted}
              </p>
              <p className="text-sm text-[var(--mc-ink-muted)]">
                {club.yearOverYearChange} YoY
              </p>
            </div>
            <div>
              <p className="text-xs uppercase tracking-widest text-[var(--mc-copper-text)] font-semibold mb-1">
                Days on market
              </p>
              <p className="font-display text-3xl text-[var(--mc-ink)]">
                ~{mc.daysOnMarket}
              </p>
            </div>
            <div>
              <p className="text-xs uppercase tracking-widest text-[var(--mc-copper-text)] font-semibold mb-1">
                Club price band
              </p>
              <p className="font-display text-2xl text-[var(--mc-ink)]">
                {club.priceBand}
              </p>
            </div>
          </div>
        </section>

        <article className="container mx-auto px-4 max-w-3xl mb-16">
          <h2 className="font-display text-3xl text-[var(--mc-ink)] mb-4 flex items-center gap-2">
            <BarChart3 className="h-7 w-7 text-[var(--mc-copper-text)]" />
            What the Madeira Canyon numbers mean
          </h2>
          <div className="space-y-4 text-[var(--mc-ink-muted)] leading-relaxed">
            <p>
              Public 12-month summaries put Madeira Canyon near a{" "}
              <strong className="text-[var(--mc-ink)]">
                {mc.medianPriceFormatted}
              </strong>{" "}
              neighborhood median with a broad{" "}
              <strong className="text-[var(--mc-ink)]">{mc.priceBand}</strong>{" "}
              band. Club Madeira typically clears higher — about{" "}
              <strong className="text-[var(--mc-ink)]">
                {club.medianPriceFormatted}
              </strong>{" "}
              in recent public Club summaries, with active luxury lists often
              clustering in the {club.priceBand} range.
            </p>
            <p>
              Marketing time near{" "}
              <strong className="text-[var(--mc-ink)]">
                {mc.daysOnMarket} days
              </strong>{" "}
              means well-priced Club Madeira and remodeled open Madeira homes
              still move — overpriced view lots sit. We pull same-pocket solds
              before every pricing call.
            </p>
            <p>
              {mc.note} {club.note} Always verify with a live CMA for a specific
              address.
            </p>
          </div>

          <h2 className="font-display text-2xl text-[var(--mc-ink)] mt-10 mb-3">
            Buyer and seller takeaways
          </h2>
          <ul className="list-disc pl-5 space-y-2 text-[var(--mc-ink-muted)]">
            <li>
              Buyers: pre-approve to Club Madeira ceilings if gated amenities
              matter; open Madeira stretches the budget further.
            </li>
            <li>
              Sellers: stage for canyon light and price to the closest sold
              street — not Henderson city averages.
            </li>
            <li>
              Relocators: confirm HOA rental and age rules before touring
              Madeira Canyon or Club Madeira.
            </li>
          </ul>

          <div className="flex flex-wrap gap-3 mt-8">
            <Link
              href="/home-valuation"
              className="inline-flex bg-[var(--mc-copper)] text-[var(--mc-ink)] px-5 py-3 font-semibold no-underline"
            >
              Free Madeira Canyon CMA
            </Link>
            <Link
              href="/buyers"
              className="inline-flex border border-[var(--mc-ink)] text-[var(--mc-ink)] px-5 py-3 font-semibold no-underline"
            >
              Buy in Madeira Canyon
            </Link>
          </div>
        </article>

        <section className="container mx-auto px-4 max-w-5xl mb-12">
          <h2 className="font-display text-2xl text-[var(--mc-ink)] mb-4">
            Current Madeira Canyon homes for sale
          </h2>
          <RealScoutListings />
        </section>

        <section className="container mx-auto px-4 max-w-3xl text-center">
          <a
            href="tel:+17025001955"
            className="inline-flex items-center gap-2 bg-[var(--mc-ink)] text-white px-6 py-3 font-semibold no-underline"
          >
            <Phone className="h-5 w-5" />
            Discuss your Madeira Canyon number
          </a>
        </section>
        <div className="container mx-auto px-4 max-w-5xl">
          <MadeiraInternalLinks pathname="/market-update" />
        </div>
      </main>
      <Footer />
    </>
  );
}
