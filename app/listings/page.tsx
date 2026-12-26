import Navbar from "@/components/layouts/Navbar";
import Footer from "@/components/layouts/Footer";
import Link from "next/link";
import { Phone } from "lucide-react";
import type { Metadata } from "next";
import RealScoutListings from "@/components/realscout/RealScoutListings";
import PageHero from "@/components/sections/PageHero";
import { getHero } from "@/lib/hero-images";
import { marketStats } from "@/lib/site-config";
import { REALSCOUT_SEARCH_URL } from "@/lib/realscout";
import MadeiraInternalLinks from "@/components/seo/MadeiraInternalLinks";

export const metadata: Metadata = {
  title:
    "Madeira Canyon Homes for Sale | Club at Madeira Canyon Listings | Dr. Jan Duffy",
  description:
    "Search Madeira Canyon Homes for sale and Club at Madeira Canyon (Club Madeira) listings in Henderson NV 89044. Live MLS via RealScout. Call (702) 500-1955.",
  keywords: [
    "Madeira Canyon Homes for Sale",
    "Madeira Canyon Homes Henderson NV",
    "Club at Madeira Canyon Homes for Sale",
    "Club at Madeira Canyon for sale",
    "Club Madeira homes for sale",
    "Club Madeira Homes Henderson NV",
    "Madeira Canyon listings",
    "Henderson 89044 homes for sale",
  ],
  alternates: { canonical: "https://www.madeiracanyonhomes.com/listings" },
};

const listingsSchema = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  name: "Madeira Canyon Homes for Sale",
  alternateName: [
    "Club at Madeira Canyon Homes for Sale",
    "Club Madeira Homes Henderson NV",
    "Madeira Canyon Homes Henderson NV",
  ],
  description:
    "Current Madeira Canyon and The Club at Madeira Canyon (Club Madeira) homes for sale in Henderson, NV",
  provider: {
    "@type": "RealEstateAgent",
    name: "Madeira Canyon | Homes by Dr Jan Duffy",
    telephone: "+17025001955",
  },
  areaServed:
    "Madeira Canyon, Club Madeira, The Club at Madeira Canyon, Henderson NV 89044",
};

export default function ListingsPage() {
  const hero = getHero("modern");
  const mc = marketStats.madeiraCanyon;

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(listingsSchema) }}
      />
      <Navbar />
      <PageHero
        title="Madeira Canyon Homes for Sale"
        subtitle={`Live Madeira Canyon and Club at Madeira Canyon (Club Madeira) listings in Henderson NV — average sale ${mc.averageSaleFormatted} over the last 12 months. Filter by bed, bath, and village.`}
        image={hero}
      />
      <main className="pb-16 bg-[var(--mc-paper)]">
        <section className="container mx-auto px-4 max-w-5xl -mt-6 mb-10 relative z-10">
          <div className="bg-white border border-[var(--mc-stone)]/25 p-6 flex flex-col sm:flex-row gap-4 sm:items-center sm:justify-between">
            <p className="text-[var(--mc-ink-muted)] text-sm">
              IDX/MLS results for Madeira Canyon Homes. Attribution and
              disclaimers appear with each widget.
            </p>
            <a
              href={REALSCOUT_SEARCH_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex justify-center bg-[var(--mc-copper)] text-[var(--mc-ink)] px-5 py-3 font-semibold no-underline whitespace-nowrap"
            >
              Open full search
            </a>
          </div>
        </section>

        <section className="container mx-auto px-4 max-w-6xl mb-14">
          <h2 className="font-display text-3xl text-[var(--mc-ink)] mb-6">
            Current Madeira Canyon listings
          </h2>
          <RealScoutListings />
        </section>

        <section className="container mx-auto px-4 max-w-3xl text-center">
          <h2 className="font-display text-2xl text-[var(--mc-ink)] mb-3">
            Want a private Club Madeira tour?
          </h2>
          <p className="text-[var(--mc-ink-muted)] mb-6">
            Call (702) 500-1955 to schedule a private Club Madeira tour.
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
              href="/buyers"
              className="inline-flex border border-[var(--mc-ink)] text-[var(--mc-ink)] px-6 py-3 font-semibold no-underline"
            >
              Buyer guide
            </Link>
          </div>
        </section>
        <div className="container mx-auto px-4 max-w-5xl">
          <MadeiraInternalLinks pathname="/listings" />
        </div>
      </main>
      <Footer />
    </>
  );
}
