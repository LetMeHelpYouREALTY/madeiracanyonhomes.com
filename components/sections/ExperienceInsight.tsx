import Link from "next/link";
import { displayMonthYear, lastModifiedForPath } from "@/lib/seo/page-dates";

export type ExperienceInsightProps = {
  eyebrow?: string;
  heading: string;
  paragraphs: string[];
  primaryHref?: string;
  primaryLabel?: string;
  secondaryHref?: string;
  secondaryLabel?: string;
  /** Route path for dateModified (e.g. /neighborhoods/club-madeira) */
  path?: string;
  dateModified?: string;
  variant?: "dark" | "light";
};

/**
 * Non-commodity, first-hand Madeira Canyon insight block.
 * Aligns with Google's Dec 2026 AI Search guidance: unique expertise /
 * experience beats generic "top tips" commodity copy for AI Overviews & AI Mode.
 * @see https://developers.google.com/search/blog/2026/12/the-ai-search-conversation
 */
export default function ExperienceInsight({
  eyebrow = "Field notes from Madeira Canyon",
  heading,
  paragraphs,
  primaryHref = "/neighborhoods/club-madeira",
  primaryLabel = "Club Madeira guide",
  secondaryHref = "/home-valuation",
  secondaryLabel = "Request a village CMA",
  path = "/",
  dateModified,
  variant = "dark",
}: ExperienceInsightProps) {
  const iso = dateModified || lastModifiedForPath(path);
  const isDark = variant === "dark";

  return (
    <section
      className={
        isDark
          ? "py-20 md:py-28 bg-[var(--mc-ink)] text-white"
          : "py-16 md:py-20 bg-[var(--mc-sand)] text-[var(--mc-ink)]"
      }
      aria-labelledby="experience-insight-heading"
    >
      <div className="container mx-auto px-4 max-w-3xl">
        <p
          className={
            isDark
              ? "text-sm uppercase tracking-[0.2em] text-[var(--mc-champagne)] mb-3 font-semibold"
              : "text-sm uppercase tracking-[0.2em] text-[var(--mc-copper-text)] mb-3 font-semibold"
          }
        >
          {eyebrow}
        </p>
        <h2
          id="experience-insight-heading"
          className="font-display text-3xl md:text-5xl mb-6 leading-tight"
        >
          {heading}
        </h2>
        <div
          className={
            isDark
              ? "space-y-5 text-lg text-white/85 leading-relaxed"
              : "space-y-5 text-lg text-[var(--mc-ink)]/85 leading-relaxed"
          }
        >
          {paragraphs.map((p) => (
            <p key={p.slice(0, 48)}>{p}</p>
          ))}
        </div>
        <p
          className={
            isDark
              ? "mt-8 text-sm text-white/60"
              : "mt-8 text-sm text-[var(--mc-ink)]/60"
          }
        >
          —{" "}
          <a
            href="/about"
            className={
              isDark
                ? "text-[var(--mc-champagne)] underline-offset-2 hover:underline"
                : "text-[var(--mc-copper-text)] underline-offset-2 hover:underline"
            }
          >
            Dr. Jan Duffy
          </a>
          , REALTOR® · Madeira Canyon | Homes by Dr Jan Duffy
          {iso ? ` · Updated ${displayMonthYear(iso)}` : ""}
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link
            href={primaryHref}
            className={
              isDark
                ? "inline-flex bg-[var(--mc-copper)] text-[var(--mc-ink)] px-5 py-3 font-semibold no-underline"
                : "inline-flex bg-[var(--mc-ink)] text-white px-5 py-3 font-semibold no-underline"
            }
          >
            {primaryLabel}
          </Link>
          <Link
            href={secondaryHref}
            className={
              isDark
                ? "inline-flex border border-white/40 text-white px-5 py-3 font-semibold no-underline hover:bg-white/10"
                : "inline-flex border border-[var(--mc-ink)]/30 text-[var(--mc-ink)] px-5 py-3 font-semibold no-underline hover:bg-white/40"
            }
          >
            {secondaryLabel}
          </Link>
        </div>
      </div>
    </section>
  );
}

export const clubMadeiraOfferNotes: ExperienceInsightProps = {
  path: "/neighborhoods/club-madeira",
  heading: "What I check before I write an offer on Club Madeira",
  paragraphs: [
    "On a Club Madeira tour I start with the lot orientation and view corridor — not the listing photos. Two homes with the same plan can price differently once you stand on the back patio and see whether the Strip lights clear the ridge or stop at a neighbor's second story.",
    "Next I pull the HOA package early. Club Madeira and open Madeira streets do not share the same rules, dues, or rental language. I flag age, lease, and exterior rules before you spend inspection money.",
    "Pricing is village-first. I compare against the closest sold street in the same pocket of 89044 — Videiras vs Club Madeira vs non-gated Madeira — instead of a Henderson city median that washes out elevation and updates.",
  ],
  primaryHref: "/guides/club-madeira-hoa",
  primaryLabel: "Club Madeira HOA guide",
  secondaryHref: "/home-valuation",
  secondaryLabel: "Request a village CMA",
};

export const madeiraVsAnthemNotes: ExperienceInsightProps = {
  path: "/compare/madeira-canyon-vs-anthem",
  variant: "light",
  heading: "How I tour Madeira Canyon vs Anthem on the same trip",
  paragraphs: [
    "I keep bed/bath and budget filters identical, then drive both corridors the same afternoon. Madeira Canyon sits in the southern foothills of Henderson ZIP 89044; Anthem is the broader master-planned area next door. Elevation, gate status, and HOA packages change the offer math more than a valley-wide median.",
    "For families comparing amenity access, I separate Club Madeira's resort clubhouse package from open Madeira streets and from Anthem Highlands pockets. Same square footage can mean a different lifestyle once dues and gate convenience are on the table.",
  ],
  primaryHref: "/neighborhoods/madeira-canyon",
  primaryLabel: "Madeira Canyon guide",
  secondaryHref: "/listings",
  secondaryLabel: "Search current listings",
};

export const schoolsFieldNotes: ExperienceInsightProps = {
  path: "/guides/madeira-canyon-schools",
  variant: "light",
  eyebrow: "Field notes · schools by address",
  heading: "What I verify on Madeira Canyon school zones before you tour",
  paragraphs: [
    "Clark County School District assigns schools by address, not by community name. I check the specific street against CCSD's current zoning search before we lock a short list — Wallin Elementary, Del E. Webb Middle, and Liberty High appear for many Madeira Canyon addresses on the 2026-27 map, but enclaves can differ.",
    "I also note commute minutes at drop-off time and whether middle/high school boundaries line up with your target streets. Do not rely on a listing's school blurbs alone.",
  ],
  primaryHref: "/guides/madeira-canyon-schools",
  primaryLabel: "Schools guide details",
  secondaryHref: "/contact",
  secondaryLabel: "Ask about a specific address",
};
