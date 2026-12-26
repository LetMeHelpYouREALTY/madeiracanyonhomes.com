import Navbar from "@/components/layouts/Navbar";
import Footer from "@/components/layouts/Footer";
import RealScoutListings from "@/components/realscout/RealScoutListings";
import Link from "next/link";
import { Phone, Shield, Eye, CheckCircle } from "lucide-react";
import type { Metadata } from "next";
import PageHero from "@/components/sections/PageHero";
import { getHero } from "@/lib/hero-images";
import { marketStats } from "@/lib/site-config";
import { REALSCOUT_SEARCH_URL } from "@/lib/realscout";
import MadeiraInternalLinks from "@/components/seo/MadeiraInternalLinks";

export const metadata: Metadata = {
  title:
    "Club at Madeira Canyon Luxury Homes for Sale | Henderson NV | Dr. Jan Duffy",
  description:
    "The Club at Madeira Canyon (Club Madeira) luxury homes for sale in Henderson NV — guard-gated estates, valley views, $900K–$1.3M+ public band. Call Dr. Jan Duffy (702) 500-1955.",
  keywords: [
    "Club at Madeira Canyon Homes for Sale",
    "Club Madeira luxury homes",
    "Madeira Canyon luxury homes for sale",
    "The Club at Madeira Canyon Henderson NV",
    "Club Madeira Homes Henderson NV",
    "guard gated Henderson luxury",
    "Club Madeira realtor",
  ],
  alternates: { canonical: "https://www.madeiracanyonhomes.com/luxury-homes" },
};

const luxurySchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Club Madeira Luxury Home Services",
  provider: {
    "@type": "RealEstateAgent",
    name: "Madeira Canyon | Homes by Dr Jan Duffy",
    telephone: "+17025001955",
  },
  areaServed: "Club Madeira, Madeira Canyon, Henderson NV 89044",
  serviceType: "Luxury Real Estate",
  priceRange: "$900,000+",
};

const highlights = [
  {
    icon: Shield,
    title: "Guard-gated Club Madeira",
    body: "The Club at Madeira Canyon — roughly 546 homes with roaming security and resort clubhouse access.",
  },
  {
    icon: Eye,
    title: "Valley and Strip night views",
    body: "Elevation and views drive premiums. We price view lots against same-elevation solds, not city medians.",
  },
  {
    icon: CheckCircle,
    title: "White-glove listing & tour flow",
    body: "Private showings, remodel storytelling, and buyer networks that already search Madeira Canyon Homes.",
  },
];

export default function LuxuryHomesPage() {
  const hero = getHero("luxuryClub");
  const mc = marketStats.madeiraCanyon;

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(luxurySchema) }}
      />
      <Navbar />
      <PageHero
        title="Club Madeira luxury homes"
        subtitle="Madeira Canyon luxury focus — The Club at Madeira Canyon estates, remodeled view homes, and private guidance from Dr. Jan Duffy."
        image={hero}
      />
      <main className="pb-16 bg-[var(--mc-paper)]">
        <section className="container mx-auto px-4 max-w-5xl -mt-6 mb-14 relative z-10">
          <div className="bg-white border border-[var(--mc-stone)]/25 p-6 md:p-8 grid md:grid-cols-3 gap-6">
            <div>
              <p className="text-xs uppercase tracking-widest text-[var(--mc-copper-text)] font-semibold mb-1">
                Madeira Canyon average sale
              </p>
              <p className="font-display text-3xl text-[var(--mc-ink)]">
                {mc.averageSaleFormatted}
              </p>
              <p className="text-sm text-[var(--mc-ink-muted)]">
                {mc.period} · {mc.source}
              </p>
            </div>
            <div>
              <p className="text-xs uppercase tracking-widest text-[var(--mc-copper-text)] font-semibold mb-1">
                Monthly medians
              </p>
              <p className="font-display text-2xl text-[var(--mc-ink)]">
                {mc.monthlyMedianRange}
              </p>
              <p className="text-sm text-[var(--mc-ink-muted)]">
                Ask for Club at Madeira Canyon sales by street
              </p>
            </div>
            <div className="flex flex-col justify-center">
              <a
                href={REALSCOUT_SEARCH_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex justify-center bg-[var(--mc-copper)] text-[var(--mc-ink)] px-5 py-3 font-semibold no-underline"
              >
                Search Club Madeira
              </a>
            </div>
          </div>
        </section>

        <section className="container mx-auto px-4 max-w-5xl mb-16">
          <h2 className="font-display text-3xl text-[var(--mc-ink)] mb-3">
            Why luxury buyers choose Madeira Canyon
          </h2>
          <p className="text-[var(--mc-ink-muted)] mb-10 max-w-2xl">
            This site is exclusively Madeira Canyon — not The Ridges, not
            Summerlin. Club Madeira is the luxury product inside this master
            plan.
          </p>
          <div className="grid md:grid-cols-3 gap-6">
            {highlights.map((h) => (
              <div
                key={h.title}
                className="border border-[var(--mc-stone)]/25 bg-white p-6"
              >
                <h.icon className="h-7 w-7 text-[var(--mc-copper-text)] mb-3" />
                <h3 className="font-display text-xl text-[var(--mc-ink)] mb-2">
                  {h.title}
                </h3>
                <p className="text-sm text-[var(--mc-ink-muted)] leading-relaxed">
                  {h.body}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className="container mx-auto px-4 max-w-5xl mb-16">
          <h2 className="font-display text-3xl text-[var(--mc-ink)] mb-4">
            Club Madeira homes for sale
          </h2>
          <RealScoutListings />
        </section>

        <section className="container mx-auto px-4 max-w-3xl text-center">
          <h2 className="font-display text-3xl text-[var(--mc-ink)] mb-3">
            List or tour a Club Madeira estate
          </h2>
          <p className="text-[var(--mc-ink-muted)] mb-6">
            Call (702) 500-1955 to list or tour a Club Madeira estate.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <a
              href="tel:+17025001955"
              className="inline-flex items-center gap-2 bg-[var(--mc-copper)] text-[var(--mc-ink)] px-6 py-3 font-semibold no-underline"
            >
              <Phone className="h-5 w-5" />
              (702) 500-1955
            </a>
            <Link
              href="/neighborhoods/club-madeira"
              className="inline-flex border border-[var(--mc-ink)] text-[var(--mc-ink)] px-6 py-3 font-semibold no-underline"
            >
              Club Madeira neighborhood guide
            </Link>
          </div>
        </section>
        <div className="container mx-auto px-4 max-w-5xl">
          <MadeiraInternalLinks pathname="/luxury-homes" />
        </div>
      </main>
      <Footer />
    </>
  );
}
