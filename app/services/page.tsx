import Navbar from "@/components/layouts/Navbar";
import Footer from "@/components/layouts/Footer";
import RealScoutListings from "@/components/realscout/RealScoutListings";
import Link from "next/link";
import { Home, TrendingUp, Star, Calculator, Plane, Phone } from "lucide-react";
import type { Metadata } from "next";
import PageHero from "@/components/sections/PageHero";
import { getHero } from "@/lib/hero-images";
import { marketStats, officeInfo } from "@/lib/site-config";
import MadeiraInternalLinks from "@/components/seo/MadeiraInternalLinks";

export const metadata: Metadata = {
  title: "Madeira Canyon Real Estate Services | Buy & Sell with Dr. Jan Duffy",
  description:
    "Madeira Canyon realtor services — buying help, seller marketing, Club Madeira luxury, home valuations, and Henderson relocation into 89044. Call (702) 500-1955.",
  keywords: [
    "Madeira Canyon realtor services",
    "buy Madeira Canyon home",
    "sell Madeira Canyon home",
    "Club Madeira listing agent",
    "Madeira Canyon home valuation",
    "Henderson 89044 realtor",
  ],
  alternates: { canonical: "https://www.madeiracanyonhomes.com/services" },
};

const servicesSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Madeira Canyon Real Estate Services",
  provider: {
    "@type": "RealEstateAgent",
    name: "Madeira Canyon | Homes by Dr Jan Duffy",
    telephone: "+17025001955",
    address: {
      "@type": "PostalAddress",
      streetAddress: officeInfo.address.street,
      addressLocality: officeInfo.address.city,
      addressRegion: "NV",
      postalCode: "89044",
    },
  },
  areaServed: "Madeira Canyon, Club Madeira, Videiras, Henderson NV 89044",
  serviceType: "Residential Real Estate",
};

const services = [
  {
    icon: Home,
    title: "Buy a Madeira Canyon home",
    href: "/buyers",
    body: "Village-matched tours for Club Madeira, Videiras, and open Madeira. Pre-approval aligned to the $515K–$2M+ band — not a valley-wide feed.",
  },
  {
    icon: TrendingUp,
    title: "Sell your Madeira Canyon home",
    href: "/sellers",
    body: "Pricing from same-pocket solds, staging for canyon light, and marketing that reaches Club Madeira and Anthem Highlands buyers.",
  },
  {
    icon: Star,
    title: "Club Madeira luxury homes",
    href: "/luxury-homes",
    body: "Guard-gated Club Madeira estates, view lots, and remodeled listings near the $900K–$1.3M+ public price band.",
  },
  {
    icon: Calculator,
    title: "Madeira Canyon home valuation",
    href: "/home-valuation",
    body: "Free CMA built on Madeira Canyon and Club Madeira sales — elevation, HOA, and remodel quality included.",
  },
  {
    icon: Plane,
    title: "Relocate into Madeira Canyon",
    href: "/relocation",
    body: "California and out-of-state buyers: schools, commute to the Strip/airport, and HOA rules before you tour from Madeira Canyon.",
  },
];

export default function ServicesPage() {
  const hero = getHero("services");
  const mc = marketStats.madeiraCanyon;
  const club = marketStats.clubMadeira;

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(servicesSchema) }}
      />
      <Navbar />
      <PageHero
        title="Madeira Canyon realtor services"
        subtitle="Everything you need to buy or sell a home in Madeira Canyon — Club Madeira to open Madeira — with Dr. Jan Duffy."
        image={hero}
      />
      <main className="pb-16 bg-[var(--mc-paper)]">
        <section className="container mx-auto px-4 max-w-5xl -mt-6 mb-14 relative z-10">
          <div className="bg-white border border-[var(--mc-stone)]/25 p-6 md:p-8 grid md:grid-cols-2 gap-6">
            <div>
              <p className="text-xs uppercase tracking-widest text-[var(--mc-copper-text)] font-semibold mb-1">
                Madeira Canyon median
              </p>
              <p className="font-display text-3xl text-[var(--mc-ink)]">
                {mc.medianPriceFormatted}
              </p>
              <p className="text-sm text-[var(--mc-ink-muted)]">
                {mc.yearOverYearChange} YoY · ~{mc.daysOnMarket} DOM
              </p>
            </div>
            <div>
              <p className="text-xs uppercase tracking-widest text-[var(--mc-copper-text)] font-semibold mb-1">
                Club Madeira band
              </p>
              <p className="font-display text-3xl text-[var(--mc-ink)]">
                {club.priceBand}
              </p>
              <p className="text-sm text-[var(--mc-ink-muted)]">
                Public summaries · {marketStats.lastUpdated}
              </p>
            </div>
          </div>
        </section>

        <section className="container mx-auto px-4 max-w-5xl mb-16">
          <h2 className="font-display text-3xl text-[var(--mc-ink)] mb-3">
            Services built only for Madeira Canyon
          </h2>
          <p className="text-[var(--mc-ink-muted)] mb-10 max-w-2xl">
            No valley-wide distraction. Every engagement starts with your
            street, HOA, and price pocket inside Madeira Canyon Homes.
          </p>
          <div className="grid md:grid-cols-2 gap-6">
            {services.map((s) => (
              <Link
                key={s.href}
                href={s.href}
                className="group border border-[var(--mc-stone)]/25 bg-white p-6 no-underline hover:border-[var(--mc-copper)] transition-colors"
              >
                <s.icon className="h-8 w-8 text-[var(--mc-copper-text)] mb-4" />
                <h3 className="font-display text-xl text-[var(--mc-ink)] mb-2 group-hover:text-[var(--mc-copper-text)]">
                  {s.title}
                </h3>
                <p className="text-[var(--mc-ink-muted)] text-sm leading-relaxed">
                  {s.body}
                </p>
              </Link>
            ))}
          </div>
        </section>

        <section className="container mx-auto px-4 max-w-5xl mb-16">
          <RealScoutListings />
        </section>

        <section className="container mx-auto px-4 max-w-3xl text-center mb-8">
          <h2 className="font-display text-3xl text-[var(--mc-ink)] mb-4">
            Ready for Madeira Canyon next steps?
          </h2>
          <p className="text-[var(--mc-ink-muted)] mb-6">
            Available Mon–Fri 9–6 · Sat 10–4 · Sunday/evenings by appointment
            for showings
          </p>
          <a
            href="tel:+17025001955"
            className="inline-flex items-center gap-2 bg-[var(--mc-copper)] text-[var(--mc-ink)] px-6 py-3 font-semibold no-underline"
          >
            <Phone className="h-5 w-5" />
            (702) 500-1955
          </a>
        </section>
        <div className="container mx-auto px-4 max-w-5xl">
          <MadeiraInternalLinks pathname="/services" />
        </div>
      </main>
      <Footer />
    </>
  );
}
