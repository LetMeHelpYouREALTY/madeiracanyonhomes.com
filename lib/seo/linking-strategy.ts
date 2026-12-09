/**
 * Madeira Canyon hub-and-spoke linking strategy (Dec 2026)
 *
 * GSC Links (2026-12-07): External links = 0. Internal = 264, with nav-equal
 * distribution (~22) across many URLs — equity is flat, not concentrated on
 * money pages. Strategy:
 * 1) Hub: /neighborhoods/madeira-canyon + / (homepage)
 * 2) Money spokes: /listings, /buyers, /sellers, /home-valuation, /club-madeira
 * 3) Compare spokes: /compare/* + non-Madeira neighborhood pages → funnel back
 * 4) Authority outbound citations (GEO): City of Henderson, CCSD, GLVAR MLS notes
 * 5) External acquisition (off-site): GBP, BHHS agent profile, directories — not
 *    inventable in code; tracked in outreach checklist below.
 */

export const SITE_ORIGIN = "https://www.madeiracanyonhomes.com";

export type SpokeLink = {
  href: string;
  label: string;
  /** Localized anchor text for SEO */
  anchor: string;
};

/** Primary hub pages that should receive the most contextual internal links */
export const madeiraHubs: SpokeLink[] = [
  {
    href: "/neighborhoods/madeira-canyon",
    label: "Madeira Canyon",
    anchor: "Madeira Canyon homes in Henderson NV",
  },
  {
    href: "/neighborhoods/club-madeira",
    label: "Club Madeira",
    anchor: "Club Madeira guard-gated homes",
  },
  {
    href: "/listings",
    label: "Listings",
    anchor: "Madeira Canyon Homes for Sale",
  },
  {
    href: "/buyers",
    label: "Buyers",
    anchor: "Buy a home in Madeira Canyon",
  },
  {
    href: "/sellers",
    label: "Sellers",
    anchor: "Sell your Madeira Canyon home",
  },
  {
    href: "/home-valuation",
    label: "Valuation",
    anchor: "Free Madeira Canyon home valuation",
  },
];

export const madeiraGuides: SpokeLink[] = [
  {
    href: "/guides/buying-madeira-canyon-homes",
    label: "Buying guide",
    anchor: "Guide to buying Madeira Canyon homes",
  },
  {
    href: "/guides/selling-madeira-canyon",
    label: "Selling guide",
    anchor: "Guide to selling in Madeira Canyon",
  },
  {
    href: "/guides/club-madeira-hoa",
    label: "Club Madeira HOA",
    anchor: "Club Madeira HOA rules and dues",
  },
  {
    href: "/guides/madeira-canyon-schools",
    label: "Schools",
    anchor: "Madeira Canyon school assignments",
  },
  {
    href: "/guides/henderson-relocation",
    label: "Relocation",
    anchor: "Relocate to Madeira Canyon Henderson",
  },
];

export const madeiraCompare: SpokeLink[] = [
  {
    href: "/compare/madeira-canyon-vs-anthem",
    label: "vs Anthem",
    anchor: "Madeira Canyon vs Anthem comparison",
  },
  {
    href: "/compare/madeira-canyon-vs-inspirada",
    label: "vs Inspirada",
    anchor: "Madeira Canyon vs Inspirada",
  },
  {
    href: "/compare/madeira-canyon-vs-cadence",
    label: "vs Cadence",
    anchor: "Madeira Canyon vs Cadence",
  },
];

/** Authority citations for GEO/AEO — outbound links search engines can trust */
export const authorityCitations = [
  {
    href: "https://www.cityofhenderson.com/",
    label: "City of Henderson",
    note: "Municipal parks, HOA map context, city services",
  },
  {
    href: "https://ccsd.net/",
    label: "Clark County School District",
    note: "Attendance zones by address — verify before buying",
  },
  {
    href: "https://lasvegasrealtor.com/",
    label: "Las Vegas REALTORS® (formerly GLVAR)",
    note: "Local REALTOR® association / MLS standards for Southern Nevada",
  },
] as const;

/**
 * Off-site link acquisition checklist (GSC External links = 0 as of 2026-12-07).
 * Execute outside the repo; code cannot mint backlinks.
 */
export const externalLinkOutreach = [
  "Google Business Profile: website = https://www.madeiracanyonhomes.com (www)",
  "BHHS Nevada Properties agent roster → MadeiraCanyonHomes.com",
  "NVAR / GLVAR member directory URL if available",
  "Henderson Chamber / local business citations with exact NAP",
  "Consistent NAP: Suite A, 2721 Bonaparte Ln, Henderson, NV 89044 · (702) 500-1955",
  "Social sameAs profiles (Facebook/Instagram/LinkedIn) pointing to www pages",
  "Guest or partner pages: Anthem Highlands community blogs citing Madeira Canyon Homes",
] as const;

/**
 * Google Search Console ops for generative AI (Dec 2026 Search Central).
 * Manual GSC/UI steps — not automatable in this repo.
 * @see https://developers.google.com/search/blog
 */
export const gscGenerativeAiChecklist = [
  "Verify Domain property + URL-prefix https://www.madeiracanyonhomes.com/",
  "Performance → Search appearance / generative AI features: monitor AI Overviews + AI Mode clicks, CTR, impression share",
  "Confirm Favorites button loads (footer) and platform property eligibility in GSC when available",
  "Track social/video platform content in GSC when YouTube/Instagram/TikTok/X URLs are claimed",
  "Search Analytics API: use branded-query + multimodal filters once API filters are enabled for this property",
  "Keep experience-first content (field notes, village CMAs, HOA specifics) — commodity 'top tips' underperforms in AI Mode",
] as const;

/** Related links for a page path — concentrates equity on Madeira money pages */
export function relatedLinksForPath(pathname: string): SpokeLink[] {
  const path = pathname.replace(/\/$/, "") || "/";
  const pool = [...madeiraHubs, ...madeiraGuides, ...madeiraCompare];
  const filtered = pool.filter((l) => l.href !== path);
  // Prefer hubs first for non-hub pages
  if (
    path.startsWith("/neighborhoods/") &&
    path !== "/neighborhoods/madeira-canyon" &&
    path !== "/neighborhoods/club-madeira"
  ) {
    return [
      madeiraHubs[0],
      madeiraHubs[1],
      madeiraHubs[2],
      madeiraCompare[0],
      madeiraGuides[0],
      madeiraHubs[3],
    ];
  }
  if (path.startsWith("/55-plus") || path.startsWith("/new-construction")) {
    return [
      madeiraHubs[0],
      madeiraHubs[3],
      madeiraHubs[4],
      madeiraGuides[4],
      madeiraHubs[2],
    ];
  }
  return filtered.slice(0, 6);
}
