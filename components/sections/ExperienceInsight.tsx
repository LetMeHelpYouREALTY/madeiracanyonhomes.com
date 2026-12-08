import Link from "next/link";

/**
 * Non-commodity, first-hand Madeira Canyon insight block.
 * Aligns with Google's Dec 2026 AI Search guidance: unique expertise /
 * experience beats generic "top tips" commodity copy for AI Overviews & AI Mode.
 * @see https://developers.google.com/search/docs/fundamentals/ai-optimization-guide
 */
export default function ExperienceInsight() {
  return (
    <section
      className="py-20 md:py-28 bg-[var(--mc-ink)] text-white"
      aria-labelledby="experience-insight-heading"
    >
      <div className="container mx-auto px-4 max-w-3xl">
        <p className="text-sm uppercase tracking-[0.2em] text-[var(--mc-champagne)] mb-3 font-semibold">
          Field notes from Madeira Canyon
        </p>
        <h2
          id="experience-insight-heading"
          className="font-display text-3xl md:text-5xl mb-6 leading-tight"
        >
          What I check before I write an offer on Club Madeira
        </h2>
        <div className="space-y-5 text-lg text-white/85 leading-relaxed">
          <p>
            On a Club Madeira tour I start with the lot orientation and view
            corridor — not the listing photos. Two homes with the same plan can
            price differently once you stand on the back patio and see whether
            the Strip lights clear the ridge or stop at a neighbor&apos;s second
            story.
          </p>
          <p>
            Next I pull the HOA package early. Club Madeira and open Madeira
            streets do not share the same rules, dues, or rental language. I
            flag age, lease, and exterior rules before you spend inspection
            money.
          </p>
          <p>
            Pricing is village-first. I compare against the closest sold street
            in the same pocket of 89044 — Videiras vs Club Madeira vs non-gated
            Madeira — instead of a Henderson city median that washes out
            elevation and updates.
          </p>
        </div>
        <p className="mt-8 text-sm text-white/60">
          — Dr. Jan Duffy, REALTOR® · Madeira Canyon | Homes by Dr Jan Duffy
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link
            href="/neighborhoods/club-madeira"
            className="inline-flex bg-[var(--mc-copper)] text-[var(--mc-ink)] px-5 py-3 font-semibold no-underline"
          >
            Club Madeira guide
          </Link>
          <Link
            href="/home-valuation"
            className="inline-flex border border-white/40 text-white px-5 py-3 font-semibold no-underline hover:bg-white/10"
          >
            Request a village CMA
          </Link>
        </div>
      </div>
    </section>
  );
}
