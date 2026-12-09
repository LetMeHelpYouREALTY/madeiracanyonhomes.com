import Navbar from "@/components/layouts/Navbar";
import Footer from "@/components/layouts/Footer";
import RealScoutListings from "@/components/realscout/RealScoutListings";
import CalendlyWidget from "@/components/calendly/CalendlyWidget";
import Link from "next/link";
import { Phone, CheckCircle, Calculator } from "lucide-react";
import type { Metadata } from "next";
import PageHero from "@/components/sections/PageHero";
import { getHero } from "@/lib/hero-images";
import { marketStats } from "@/lib/site-config";
import MadeiraInternalLinks from "@/components/seo/MadeiraInternalLinks";

export const metadata: Metadata = {
  title: "Madeira Canyon Home Valuation | Free CMA | Dr. Jan Duffy",
  description:
    "Free Madeira Canyon home valuation — Club Madeira and open Madeira comps, not a Zestimate. What is my home worth in Henderson 89044? Call (702) 500-1955.",
  keywords: [
    "Madeira Canyon home valuation",
    "what is my Madeira Canyon home worth",
    "Club Madeira CMA",
    "Henderson 89044 home value",
    "free home valuation Madeira Canyon",
  ],
  alternates: {
    canonical: "https://www.madeiracanyonhomes.com/home-valuation",
  },
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "How accurate is a Madeira Canyon home valuation vs Zillow?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Online estimates often miss Club Madeira vs open Madeira premiums, views, HOA dues, and remodel quality. Dr. Jan Duffy builds a price report from same-pocket Madeira Canyon solds for a listing-ready range.",
      },
    },
    {
      "@type": "Question",
      name: "What affects Club Madeira and Madeira Canyon home values?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Elevation and views, square footage, lot size, garage count, kitchen and bath updates, solar, pool, HOA rules, and days-on-market in your village. Club Madeira often trades in a higher public band than non-gated Madeira streets.",
      },
    },
    {
      "@type": "Question",
      name: "How fast can I get a Madeira Canyon CMA?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Most Madeira Canyon valuations return within 24–48 hours after we confirm address, upgrades, and your timeline. Book a consult or call (702) 500-1955.",
      },
    },
  ],
};

const factors = [
  "Village pocket (Club Madeira, Videiras, open Madeira)",
  "Elevation and valley or Strip views",
  "Recent same-street and same-HOA sold comps",
  "Kitchen, bath, flooring, and solar upgrades",
  "Lot, pool, outdoor living, and garage count",
  "Current Madeira Canyon homes for sale and days on market",
];

export default function HomeValuationPage() {
  const hero = getHero("valuation");
  const mc = marketStats.madeiraCanyon;
  const club = marketStats.clubMadeira;

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <Navbar />
      <PageHero
        title="Madeira Canyon home valuation"
        subtitle="Free CMA for Madeira Canyon Homes — Club Madeira and open Madeira pricing from local comps, not a citywide average."
        image={hero}
      />
      <main className="pb-16 bg-[var(--mc-paper)]">
        <section className="container mx-auto px-4 max-w-5xl -mt-6 mb-14 relative z-10">
          <div className="bg-white border border-[var(--mc-stone)]/25 p-6 md:p-8 grid sm:grid-cols-3 gap-6">
            <div>
              <p className="text-xs uppercase tracking-widest text-[var(--mc-copper-text)] font-semibold mb-1">
                Neighborhood median
              </p>
              <p className="font-display text-3xl text-[var(--mc-ink)]">
                {mc.medianPriceFormatted}
              </p>
            </div>
            <div>
              <p className="text-xs uppercase tracking-widest text-[var(--mc-copper-text)] font-semibold mb-1">
                Club Madeira
              </p>
              <p className="font-display text-3xl text-[var(--mc-ink)]">
                {club.medianPriceFormatted}
              </p>
            </div>
            <div>
              <p className="text-xs uppercase tracking-widest text-[var(--mc-copper-text)] font-semibold mb-1">
                Typical days on market
              </p>
              <p className="font-display text-3xl text-[var(--mc-ink)]">
                ~{mc.daysOnMarket}
              </p>
            </div>
          </div>
          <p className="text-xs text-[var(--mc-ink-muted)] mt-3">
            Public summaries {marketStats.lastUpdated}. Verify with a live CMA
            before listing a specific address.
          </p>
        </section>

        <section className="container mx-auto px-4 max-w-5xl grid lg:grid-cols-2 gap-12 mb-16">
          <div>
            <h2 className="font-display text-3xl text-[var(--mc-ink)] mb-4 flex items-center gap-2">
              <Calculator className="h-7 w-7 text-[var(--mc-copper-text)]" />
              What we measure on your Madeira Canyon CMA
            </h2>
            <ul className="space-y-3 mb-8">
              {factors.map((f) => (
                <li
                  key={f}
                  className="flex items-start gap-2 text-[var(--mc-ink-muted)]"
                >
                  <CheckCircle className="h-5 w-5 text-[var(--mc-copper-text)] flex-shrink-0 mt-0.5" />
                  <span>{f}</span>
                </li>
              ))}
            </ul>
            <p className="text-[var(--mc-ink-muted)] mb-6">
              Call{" "}
              <a
                href="tel:+17025001955"
                className="text-[var(--mc-copper-text)] font-semibold"
              >
                (702) 500-1955
              </a>{" "}
              or book below for a Madeira Canyon CMA.
            </p>
            <Link
              href="/sellers"
              className="inline-flex bg-[var(--mc-ink)] text-white px-5 py-3 font-semibold no-underline"
            >
              See seller strategy
            </Link>
          </div>
          <div>
            <h2 className="font-display text-2xl text-[var(--mc-ink)] mb-4">
              Book your free Madeira Canyon valuation
            </h2>
            <CalendlyWidget />
          </div>
        </section>

        <section className="container mx-auto px-4 max-w-5xl mb-16">
          <h2 className="font-display text-3xl text-[var(--mc-ink)] mb-6">
            Madeira Canyon home valuation FAQ
          </h2>
          <div className="space-y-4">
            {faqSchema.mainEntity.map((item) => (
              <div
                key={item.name}
                className="border border-[var(--mc-stone)]/25 bg-white p-5"
              >
                <h3 className="font-semibold text-[var(--mc-ink)] mb-2">
                  {item.name}
                </h3>
                <p className="text-[var(--mc-ink-muted)] text-sm leading-relaxed">
                  {item.acceptedAnswer.text}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className="container mx-auto px-4 max-w-5xl mb-8">
          <RealScoutListings />
        </section>

        <section className="container mx-auto px-4 max-w-3xl text-center">
          <a
            href="tel:+17025001955"
            className="inline-flex items-center gap-2 bg-[var(--mc-copper)] text-[var(--mc-ink)] px-6 py-3 font-semibold no-underline"
          >
            <Phone className="h-5 w-5" />
            Get your Madeira Canyon CMA
          </a>
        </section>
        <div className="container mx-auto px-4 max-w-5xl">
          <MadeiraInternalLinks pathname="/home-valuation" />
        </div>
      </main>
      <Footer />
    </>
  );
}
