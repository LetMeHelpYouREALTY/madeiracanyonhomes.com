import Navbar from "@/components/layouts/Navbar";
import Footer from "@/components/layouts/Footer";
import RealScoutListings from "@/components/realscout/RealScoutListings";
import Link from "next/link";
import { Phone, ArrowRight, CheckCircle } from "lucide-react";
import type { Metadata } from "next";
import PageHero from "@/components/sections/PageHero";
import { getHero } from "@/lib/hero-images";
import { marketStats } from "@/lib/site-config";
import MadeiraInternalLinks from "@/components/seo/MadeiraInternalLinks";

export const metadata: Metadata = {
  title: "Sell Your Madeira Canyon Home | Luxury Listing Agent Dr. Jan Duffy",
  description:
    "Sell Madeira Canyon Homes for top net — Club Madeira, Videiras, open Madeira. Village CMA, staging, HOA packages. Call (702) 500-1955.",
  keywords: [
    "Sell Madeira Canyon home",
    "Madeira Canyon listing agent",
    "Club Madeira home for sale",
    "Madeira Canyon home value",
    "Videiras Henderson sell",
  ],
  alternates: { canonical: "https://www.madeiracanyonhomes.com/sellers" },
};

const sellerSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Madeira Canyon Home Selling Services",
  provider: {
    "@type": "RealEstateAgent",
    name: "Madeira Canyon | Homes by Dr Jan Duffy",
    telephone: "+17025001955",
  },
  areaServed: "Madeira Canyon, Club Madeira, Videiras, Henderson NV 89044",
  serviceType: "Listing Agent Help",
};

const steps = [
  {
    title: "Get a street-level price report",
    body: "Price against Club Madeira, Videiras, or open Madeira solds — not a single Henderson average. Start at the home valuation page or call (702) 500-1955.",
  },
  {
    title: "Pull the HOA resale package early",
    body: "Club Madeira and Madeira Canyon documents take time. Early order keeps buyer review periods from stalling escrow.",
  },
  {
    title: "Prep elevation and outdoor living photos",
    body: "Patio, pool, and dusk views sell Madeira Canyon. Staging pays off most in rooms buyers photograph first.",
  },
  {
    title: "Launch on the MLS with Madeira Canyon intent",
    body: "Marketing leads with gate, clubhouse access, or trail proximity — then square footage — so Madeira Canyon shoppers self-select.",
  },
  {
    title: "Negotiate repairs and protect your net",
    body: "Inspection responses and credits are mapped to your payoff and HOA transfer fees so the list price supports the walk-away number you need.",
  },
];

export default function SellersPage() {
  const hero = getHero("madeiraCanyonSell");
  const mc = marketStats.madeiraCanyon;
  const club = marketStats.clubMadeira;

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(sellerSchema) }}
      />
      <Navbar />
      <PageHero
        title="Sell your Madeira Canyon home"
        subtitle="Luxury listing strategy for Madeira Canyon Homes — priced to your village, marketed to Club Madeira and open Madeira buyers."
        image={hero}
      />
      <main className="pb-16 bg-[var(--mc-paper)]">
        <section className="container mx-auto px-4 max-w-5xl -mt-6 mb-16 relative z-10">
          <div className="bg-white border border-[var(--mc-stone)]/25 p-6 md:p-8 grid md:grid-cols-3 gap-6">
            <div>
              <p className="text-xs uppercase tracking-widest text-[var(--mc-copper-text)] font-semibold mb-1">
                Madeira median
              </p>
              <p className="font-display text-3xl">{mc.medianPriceFormatted}</p>
              <p className="text-sm text-[var(--mc-ink-muted)]">
                Public 12-mo summaries · {mc.yearOverYearChange}
              </p>
            </div>
            <div>
              <p className="text-xs uppercase tracking-widest text-[var(--mc-copper-text)] font-semibold mb-1">
                Club Madeira median
              </p>
              <p className="font-display text-3xl">
                {club.medianPriceFormatted}
              </p>
              <p className="text-sm text-[var(--mc-ink-muted)]">
                {club.priceBand}
              </p>
            </div>
            <div className="flex flex-col justify-center gap-3">
              <Link
                href="/home-valuation"
                className="inline-flex justify-center bg-[var(--mc-copper)] text-[var(--mc-ink)] px-5 py-3 font-semibold no-underline hover:bg-[var(--mc-ink)] hover:text-white"
              >
                Free Madeira Canyon CMA
              </Link>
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
          <h2 className="font-display text-3xl md:text-4xl mb-4">
            How we sell Madeira Canyon Homes
          </h2>
          <p className="text-[var(--mc-ink-muted)] mb-10 max-w-2xl">
            Typical Madeira Canyon marketing time recently averages near{" "}
            {mc.daysOnMarket} days in public summaries — your timeline varies by
            price and condition.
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
                  <h3 className="font-display text-2xl mb-2">{step.title}</h3>
                  <p className="text-[var(--mc-ink-muted)] leading-relaxed">
                    {step.body}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section className="container mx-auto px-4 max-w-5xl mb-20">
          <h2 className="font-display text-3xl md:text-4xl mb-6">
            Seller resources
          </h2>
          <ul className="grid md:grid-cols-2 gap-4">
            {[
              {
                href: "/guides/selling-madeira-canyon",
                label: "Full Madeira Canyon selling guide",
              },
              { href: "/home-valuation", label: "Request your village CMA" },
              {
                href: "/guides/club-madeira-hoa",
                label: "Club Madeira HOA notes for sellers",
              },
              {
                href: "/neighborhoods/club-madeira",
                label: "Club Madeira market context",
              },
            ].map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="flex items-center gap-3 border border-[var(--mc-stone)]/30 bg-white p-4 no-underline hover:border-[var(--mc-copper)]"
                >
                  <CheckCircle className="h-5 w-5 text-[var(--mc-copper-text)] shrink-0" />
                  <span className="font-medium">{item.label}</span>
                  <ArrowRight className="h-4 w-4 ml-auto text-[var(--mc-ink-muted)]" />
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <RealScoutListings />

        <section className="container mx-auto px-4 max-w-3xl text-center py-16">
          <h2 className="font-display text-3xl md:text-4xl mb-4">
            List with a Madeira Canyon specialist
          </h2>
          <p className="text-[var(--mc-ink-muted)] mb-8">
            Email DrDuffy@MadeiraCanyonHomes.com or call (702) 500-1955 for a
            Madeira Canyon listing plan.
          </p>
          <a
            href="tel:+17025001955"
            className="inline-flex items-center gap-2 bg-[var(--mc-ink)] text-white px-8 py-4 font-semibold no-underline"
          >
            <Phone className="h-5 w-5" /> Call (702) 500-1955
          </a>
        </section>
        <div className="container mx-auto px-4 max-w-5xl">
          <MadeiraInternalLinks pathname="/sellers" />
        </div>
      </main>
      <Footer />
    </>
  );
}
