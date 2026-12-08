import Navbar from "@/components/layouts/Navbar";
import Footer from "@/components/layouts/Footer";
import RealScoutListings from "@/components/realscout/RealScoutListings";
import PageHero from "@/components/sections/PageHero";
import MadeiraInternalLinks from "@/components/seo/MadeiraInternalLinks";
import SchemaScript from "@/components/SchemaScript";
import {
  generateFAQSchema,
  generateWebPageSchema,
  combineSchemas,
} from "@/lib/schema";
import { getHero, type HeroImageKey } from "@/lib/hero-images";
import Link from "next/link";
import { Phone } from "lucide-react";
import { officeInfo, marketStats } from "@/lib/site-config";

export type FunnelFaq = { question: string; answer: string };

export type MadeiraFunnelNeighborhoodProps = {
  name: string;
  slug: string;
  path: string;
  heroKey?: HeroImageKey;
  /** One-line contrast vs Madeira Canyon */
  contrast: string;
  whyMadeira: string[];
  faqs: FunnelFaq[];
};

/**
 * Converts non-Madeira neighborhood URLs into Madeira Canyon comparison funnels
 * while keeping the URL for existing GSC/internal link equity.
 */
export default function MadeiraFunnelNeighborhood({
  name,
  slug,
  path,
  heroKey = "madeiraCanyon",
  contrast,
  whyMadeira,
  faqs,
}: MadeiraFunnelNeighborhoodProps) {
  const hero = getHero(heroKey);
  const mc = marketStats.madeiraCanyon;
  const schemas = combineSchemas(
    generateWebPageSchema({
      name: `${name} vs Madeira Canyon Homes`,
      description: contrast,
      url: `https://www.madeiracanyonhomes.com${path}`,
    }),
    generateFAQSchema(faqs),
  );

  return (
    <>
      <SchemaScript schema={schemas} id={`${slug}-funnel-schema`} />
      <Navbar />
      <PageHero
        title={`${name} vs Madeira Canyon`}
        subtitle={`Considering ${name}? Compare lifestyle and pricing against Madeira Canyon Homes and Club Madeira in Henderson NV 89044.`}
        image={hero}
      />
      <main className="pb-16 bg-[var(--mc-paper)]">
        <article className="container mx-auto px-4 max-w-3xl mt-10">
          <p className="text-lg text-[var(--mc-ink-muted)] leading-relaxed mb-8">
            {contrast}
          </p>

          <h2 className="font-display text-3xl text-[var(--mc-ink)] mb-4">
            Why buyers still tour Madeira Canyon
          </h2>
          <ul className="space-y-3 mb-10">
            {whyMadeira.map((item) => (
              <li
                key={item}
                className="border-l-2 border-[var(--mc-copper)] pl-4 text-[var(--mc-ink-muted)]"
              >
                {item}
              </li>
            ))}
          </ul>

          <div className="grid sm:grid-cols-2 gap-4 mb-10 bg-white border border-[var(--mc-stone)]/25 p-6">
            <div>
              <p className="text-xs uppercase tracking-widest text-[var(--mc-copper)] font-semibold">
                Madeira Canyon median
              </p>
              <p className="font-display text-3xl text-[var(--mc-ink)]">
                {mc.medianPriceFormatted}
              </p>
              <p className="text-sm text-[var(--mc-ink-muted)]">
                {mc.priceBand} · public summaries
              </p>
            </div>
            <div className="flex flex-col justify-center gap-2">
              <Link
                href="/neighborhoods/madeira-canyon"
                className="inline-flex justify-center bg-[var(--mc-copper)] text-[var(--mc-ink)] px-4 py-3 font-semibold no-underline"
              >
                Madeira Canyon guide
              </Link>
              <Link
                href="/compare"
                className="inline-flex justify-center border border-[var(--mc-ink)] text-[var(--mc-ink)] px-4 py-3 font-semibold no-underline"
              >
                All comparisons
              </Link>
            </div>
          </div>

          <h2 className="font-display text-2xl text-[var(--mc-ink)] mb-4">
            {name} and Madeira Canyon FAQ
          </h2>
          <div className="space-y-4 mb-10">
            {faqs.map((faq) => (
              <div
                key={faq.question}
                className="border border-[var(--mc-stone)]/25 bg-white p-5"
              >
                <h3 className="font-semibold text-[var(--mc-ink)] mb-2">
                  {faq.question}
                </h3>
                <p className="text-sm text-[var(--mc-ink-muted)] leading-relaxed">
                  {faq.answer}
                </p>
              </div>
            ))}
          </div>

          <RealScoutListings />

          <MadeiraInternalLinks
            pathname={path}
            title={`Next steps if you started on ${name}`}
          />

          <div className="text-center mt-10">
            <p className="text-sm text-[var(--mc-ink-muted)] mb-3">
              {officeInfo.address.full}
            </p>
            <a
              href="tel:+17025001955"
              className="inline-flex items-center gap-2 bg-[var(--mc-ink)] text-white px-6 py-3 font-semibold no-underline"
            >
              <Phone className="h-5 w-5" />
              Tour Madeira Canyon · (702) 500-1955
            </a>
          </div>
        </article>
      </main>
      <Footer />
    </>
  );
}
