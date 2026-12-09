/**
 * Madeira Canyon hub-and-spoke linking strategy (Dec 2026)
 *
 * GSC Links (2026-12-08): External links = 0. Internal = 264, with nav-equal
 * distribution (~22) across many URLs — equity is flat, not concentrated on
 * money pages.
 *
 * GSC Crawl stats (2026-12-08, ~90 days):
 * - 363 total crawl requests; only ~35 days with any crawl
 * - Purpose: ~98% Refresh / ~2% Discovery (~7 discovery hits) — Google rarely
 *   finds new URLs without external links or fresh sitemap signals
 * - File mix: ~58% JS / ~11% HTML (~39 HTML fetches) — page discovery is thin
 * - Hosts: www healthy; apex + mta-sts also hit (301s expected for apex)
 * - Responses: ~93% 200 / ~5% 301 / ~2.5% 404
 *
 * Strategy:
 * 1) Hub: /neighborhoods/madeira-canyon + / (homepage) + /resources (citation kit)
 * 2) Money spokes: /listings, /buyers, /sellers, /home-valuation, /club-madeira
 * 3) Compare spokes: /compare/* + non-Madeira neighborhood pages → funnel back
 * 4) Authority outbound citations (GEO): City of Henderson, CCSD, Las Vegas REALTORS®
 * 5) External acquisition (off-site): GBP, BHHS, directories — checklist below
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
    anchor: "Club at Madeira Canyon homes for sale",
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

/** Linkable assets partners / directories should cite (preferred backlink targets) */
export const preferredBacklinkTargets: SpokeLink[] = [
  {
    href: "/",
    label: "Homepage",
    anchor: "Madeira Canyon Homes by Dr Jan Duffy",
  },
  {
    href: "/neighborhoods/madeira-canyon",
    label: "Madeira Canyon guide",
    anchor: "Madeira Canyon homes for sale Henderson NV",
  },
  {
    href: "/google-business",
    label: "GBP hub",
    anchor: "Dr Jan Duffy Madeira Canyon real estate",
  },
  {
    href: "/resources",
    label: "Resources / citation kit",
    anchor: "Madeira Canyon Homes media and citation kit",
  },
  {
    href: "/about",
    label: "About",
    anchor: "Dr Jan Duffy REALTOR Henderson NV",
  },
];

/** Exact NAP for citation partners — must match GBP */
export const citationNap = {
  name: "Madeira Canyon | Homes by Dr Jan Duffy",
  streetAddress: "Suite A, 2721 Bonaparte Ln",
  addressLocality: "Henderson",
  addressRegion: "NV",
  postalCode: "89044",
  telephoneDisplay: "(702) 500-1955",
  telephoneE164: "+17025001955",
  email: "DrDuffy@MadeiraCanyonHomes.com",
  website: SITE_ORIGIN,
} as const;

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
 * Off-site link acquisition checklist (GSC External links = 0 as of 2026-12-08).
 * Crawl Discovery ~2% until external links and fresh citations exist.
 * Execute outside the repo; code cannot mint backlinks.
 */
export const externalLinkOutreach = [
  {
    tier: 1 as const,
    action: "Google Business Profile website URL",
    detail: `Set website to ${SITE_ORIGIN} (www). Keep NAP identical to citationNap.`,
  },
  {
    tier: 1 as const,
    action: "Apple Business Connect + Bing Places",
    detail: "Same NAP + website; claim and verify both profiles.",
  },
  {
    tier: 1 as const,
    action: "BHHS Nevada Properties agent roster",
    detail: "Agent profile / office site links to MadeiraCanyonHomes.com www.",
  },
  {
    tier: 2 as const,
    action: "NVAR / Las Vegas REALTORS® member directory",
    detail:
      "Member URL + website field → preferredBacklinkTargets homepage or /about.",
  },
  {
    tier: 2 as const,
    action: "Henderson Chamber of Commerce",
    detail:
      "Member directory citation with exact NAP + do-follow website when available.",
  },
  {
    tier: 2 as const,
    action: "Realtor.com / Zillow / Homes.com profiles",
    detail:
      "Website / custom link fields → www Madeira Canyon Homes (where policy allows).",
  },
  {
    tier: 3 as const,
    action: "Social sameAs profiles",
    detail:
      "Facebook/Instagram/LinkedIn/YouTube/X bio links → www; keep sameAs URLs in schema in sync.",
  },
  {
    tier: 3 as const,
    action: "Local sponsorship / community pages",
    detail:
      "Anthem / Henderson event or HOA partner pages citing Madeira Canyon Homes with localized anchor.",
  },
] as const;

/**
 * Google Search Console ops for generative AI + crawl health (Dec 2026).
 * Manual GSC/UI steps — not automatable in this repo.
 */
export const gscGenerativeAiChecklist = [
  "Verify Domain property + URL-prefix https://www.madeiracanyonhomes.com/",
  "Links: External = 0 → run externalLinkOutreach tiers 1–2 this week; re-check monthly",
  "Crawl stats: Discovery ≪ Refresh until backlinks exist — request indexing after major publishes",
  "Investigate ~2.5% 404 and apex 301 noise; keep canonical www",
  "Performance → generative AI features: monitor AI Overviews + AI Mode clicks when available",
  "Confirm Favorites button loads (footer) and platform property eligibility in GSC when available",
  "Keep experience-first content (field notes, village CMAs, HOA specifics) — commodity tips underperform in AI Mode",
] as const;

/** Related links for a page path — concentrates equity on Madeira money pages */
export function relatedLinksForPath(pathname: string): SpokeLink[] {
  const path = pathname.replace(/\/$/, "") || "/";
  const pool = [...madeiraHubs, ...madeiraGuides, ...madeiraCompare];
  const filtered = pool.filter((l) => l.href !== path);

  if (
    path === "/resources" ||
    path === "/google-business" ||
    path === "/about"
  ) {
    return [
      madeiraHubs[0],
      madeiraHubs[1],
      madeiraHubs[2],
      madeiraHubs[3],
      madeiraGuides[0],
      preferredBacklinkTargets[0],
    ].filter((l, i, arr) => arr.findIndex((x) => x.href === l.href) === i);
  }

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
  if (path.startsWith("/guides") || path.startsWith("/compare")) {
    return [
      madeiraHubs[0],
      madeiraHubs[1],
      madeiraHubs[2],
      madeiraHubs[3],
      madeiraGuides[0],
      madeiraCompare[0],
    ].filter((l) => l.href !== path);
  }
  return filtered.slice(0, 6);
}

/** ItemList JSON-LD for preferred linkable assets (AEO / entity discovery) */
export function generateLinkableAssetsItemListSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Madeira Canyon Homes — preferred citation and link targets",
    description:
      "Canonical pages partners and directories should cite for Madeira Canyon | Homes by Dr Jan Duffy.",
    numberOfItems: preferredBacklinkTargets.length,
    itemListElement: preferredBacklinkTargets.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.anchor,
      url: `${SITE_ORIGIN}${item.href === "/" ? "" : item.href}`,
    })),
  };
}
