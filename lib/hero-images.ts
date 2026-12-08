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
    alt: "Luxury Madeira Canyon homes for sale in Henderson NV — Club Madeira infinity pool estate at blue hour with valley lights",
    caption: "Madeira Canyon | Homes by Dr Jan Duffy — Henderson, NV 89044",
    width: 1280,
    height: 720,
  },
  madeiraCanyon: {
    src: `${H}/club-madeira-luxury-estate-pool-hero.jpg`,
    alt: "Madeira Canyon Henderson Nevada luxury home for sale — blue-hour infinity pool estate overlooking Las Vegas Valley lights",
    caption: "Buy and sell Madeira Canyon homes with Dr. Jan Duffy, REALTOR®",
    width: 1280,
    height: 720,
  },
  madeiraCanyonBuy: {
    src: `${H}/madeira-canyon-buy-home-interior-views.jpg`,
    alt: "Buy a home in Madeira Canyon — canyon-view living room with floor-to-ceiling glass in Henderson NV",
    caption: "Buyer representation for Madeira Canyon and Club Madeira homes",
    width: 1280,
    height: 720,
  },
  madeiraCanyonSell: {
    src: `${H}/madeira-canyon-sell-home-staged-kitchen.jpg`,
    alt: "Sell your Madeira Canyon home — staged kitchen and great room prepared for listing photos",
    caption: "Seller marketing for Madeira Canyon Homes listings",
    width: 1280,
    height: 720,
  },
  clubMadeira: {
    src: `${H}/club-madeira-gated-entrance-dusk.jpg`,
    alt: "Club Madeira guard-gated entrance at dusk — The Club at Madeira Canyon Henderson NV",
    caption: "Club Madeira homes inside Madeira Canyon — gated resort village",
    width: 1280,
    height: 720,
  },
  clubMadeiraClubhouse: {
    src: `${H}/club-madeira-clubhouse-valley-night-view.jpg`,
    alt: "Club Madeira clubhouse terrace overlooking Las Vegas Valley lights at night from Madeira Canyon",
    caption:
      "Club Madeira amenities — valley and Strip night views from the clubhouse",
    width: 1280,
    height: 720,
  },

  anthem: {
    src: `${H}/suburban-neighborhood-street-southwest.jpg`,
    alt: "Anthem Highlands Henderson NV residential street near Madeira Canyon and Club Madeira",
    caption:
      "Anthem corridor living — Madeira Canyon, Club Madeira, and nearby Henderson villages",
    width: 1920,
    height: 1280,
  },
  henderson: {
    src: `${H}/madeira-canyon-henderson-nv-home-exterior-2.jpg`,
    alt: "Henderson Nevada real estate — Madeira Canyon area home exterior for sale",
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
    alt: "Buy a home in Madeira Canyon — canyon-view living room with floor-to-ceiling glass in Henderson NV",
    caption: "How to buy a Madeira Canyon home with Dr. Jan Duffy",
    width: 1280,
    height: 720,
  },
  sellers: {
    src: `${H}/madeira-canyon-sell-home-staged-kitchen.jpg`,
    alt: "Sell your Madeira Canyon home — staged kitchen prepared for listing photos in Henderson NV",
    caption:
      "Sell your Madeira Canyon or Club Madeira home — listing preparation",
    width: 1280,
    height: 720,
  },
  modern: {
    src: `${H}/club-madeira-luxury-estate-pool-hero.jpg`,
    alt: "Modern Club Madeira estate in Madeira Canyon — blue-hour infinity pool overlooking Las Vegas Valley",
    caption: "Madeira Canyon Homes listings — MadeiraCanyonHomes.com",
    width: 1280,
    height: 720,
  },
  fiftyPlus: {
    src: `${H}/active-adult-community-living-room-light.jpg`,
    alt: "Active adult community living room — 55+ lifestyle compared with Madeira Canyon Homes",
    caption:
      "Comparing 55+ communities with Madeira Canyon and Club Madeira living",
    width: 1920,
    height: 1280,
  },
  contact: {
    src: `${H}/madeira-canyon-realtor-consultation-hero.jpg`,
    alt: "Contact Madeira Canyon realtor Dr. Jan Duffy — luxury consultation desk with canyon views in Henderson NV 89044",
    caption: "Madeira Canyon, Henderson, NV · (702) 500-1955",
    width: 1280,
    height: 720,
  },
  about: {
    src: `${H}/madeira-canyon-realtor-consultation-hero.jpg`,
    alt: "About Dr. Jan Duffy — Madeira Canyon Homes luxury realtor specializing in Club Madeira Henderson NV",
    caption:
      "Madeira Canyon | Homes by Dr Jan Duffy — hyperlocal Club Madeira expert",
    width: 1280,
    height: 720,
  },
  services: {
    src: `${H}/club-madeira-luxury-estate-pool-hero.jpg`,
    alt: "Madeira Canyon real estate services — Club Madeira infinity pool estate at blue hour in Henderson NV",
    caption: "Buyer and seller services for Madeira Canyon Homes only",
    width: 1280,
    height: 720,
  },
  valuation: {
    src: `${H}/madeira-canyon-home-valuation-exterior-hero.jpg`,
    alt: "Free Madeira Canyon home valuation — luxury Henderson NV 89044 exterior at dusk for CMA pricing",
    caption:
      "What is my Madeira Canyon home worth? Free CMA from Dr. Jan Duffy",
    width: 1280,
    height: 720,
  },
  market: {
    src: `${H}/madeira-canyon-market-streetscape-hero.jpg`,
    alt: "Madeira Canyon real estate market update — luxury residential streetscape in Henderson NV Anthem Highlands",
    caption: "Madeira Canyon and Club Madeira market stats — December 2026",
    width: 1280,
    height: 720,
  },
  luxuryClub: {
    src: `${H}/club-madeira-luxury-estate-pool-hero.jpg`,
    alt: "Club Madeira luxury homes for sale — infinity pool estate overlooking Las Vegas Valley from Madeira Canyon",
    caption:
      "Club Madeira luxury estates — The Club at Madeira Canyon Henderson",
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
const BRAND_LICENSE_URL = `${PHOTO_CREDITS_URL}#brand-license`;

function isHttpUrl(value: string | undefined): value is string {
  return Boolean(value && /^https?:\/\//i.test(value));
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

  const licenseUrl = isHttpUrl(credited.licenseUrl)
    ? credited.licenseUrl
    : isBrand
      ? BRAND_LICENSE_URL
      : undefined;

  const acquireLicensePage = isBrand
    ? BRAND_LICENSE_URL
    : isHttpUrl(credited.sourceUrl)
      ? credited.sourceUrl
      : PHOTO_CREDITS_URL;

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
