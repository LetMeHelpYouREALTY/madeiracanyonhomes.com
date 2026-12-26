import type { Metadata } from "next";
import Navbar from "@/components/layouts/Navbar";
import RealScoutListings from "@/components/realscout/RealScoutListings";
import WhyChooseUs from "@/components/sections/WhyChooseUs";
import ExperienceInsight, {
  clubMadeiraOfferNotes,
} from "@/components/sections/ExperienceInsight";
import ReviewsSection from "@/components/sections/ReviewsSection";
import FAQSection from "@/components/sections/FAQSection";
import Footer from "@/components/layouts/Footer";
import Image from "next/image";
import Link from "next/link";
import { Phone, ArrowRight } from "lucide-react";
import { getDomainConfig } from "@/lib/domain-config";
import { madeiraCanyonHomeFaqs } from "@/lib/madeira-canyon-home-faqs";
import { generateImageObjectSchema, getHero } from "@/lib/hero-images";
import { marketStats, siteConfig } from "@/lib/site-config";
import CalendlyButton from "@/components/calendly/CalendlyButton";
import RealScoutHeroSearch from "@/components/realscout/RealScoutHeroSearch";
import MadeiraInternalLinks from "@/components/seo/MadeiraInternalLinks";
import { getDrJanPhotoUrl } from "@/lib/agent-photo";
import { REALSCOUT_SEARCH_URL } from "@/lib/realscout";

export const metadata: Metadata = {
  title:
    "Madeira Canyon Homes for Sale | Club at Madeira Canyon | Henderson NV",
  description:
    "Madeira Canyon Homes for sale in Henderson NV — Club Madeira (The Club at Madeira Canyon), Videiras, and open Madeira near Las Vegas. Dr. Jan Duffy (702) 500-1955.",
  alternates: {
    canonical: siteConfig.url,
  },
  keywords: siteConfig.keywords,
};

export default async function Home() {
  // This host is Madeira Canyon–only — never mix other DOMAIN_CONFIGS into the homepage.
  const config = getDomainConfig("www.madeiracanyonhomes.com");
  const homeHero = getHero("madeiraCanyon");
  const buyHero = getHero("madeiraCanyonBuy");
  const sellHero = getHero("madeiraCanyonSell");
  const clubHero = getHero("clubMadeiraClubhouse");
  const faqs = madeiraCanyonHomeFaqs;
  const mc = marketStats.madeiraCanyon;

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <Navbar />
      <main>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(generateImageObjectSchema(homeHero)),
          }}
        />

        <section className="relative min-h-[78vh] md:min-h-[88vh] flex items-end overflow-hidden text-white pt-20">
          <Image
            src={homeHero.src}
            alt={homeHero.alt}
            title={homeHero.caption}
            fill
            priority
            fetchPriority="high"
            quality={70}
            // Static LCP frame — no scale/drift until after paint (was ~4s render delay)
            className="object-cover object-center"
            sizes="100vw"
          />
          <div
            className="absolute inset-0 bg-gradient-to-t from-[var(--mc-ink)] via-[var(--mc-ink)]/55 to-[var(--mc-ink)]/15"
            aria-hidden="true"
          />
          <div className="relative z-10 w-full px-4 pb-16 md:pb-24 pt-28">
            <div className="container mx-auto max-w-5xl">
              <div className="mb-6 flex items-center gap-4 motion-safe:animate-[fadeUp_0.8s_ease-out]">
                <Image
                  src={getDrJanPhotoUrl({ variant: "hero" })}
                  alt="Dr. Jan Duffy, REALTOR® — Madeira Canyon | Homes by Dr Jan Duffy"
                  width={88}
                  height={88}
                  className="h-16 w-16 md:h-20 md:w-20 rounded-sm object-cover ring-1 ring-white/30"
                  sizes="80px"
                />
                <div>
                  <p className="font-display text-lg md:text-xl tracking-wide text-[var(--mc-champagne)]">
                    {siteConfig.brandLine}
                  </p>
                  <p className="text-sm text-white/70">
                    Madeira Canyon · Henderson, NV
                  </p>
                </div>
              </div>

              <h1 className="font-display text-5xl md:text-6xl lg:text-7xl font-semibold leading-[1.05] mb-5 max-w-4xl motion-safe:animate-[fadeUp_0.9s_ease-out]">
                {config.heroHeadline}
              </h1>
              <p className="text-lg md:text-xl text-white/85 mb-8 max-w-2xl leading-relaxed motion-safe:animate-[fadeUp_1s_ease-out]">
                {config.heroSubheadline}
              </p>

              <div className="mb-8 max-w-xl motion-safe:animate-[fadeUp_1.1s_ease-out]">
                <RealScoutHeroSearch agentEncodedId={config.realscoutAgentId} />
              </div>

              <div className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-center motion-safe:animate-[fadeUp_1.2s_ease-out]">
                <a
                  href={REALSCOUT_SEARCH_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center bg-[var(--mc-copper)] text-[var(--mc-ink)] px-7 py-3.5 font-semibold tracking-wide hover:bg-[var(--mc-champagne)] transition-colors no-underline"
                >
                  Search Madeira Canyon Homes
                </a>
                <a
                  href="tel:+17025001955"
                  className="inline-flex items-center justify-center border border-white/50 text-white px-7 py-3.5 font-semibold hover:bg-white/10 transition-colors no-underline"
                >
                  <Phone className="h-5 w-5 mr-2" aria-hidden="true" />
                  Call (702) 500-1955
                </a>
              </div>
            </div>
          </div>
        </section>

        <div className="bg-[var(--mc-ink)] text-[var(--mc-stone)] text-xs px-4 py-2">
          <div className="container mx-auto max-w-5xl">
            <p>
              Illustrative brand imagery inspired by Madeira Canyon luxury
              living ·{" "}
              <Link
                href="/photo-credits"
                className="text-[var(--mc-champagne)] hover:text-white no-underline"
              >
                Credits
              </Link>
            </p>
          </div>
        </div>

        <RealScoutListings />

        <section className="bg-[var(--mc-paper)] py-20 md:py-28">
          <div className="container mx-auto px-4 max-w-6xl">
            <p className="text-sm uppercase tracking-[0.2em] text-[var(--mc-copper-text)] mb-3 font-semibold">
              Madeira Canyon realtor services
            </p>
            <h2 className="font-display text-4xl md:text-5xl text-[var(--mc-ink)] mb-4 max-w-3xl">
              Everything you need to buy or sell a home in Madeira Canyon
            </h2>
            <p className="text-lg text-[var(--mc-ink-muted)] mb-14 max-w-2xl">
              Street-level pricing, Club Madeira HOA packages, Videiras solds,
              and offer strategy — not a valley-wide generic listing pitch.
            </p>

            <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
              <article className="group">
                <div className="relative aspect-[16/10] overflow-hidden mb-6">
                  <Image
                    src={buyHero.src}
                    alt={buyHero.alt}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                </div>
                <h3 className="font-display text-2xl md:text-3xl text-[var(--mc-ink)] mb-3">
                  Buy a home in Madeira Canyon
                </h3>
                <p className="text-[var(--mc-ink-muted)] mb-5 leading-relaxed">
                  Tour Club Madeira, Videiras, and open Madeira streets with
                  elevation, square footage, and HOA rules matched before you
                  write. Pre-approval, private showings, and offer timing for
                  ZIP 89044.
                </p>
                <Link
                  href="/buyers"
                  className="inline-flex items-center gap-2 text-[var(--mc-copper-text)] font-semibold no-underline hover:text-[var(--mc-ink)]"
                >
                  Madeira Canyon buyer guide
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </article>

              <article className="group">
                <div className="relative aspect-[16/10] overflow-hidden mb-6">
                  <Image
                    src={sellHero.src}
                    alt={sellHero.alt}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                </div>
                <h3 className="font-display text-2xl md:text-3xl text-[var(--mc-ink)] mb-3">
                  Sell your Madeira Canyon home
                </h3>
                <p className="text-[var(--mc-ink-muted)] mb-5 leading-relaxed">
                  Price against your village solds — not a Henderson average.
                  Staging for patio and views, early HOA packages, and MLS
                  marketing that reaches Madeira Canyon shoppers first.
                </p>
                <Link
                  href="/sellers"
                  className="inline-flex items-center gap-2 text-[var(--mc-copper-text)] font-semibold no-underline hover:text-[var(--mc-ink)]"
                >
                  Madeira Canyon seller guide
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </article>
            </div>
          </div>
        </section>

        <section className="relative py-24 md:py-32 text-white overflow-hidden">
          <Image
            src={clubHero.src}
            alt={clubHero.alt}
            fill
            className="object-cover"
            sizes="100vw"
          />
          <div
            className="absolute inset-0 bg-[var(--mc-ink)]/75"
            aria-hidden="true"
          />
          <div className="relative z-10 container mx-auto px-4 max-w-4xl">
            <p className="text-sm uppercase tracking-[0.2em] text-[var(--mc-champagne)] mb-3 font-semibold">
              Club Madeira Homes
            </p>
            <h2 className="font-display text-4xl md:text-5xl mb-5">
              The Club at Madeira Canyon — gated resort living inside Madeira
            </h2>
            <p className="text-lg text-white/85 mb-8 max-w-2xl leading-relaxed">
              A guard-gated village inside Madeira Canyon with its own
              clubhouse, pool and valley night views, and its own homeowners
              association. Ask for Club sales on your street before you price
              or write an offer.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link
                href="/neighborhoods/club-madeira"
                className="inline-flex items-center bg-white text-[var(--mc-ink)] px-6 py-3 font-semibold no-underline hover:bg-[var(--mc-champagne)] transition-colors"
              >
                Club Madeira homes guide
              </Link>
              <Link
                href="/guides/club-madeira-hoa"
                className="inline-flex items-center border border-white/40 text-white px-6 py-3 font-semibold no-underline hover:bg-white/10 transition-colors"
              >
                Club Madeira HOA FAQ
              </Link>
            </div>
          </div>
        </section>

        <section className="py-20 md:py-24 bg-[var(--mc-ink)] text-white">
          <div className="container mx-auto px-4 max-w-5xl">
            <h2 className="font-display text-3xl md:text-4xl mb-3 text-center">
              Madeira Canyon real estate market snapshot
            </h2>
            <p className="text-center text-white/60 mb-12 text-sm">
              {mc.period} · Source: {mc.source}
            </p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {[
                {
                  value: String(mc.salesLast12Months),
                  label: "Homes sold",
                  sub: "12 months",
                },
                {
                  value: mc.averageSaleFormatted,
                  label: "Average sale price",
                  sub: "12 months",
                },
                {
                  value: `~${mc.daysOnMarket}`,
                  label: "Days on market",
                  sub: "12-month average",
                },
                {
                  value: `$${mc.pricePerSqFt}`,
                  label: "Price per sq ft",
                  sub: "12-month average",
                },
              ].map(({ value, label, sub }) => (
                <div key={label} className="text-center">
                  <div className="font-display text-3xl md:text-4xl text-[var(--mc-champagne)] mb-2">
                    {value}
                  </div>
                  <div className="text-sm text-white/80">{label}</div>
                  <div className="text-xs text-white/50 mt-1">{sub}</div>
                </div>
              ))}
            </div>
            <p className="text-center text-white/70 text-sm max-w-3xl mx-auto mt-10">
              Madeira Canyon had{" "}
              {marketStats.madeiraCanyonRechat.activeListings} homes listed for
              sale in {marketStats.madeiraCanyonRechat.period} (
              {marketStats.madeiraCanyonRechat.activeListingsYearAgo} a year
              earlier) and {marketStats.madeiraCanyonRechat.salesLast12Months}{" "}
              sales over the 12 months ending then. Source:{" "}
              {marketStats.madeiraCanyonRechat.source},{" "}
              {marketStats.madeiraCanyonRechat.period}.
            </p>
            <div className="text-center mt-10">
              <Link
                href="/home-valuation"
                className="inline-flex items-center gap-2 text-[var(--mc-champagne)] font-semibold no-underline hover:text-white"
              >
                Request a Madeira Canyon CMA
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </section>

        <section className="bg-[var(--mc-paper)] py-20 md:py-24">
          <div className="container mx-auto px-4 max-w-5xl">
            <p className="text-sm uppercase tracking-[0.2em] text-[var(--mc-copper-text)] mb-3 font-semibold">
              Madeira Canyon Park
            </p>
            <h2 className="font-display text-3xl md:text-4xl text-[var(--mc-ink)] mb-4 max-w-3xl">
              The city park at the center of Madeira Canyon
            </h2>
            <p className="text-lg text-[var(--mc-ink-muted)] mb-10 max-w-3xl leading-relaxed">
              Madeira Canyon Park sits at 2390 Democracy Drive, Henderson, NV
              89044, beside Wallin Elementary School. The City of Henderson
              runs it, and it is open daily from 6 a.m. to 10 p.m.
            </p>
            <ul className="grid sm:grid-cols-2 md:grid-cols-3 gap-x-8 gap-y-3 text-[var(--mc-ink)]">
              {[
                "Ball field and multi-purpose fields",
                "Tennis and basketball courts",
                "Splash pad and playground",
                "Walking course and trails",
                "Picnic shelters and barbecues",
                "Open grass area and restrooms",
              ].map((item) => (
                <li key={item} className="border-l-2 border-[var(--mc-copper)] pl-3">
                  {item}
                </li>
              ))}
            </ul>
            <p className="text-sm text-[var(--mc-ink-muted)] mt-8">
              Source: City of Henderson, Madeira Canyon Park listing, read
              December 2026. Picnic shelters can be reserved through the city.
            </p>
          </div>
        </section>

        <ExperienceInsight {...clubMadeiraOfferNotes} path="/" />
        <WhyChooseUs />
        <ReviewsSection
          title="Madeira Canyon client reviews"
          subtitle="Verified Google reviews for Madeira Canyon | Homes by Dr Jan Duffy — Club Madeira, Videiras, and open Madeira."
        />

        <FAQSection
          faqs={faqs}
          title="Madeira Canyon Homes FAQ"
          subtitle="Straight answers on villages, gates, parks, and how to buy or sell in ZIP 89044"
        />

        <div className="container mx-auto px-4 max-w-5xl">
          <MadeiraInternalLinks pathname="/" title="Madeira Canyon hub links" />
        </div>

        <section className="py-20 md:py-24 bg-[var(--mc-copper)] text-[var(--mc-ink)]">
          <div className="container mx-auto px-4 text-center max-w-3xl">
            <h2 className="font-display text-3xl md:text-5xl mb-4">
              {config.ctaHeadline}
            </h2>
            <p className="text-lg mb-8 text-[var(--mc-ink)]/80">
              {config.ctaSubheadline}
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <a
                href="tel:+17025001955"
                className="inline-flex items-center justify-center bg-[var(--mc-ink)] text-white px-8 py-4 font-semibold no-underline hover:bg-black transition-colors"
              >
                <Phone className="h-5 w-5 mr-2" aria-hidden="true" />
                Call (702) 500-1955
              </a>
              <CalendlyButton
                url="showing"
                text="Book a Madeira Canyon showing"
                className="inline-block bg-white text-[var(--mc-ink)] px-8 py-4 font-semibold transition-colors hover:bg-[var(--mc-champagne)]"
              />
            </div>
            <p className="mt-6 text-sm text-[var(--mc-ink)]/70">
              Dr. Jan Duffy, REALTOR® · Madeira Canyon | Homes by Dr Jan Duffy
            </p>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
