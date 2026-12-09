/**
 * Page hero image registry — local SEO / AEO / GEO assets under /public/images/hero
 *
 * Conventions (2026):
 * - Keyword-rich filenames (place + intent)
 * - Alt text: place + property type + city/state (visible on page via PageHero)
 * - Prefer Nevada place photos (Wikimedia / brand originals) over generic stock
 * - Author/credit from lib/image-credits.ts for ImageObject + /photo-credits
 */

import { creditForFile, type ImageCredit } from "@/lib/image-credits";

export type HeroImage = {
  src: string;
  alt: string;
  /** Optional caption for AEO / ImageObject */
  caption?: string;
  width?: number;
  height?: number;
  /** Photographer / rights holder */
  author?: string;
  authorUrl?: string;
  license?: string;
  licenseUrl?: string;
  sourceUrl?: string;
};

const H = "/images/hero";
const SITE = "https://www.madeiracanyonhomes.com";

function withCredit<T extends HeroImage>(image: T): T & Partial<ImageCredit> {
  const credit = creditForFile(image.src);
  if (!credit) return image;
  return {
    ...image,
    author: credit.author,
    authorUrl: credit.authorUrl,
    license: credit.license,
    licenseUrl: credit.licenseUrl,
    sourceUrl: credit.sourceUrl,
  };
}

export const heroImages = {
  default: {
    src: `${H}/club-madeira-luxury-estate-pool-hero.jpg`,
    alt: "Illustrative Madeira Canyon–inspired infinity pool estate at blue hour — brand imagery, not a specific listing",
    caption:
      "Illustrative brand image inspired by Club Madeira / Madeira Canyon luxury living — Henderson, NV 89044",
    width: 1280,
    height: 720,
  },
  madeiraCanyon: {
    src: `${H}/club-madeira-luxury-estate-pool-hero.jpg`,
    alt: "Illustrative Madeira Canyon–inspired luxury pool estate overlooking valley lights — not a current MLS listing",
    caption:
      "Illustrative brand imagery · Buy and sell Madeira Canyon homes with Dr. Jan Duffy",
    width: 1280,
    height: 720,
  },
  madeiraCanyonBuy: {
    src: `${H}/madeira-canyon-buy-home-interior-views.jpg`,
    alt: "Illustrative canyon-view living room inspired by Madeira Canyon homes — not a specific property",
    caption:
      "Illustrative buyer-imagery · Representation for Madeira Canyon and Club Madeira",
    width: 1280,
    height: 720,
  },
  madeiraCanyonSell: {
    src: `${H}/madeira-canyon-sell-home-staged-kitchen.jpg`,
    alt: "Illustrative staged kitchen inspired by Madeira Canyon seller marketing — not a specific listing",
    caption:
      "Illustrative seller-imagery · Madeira Canyon Homes listing preparation",
    width: 1280,
    height: 720,
  },
  clubMadeira: {
    src: `${H}/club-madeira-gated-entrance-dusk.jpg`,
    alt: "Illustrative Club Madeira–inspired gated entrance at dusk — brand imagery, not the association gate photo",
    caption:
      "Illustrative brand image · Club Madeira is the guard-gated village inside Madeira Canyon",
    width: 1280,
    height: 720,
  },
  clubMadeiraClubhouse: {
    src: `${H}/club-madeira-clubhouse-valley-night-view.jpg`,
    alt: "Illustrative Club Madeira–inspired terrace with valley night lights — not an official clubhouse photo",
    caption:
      "Illustrative brand imagery inspired by Club Madeira amenity living",
    width: 1280,
    height: 720,
  },

  anthem: {
    src: `${H}/suburban-neighborhood-street-southwest.jpg`,
    alt: "Southwest suburban street stock photo used for Anthem Highlands corridor context — not a Madeira Canyon address",
    caption:
      "Stock lifestyle photo · Anthem Highlands is the broader corridor; Madeira Canyon is the village we serve",
    width: 1920,
    height: 1280,
  },
  henderson: {
    src: `${H}/madeira-canyon-henderson-nv-home-exterior-2.jpg`,
    alt: "Madeira Canyon area home exterior in Henderson NV — site brand photography",
    caption:
      "Henderson homes with Dr. Jan Duffy — Madeira Canyon, Henderson, NV",
    width: 2070,
    height: 1380,
  },
  summerlin: {
    src: `${H}/red-rock-canyon-calico-hills-summerlin-nv.jpg`,
    alt: "Red Rock Canyon Calico Hills near Summerlin Las Vegas Nevada — outdoor lifestyle for home buyers",
    caption:
      "Summerlin real estate near Red Rock Canyon National Conservation Area",
    width: 1920,
    height: 1536,
  },
  luxury: {
    src: `${H}/southwest-luxury-home-exterior-pool.jpg`,
    alt: "Luxury home with pool in the Las Vegas Valley — high-end Henderson and Summerlin estates",
    caption: "Luxury homes Las Vegas and Henderson — Dr. Jan Duffy, REALTOR®",
    width: 1920,
    height: 1280,
  },
  golf: {
    src: `${H}/desert-golf-community-fairway-nevada.jpg`,
    alt: "Desert golf community fairway in Southern Nevada — Anthem and Henderson golf-course living",
    caption: "Golf community homes in Henderson and the Las Vegas Valley",
    width: 1920,
    height: 1280,
  },
  lake: {
    src: `${H}/lake-mead-nevada-from-hoover-dam.jpg`,
    alt: "Lake Mead Nevada reservoir near Henderson and Lake Las Vegas waterfront communities",
    caption: "Lake Las Vegas and Lake Mead area homes — Henderson, NV",
    width: 1920,
    height: 1080,
  },
  pool: {
    src: `${H}/resort-community-pool-henderson-lifestyle.jpg`,
    alt: "Resort-style community pool lifestyle in Henderson NV — Inspirada and master-planned amenities",
    caption:
      "Resort amenities compared with Club Madeira and Madeira Canyon living",
    width: 1920,
    height: 1280,
  },
  courtyard: {
    src: `${H}/henderson-style-modern-home-curb-appeal.jpg`,
    alt: "Modern Henderson NV home curb appeal with desert landscaping and three-car garage style",
    caption: "Modern homes for sale in Henderson and Madeira Canyon",
    width: 1920,
    height: 1274,
  },
  skyline: {
    src: `${H}/las-vegas-strip-night-lights-nv.jpg`,
    alt: "Las Vegas Strip night lights — Southern Nevada skyline for relocating home buyers",
    caption: "Las Vegas and Henderson real estate market — Dr. Jan Duffy",
    width: 1920,
    height: 1277,
  },
  desert: {
    src: `${H}/mojave-desert-sunset-southern-nevada.jpg`,
    alt: "Mojave Desert sunset over Southern Nevada mountains near Henderson and Madeira Canyon",
    caption:
      "Relocating to Henderson NV — desert lifestyle near Madeira Canyon",
    width: 1920,
    height: 1280,
  },
  newConstruction: {
    src: `${H}/new-construction-homesite-las-vegas-valley.jpg`,
    alt: "New construction homesite in the Las Vegas Valley — Cadence and Henderson builder communities",
    caption: "New construction representation in Henderson and Las Vegas",
    width: 1920,
    height: 1280,
  },
  interior: {
    src: `${H}/modern-kitchen-home-buyer-nevada.jpg`,
    alt: "Modern white kitchen with island — buyer expectations for Henderson and Madeira Canyon homes",
    caption:
      "Home buying and selling guidance — Madeira Canyon | Homes by Dr Jan Duffy",
    width: 2400,
    height: 3600,
  },
  buyers: {
    src: `${H}/madeira-canyon-buy-home-interior-views.jpg`,
    alt: "Illustrative canyon-view living room inspired by Madeira Canyon buyer homes — not a specific listing",
    caption:
      "Illustrative brand imagery · How to buy a Madeira Canyon home with Dr. Jan Duffy",
    width: 1280,
    height: 720,
  },
  sellers: {
    src: `${H}/madeira-canyon-sell-home-staged-kitchen.jpg`,
    alt: "Illustrative staged kitchen inspired by Madeira Canyon seller prep — not a specific listing",
    caption:
      "Illustrative brand imagery · Sell your Madeira Canyon or Club Madeira home",
    width: 1280,
    height: 720,
  },
  modern: {
    src: `${H}/club-madeira-luxury-estate-pool-hero.jpg`,
    alt: "Illustrative Club Madeira–inspired modern pool estate — brand imagery, not a current listing",
    caption:
      "Illustrative brand imagery · Madeira Canyon Homes — MadeiraCanyonHomes.com",
    width: 1280,
    height: 720,
  },
  fiftyPlus: {
    src: `${H}/active-adult-community-living-room-light.jpg`,
    alt: "Stock photo of a bright living room used when comparing 55+ communities with Madeira Canyon Homes",
    caption:
      "Stock lifestyle photo · Comparing 55+ options with Madeira Canyon and Club Madeira",
    width: 1920,
    height: 1280,
  },
  contact: {
    src: `${H}/madeira-canyon-realtor-consultation-hero.jpg`,
    alt: "Illustrative Madeira Canyon–inspired consultation desk with canyon views — brand imagery for contact",
    caption:
      "Illustrative brand imagery · Madeira Canyon, Henderson, NV · (702) 500-1955",
    width: 1280,
    height: 720,
  },
  about: {
    src: `${H}/madeira-canyon-realtor-consultation-hero.jpg`,
    alt: "Illustrative Madeira Canyon–inspired realtor workspace — brand imagery for About Dr. Jan Duffy",
    caption:
      "Illustrative brand imagery · Madeira Canyon | Homes by Dr Jan Duffy",
    width: 1280,
    height: 720,
  },
  services: {
    src: `${H}/club-madeira-luxury-estate-pool-hero.jpg`,
    alt: "Illustrative Club Madeira–inspired pool estate at blue hour — brand imagery for services",
    caption:
      "Illustrative brand imagery · Buyer and seller services for Madeira Canyon Homes",
    width: 1280,
    height: 720,
  },
  valuation: {
    src: `${H}/madeira-canyon-home-valuation-exterior-hero.jpg`,
    alt: "Illustrative Madeira Canyon–inspired home exterior at dusk — brand imagery for CMA / valuation",
    caption:
      "Illustrative brand imagery · Free Madeira Canyon CMA from Dr. Jan Duffy",
    width: 1280,
    height: 720,
  },
  market: {
    src: `${H}/madeira-canyon-market-streetscape-hero.jpg`,
    alt: "Illustrative Madeira Canyon–inspired residential streetscape — brand imagery for market updates",
    caption:
      "Illustrative brand imagery · Madeira Canyon and Club Madeira market context — verify with a live CMA",
    width: 1280,
    height: 720,
  },
  luxuryClub: {
    src: `${H}/club-madeira-luxury-estate-pool-hero.jpg`,
    alt: "Illustrative Club Madeira–inspired luxury pool estate — brand imagery, not a specific home for sale",
    caption:
      "Illustrative brand imagery · Club Madeira / The Club at Madeira Canyon, Henderson",
    width: 1280,
    height: 720,
  },
  stripDusk: {
    src: `${H}/las-vegas-boulevard-strip-dusk-nv.jpg`,
    alt: "Las Vegas Boulevard Strip at dusk — iconic Southern Nevada skyline",
    caption: "Las Vegas Valley real estate context for Henderson relocators",
    width: 1920,
    height: 1275,
  },
} as const satisfies Record<string, HeroImage>;

export type HeroImageKey = keyof typeof heroImages;

/** Route → hero image key for page wiring */
export const heroByRoute: Record<string, HeroImageKey> = {
  "/": "madeiraCanyon",
  "/about": "about",
  "/contact": "contact",
  "/services": "services",
  "/faq": "services",
  "/listings": "modern",
  "/home-valuation": "valuation",
  "/buyers": "madeiraCanyonBuy",
  "/buyers/first-time-buyers": "madeiraCanyonBuy",
  "/buyers/california-relocator": "madeiraCanyonBuy",
  "/buyers/luxury-homes-las-vegas": "luxuryClub",
  "/sellers": "madeiraCanyonSell",
  "/sellers/move-up": "madeiraCanyonSell",
  "/sellers/downsizing": "madeiraCanyonSell",
  "/sellers/divorce-probate": "madeiraCanyonSell",
  "/sellers/relocation": "madeiraCanyonSell",
  "/relocation": "madeiraCanyon",
  "/luxury-homes": "luxuryClub",
  "/new-construction": "madeiraCanyon",
  "/investment-properties": "madeiraCanyon",
  "/why-berkshire-hathaway": "madeiraCanyon",
  "/market-report": "market",
  "/market-update": "market",
  "/market-insights": "market",
  "/google-business": "contact",
  "/resources": "contact",
  "/photo-credits": "contact",
  "/guides": "madeiraCanyon",
  "/guides/buying-madeira-canyon-homes": "madeiraCanyonBuy",
  "/guides/selling-madeira-canyon": "madeiraCanyonSell",
  "/guides/club-madeira-hoa": "clubMadeira",
  "/guides/henderson-relocation": "madeiraCanyon",
  "/guides/madeira-canyon-schools": "madeiraCanyon",
  "/compare": "madeiraCanyon",
  "/compare/madeira-canyon-vs-inspirada": "madeiraCanyon",
  "/compare/madeira-canyon-vs-anthem": "madeiraCanyon",
  "/compare/madeira-canyon-vs-cadence": "madeiraCanyon",
  "/neighborhoods": "madeiraCanyon",
  "/neighborhoods/madeira-canyon": "madeiraCanyon",
  "/neighborhoods/club-madeira": "clubMadeira",
  "/neighborhoods/anthem": "anthem",
  "/neighborhoods/henderson": "henderson",
  "/neighborhoods/summerlin": "summerlin",
  "/neighborhoods/green-valley": "golf",
  "/neighborhoods/the-ridges": "luxury",
  "/neighborhoods/southern-highlands": "golf",
  "/neighborhoods/north-las-vegas": "newConstruction",
  "/neighborhoods/skye-canyon": "desert",
  "/neighborhoods/centennial-hills": "desert",
  "/neighborhoods/inspirada": "pool",
  "/neighborhoods/mountains-edge": "desert",
  "/neighborhoods/lake-las-vegas": "lake",
  "/neighborhoods/cadence": "newConstruction",
  "/55-plus-communities": "fiftyPlus",
  "/55-plus-communities/sun-city-summerlin": "fiftyPlus",
  "/55-plus-communities/sun-city-anthem": "golf",
  "/55-plus-communities/del-webb-lake-las-vegas": "lake",
  "/55-plus-communities/sun-city-aliante": "fiftyPlus",
  "/55-plus-communities/solera-anthem": "fiftyPlus",
  "/55-plus-communities/heritage-stonebridge": "fiftyPlus",
  "/55-plus-communities/trilogy-summerlin": "fiftyPlus",
  "/security-policy": "contact",
};

export function getHeroForRoute(route: string): HeroImage {
  const key = heroByRoute[route] ?? "default";
  return withCredit(heroImages[key]);
}

export function getHero(key: HeroImageKey): HeroImage {
  return withCredit(heroImages[key]);
}

const PHOTO_CREDITS_URL = `${SITE}/photo-credits`;
/** Google Image metadata requires absolute license URLs without fragments. */
const BRAND_LICENSE_URL = PHOTO_CREDITS_URL;

function isHttpUrl(value: string | undefined): value is string {
  return Boolean(value && /^https?:\/\//i.test(value));
}

/**
 * Google Image metadata rejects license URLs with fragments (e.g. #brand-license).
 * Keep a clean absolute document URL for schema.org `license` / `acquireLicensePage`.
 */
function normalizeLicenseUrl(value: string | undefined): string | undefined {
  if (!isHttpUrl(value)) return undefined;
  try {
    const parsed = new URL(value);
    parsed.hash = "";
    parsed.search = "";
    return parsed.toString();
  } catch {
    return value.replace(/[?#].*$/, "");
  }
}

/** ImageObject JSON-LD for AEO / GEO image understanding + author credit */
export function generateImageObjectSchema(image: HeroImage) {
  const credited = withCredit(image);
  const credit = creditForFile(credited.src);
  const url = credited.src.startsWith("http")
    ? credited.src
    : `${SITE}${credited.src}`;

  const authorName =
    credited.author || "Madeira Canyon | Homes by Dr Jan Duffy";
  const isBrand = credit?.kind === "brand" || !credited.author;
  const creditText = credited.author
    ? `Photo by ${credited.author}${credited.license ? ` · ${credited.license}` : ""}`
    : "Madeira Canyon | Homes by Dr Jan Duffy";

  const licenseUrl =
    normalizeLicenseUrl(credited.licenseUrl) ??
    (isBrand ? BRAND_LICENSE_URL : undefined);

  const acquireLicensePage = isBrand
    ? BRAND_LICENSE_URL
    : normalizeLicenseUrl(credited.sourceUrl) ?? PHOTO_CREDITS_URL;

  const creatorEntity = isBrand
    ? {
        "@type": "Organization" as const,
        "@id": `${SITE}/#organization`,
        name: authorName,
        url: credited.authorUrl || `${SITE}/about`,
      }
    : {
        "@type": "Person" as const,
        name: authorName,
        ...(credited.authorUrl && { url: credited.authorUrl }),
      };

  return {
    "@context": "https://schema.org",
    "@type": "ImageObject",
    contentUrl: url,
    url,
    name: credited.caption || credited.alt,
    description: credited.alt,
    ...(credited.caption && { caption: credited.caption }),
    ...(credited.width && { width: credited.width }),
    ...(credited.height && { height: credited.height }),
    ...(licenseUrl && { license: licenseUrl }),
    acquireLicensePage,
    creator: creatorEntity,
    author: creatorEntity,
    copyrightHolder: isBrand
      ? {
          "@type": "Organization",
          "@id": `${SITE}/#organization`,
          name: "Madeira Canyon | Homes by Dr Jan Duffy",
          url: SITE,
        }
      : creatorEntity,
    creditText,
    copyrightNotice: credited.license
      ? `${creditText}. Used on MadeiraCanyonHomes.com with license compliance.`
      : "Used for MadeiraCanyonHomes.com local real estate marketing",
  };
}
