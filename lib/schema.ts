/**
 * Schema.org Structured Data Generators for MadeiraCanyonHomes.com
 * Following Google's 2025 Structured Data Guidelines
 *
 * @see https://schema.org
 * @see https://developers.google.com/search/docs/appearance/structured-data
 */

import { siteConfig, agentInfo, officeInfo, agentStats } from "./site-config";
import { getDrJanPhotoAbsoluteUrl } from "./agent-photo";
import { agentSameAs, authorPersonRef, ORG_ID } from "@/lib/seo/agent-entity";
import { lastModifiedForPath, SITE_CONTENT_EPOCH } from "@/lib/seo/page-dates";
import { REALSCOUT_SEARCH_URL } from "@/lib/realscout";

// ============================================================================
// Types
// ============================================================================

export interface BreadcrumbItem {
  name: string;
  url: string;
}

export interface FAQItem {
  question: string;
  answer: string;
}

export interface ReviewItem {
  author: string;
  rating: number;
  reviewBody: string;
  datePublished?: string;
}

export interface NeighborhoodData {
  name: string;
  slug: string;
  description: string;
  medianPrice?: string;
  latitude?: number;
  longitude?: number;
  containedIn?: string;
  /** Search aliases (e.g. "The Club at Madeira Canyon") */
  alternateName?: string[];
}

export interface CommunityAmenity {
  name: string;
  description?: string;
}

export interface SeniorCommunityData {
  name: string;
  description: string;
  priceRange: string;
  numberOfHomes: number;
  yearBuilt?: string;
  amenities: CommunityAmenity[];
  latitude?: number;
  longitude?: number;
  hoaFees?: string;
  ageRestriction?: string;
}

// ============================================================================
// Constants
// ============================================================================

const BASE_URL = siteConfig.url;
const DR_JAN_PHOTO = getDrJanPhotoAbsoluteUrl(BASE_URL);

// Social profiles — agent Person sameAs (see lib/seo/agent-entity.ts)
export const socialProfiles = {
  facebook: agentSameAs[0],
  instagram: agentSameAs[1],
  linkedin: agentSameAs[2],
  youtube: agentSameAs[3],
  twitter: agentSameAs[4],
};

// ============================================================================
// Core Schema Generators
// ============================================================================

/**
 * Generate RealEstateAgent schema (LocalBusiness subtype)
 * Used site-wide in the root layout
 */
export function generateRealEstateAgentSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "RealEstateAgent",
    "@id": ORG_ID,
    name: siteConfig.name,
    alternateName: [
      "Madeira Canyon | Homes by Dr Jan Duffy",
      "MadeiraCanyonHomes.com",
      "Madeira Canyon Homes",
      "Madeira Canyon Homes for Sale",
      "Madeira Canyon Homes Henderson NV",
      "Club Madeira Homes Henderson",
      "Club at Madeira Canyon Homes for Sale",
      "The Club at Madeira Canyon",
      "BHHS Nevada Properties",
      "Berkshire Hathaway HomeServices",
    ],
    url: BASE_URL,
    logo: DR_JAN_PHOTO,
    image: DR_JAN_PHOTO,
    description: siteConfig.description,
    telephone: "+1-702-500-1955",
    email: agentInfo.email,
    priceRange: "$385K - $10M+",
    address: {
      "@type": "PostalAddress",
      streetAddress: officeInfo.address.street,
      addressLocality: officeInfo.address.city,
      addressRegion: officeInfo.address.state,
      postalCode: officeInfo.address.zip,
      addressCountry: "US",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: officeInfo.coordinates.lat,
      longitude: officeInfo.coordinates.lng,
    },
    areaServed: [
      {
        "@type": "Place",
        name: "Madeira Canyon",
        address: {
          "@type": "PostalAddress",
          addressLocality: "Henderson",
          addressRegion: "NV",
          postalCode: "89044",
        },
      },
      {
        "@type": "Place",
        name: "Club Madeira",
        address: {
          "@type": "PostalAddress",
          addressLocality: "Henderson",
          addressRegion: "NV",
          postalCode: "89044",
        },
      },
      {
        "@type": "City",
        name: "Henderson",
        sameAs: "https://en.wikipedia.org/wiki/Henderson,_Nevada",
      },
      {
        "@type": "City",
        name: "Las Vegas",
        sameAs: "https://en.wikipedia.org/wiki/Las_Vegas",
      },
      {
        "@type": "Place",
        name: "Summerlin",
      },
      {
        "@type": "City",
        name: "North Las Vegas",
      },
      {
        "@type": "Place",
        name: "Green Valley",
      },
    ],
    // Match GBP / lib/gbp-schema.ts exactly (Mon–Fri 9–6, Sat 10–4; Sun by appointment)
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
        opens: "09:00",
        closes: "18:00",
      },
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: "Saturday",
        opens: "10:00",
        closes: "16:00",
      },
    ],
    hasCredential: {
      "@type": "EducationalOccupationalCredential",
      credentialCategory: "Real Estate License",
      recognizedBy: {
        "@type": "Organization",
        name: "Nevada Real Estate Division",
      },
      validIn: {
        "@type": "State",
        name: "Nevada",
      },
      identifier: agentInfo.license,
    },
    sameAs: Object.values(socialProfiles),
    parentOrganization: {
      "@type": "Organization",
      "@id": `${BASE_URL}#parent-organization`,
      name: "Berkshire Hathaway HomeServices Nevada Properties",
      url: "https://www.bfrre.com",
      parentOrganization: {
        "@type": "Organization",
        name: "Berkshire Hathaway HomeServices",
        url: "https://www.bhhs.com",
        sameAs: "https://en.wikipedia.org/wiki/Berkshire_Hathaway_HomeServices",
      },
    },
    knowsAbout: [
      "Madeira Canyon homes",
      "Club Madeira",
      "Madeira Canyon Homes",
      "Anthem Highlands",
      "Henderson homes",
      "Las Vegas real estate",
      "Summerlin properties",
      "Cadence Henderson",
      "Lake Las Vegas",
      "Luxury homes",
      "New construction",
      "Investment properties",
      "Relocation services",
      "55+ communities",
      "First-time homebuyers",
    ],
    slogan: "Your Berkshire Hathaway HomeServices expert in Las Vegas",
  };
}

/**
 * Generate Organization schema for BHHS brand
 */
export function generateOrganizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${BASE_URL}#parent-organization`,
    name: "Berkshire Hathaway HomeServices Nevada Properties",
    url: "https://www.bfrre.com",
    logo: `${BASE_URL}/favicon-32x32.png`,
    parentOrganization: {
      "@type": "Organization",
      name: "Berkshire Hathaway HomeServices",
      url: "https://www.bhhs.com",
      sameAs: [
        "https://en.wikipedia.org/wiki/Berkshire_Hathaway_HomeServices",
        "https://www.linkedin.com/company/berkshire-hathaway-homeservices/",
      ],
    },
  };
}

// ============================================================================
// Navigation Schema Generators
// ============================================================================

/**
 * Generate BreadcrumbList schema for navigation trails
 */
export function generateBreadcrumbSchema(items: BreadcrumbItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: item.url.startsWith("http") ? item.url : `${BASE_URL}${item.url}`,
    })),
  };
}

/**
 * Generate WebSite schema with search action
 */
export function generateWebSiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${BASE_URL}/#website`,
    name: siteConfig.name,
    alternateName: [
      "Madeira Canyon Homes",
      "MadeiraCanyonHomes.com",
      "Club at Madeira Canyon Homes",
    ],
    url: BASE_URL,
    description: siteConfig.description,
    publisher: {
      "@id": ORG_ID,
    },
    // Search entry points — RealScout has no {search_term_string} template
    potentialAction: [
      {
        "@type": "SearchAction",
        target: `${BASE_URL}/listings`,
        name: "Madeira Canyon Homes for Sale",
      },
      {
        "@type": "SearchAction",
        target: REALSCOUT_SEARCH_URL,
        name: "Live MLS home search",
      },
    ],
  };
}

// ============================================================================
// Content Schema Generators
// ============================================================================

/**
 * Generate FAQPage schema from FAQ items
 */
export function generateFAQSchema(faqs: FAQItem[]) {
  return {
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
}

/**
 * @deprecated Google rejects self-serving agent AggregateRating snippets.
 * Do not wire this into page JSON-LD.
 */
export function generateAggregateRatingSchema(
  ratingValue: number,
  reviewCount: number,
  _bestRating = 5,
  _worstRating = 1,
): never {
  throw new Error(
    `AggregateRating schema is disabled (got ${ratingValue}/${reviewCount}). Use visual testimonials only.`,
  );
}

/**
 * @deprecated Google rejects self-serving agent Review snippets.
 * Do not wire this into page JSON-LD.
 */
export function generateReviewSchema(_reviews: ReviewItem[]): never {
  throw new Error(
    "Review schema is disabled for site testimonials. Use visual testimonials only.",
  );
}

// ============================================================================
// Location Schema Generators
// ============================================================================

/**
 * Generate Place schema for neighborhoods
 */
export function generateNeighborhoodSchema(neighborhood: NeighborhoodData) {
  const city = neighborhood.containedIn || "Henderson";
  const schema: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "Place",
    "@id": `${BASE_URL}/neighborhoods/${neighborhood.slug}#place`,
    name: `${neighborhood.name}, ${city}`,
    description: neighborhood.description,
    address: {
      "@type": "PostalAddress",
      addressLocality: city,
      addressRegion: "NV",
      addressCountry: "US",
    },
  };

  if (neighborhood.alternateName?.length) {
    schema.alternateName = neighborhood.alternateName;
  }

  if (neighborhood.latitude && neighborhood.longitude) {
    schema.geo = {
      "@type": "GeoCoordinates",
      latitude: neighborhood.latitude,
      longitude: neighborhood.longitude,
    };
  }

  if (neighborhood.containedIn) {
    schema.containedInPlace = {
      "@type": "City",
      name: neighborhood.containedIn,
      addressRegion: "NV",
    };
  }

  return schema;
}

/**
 * Generate Residence schema for 55+ communities
 * Uses ResidentialComplex with amenityFeature
 */
export function generateSeniorCommunitySchema(community: SeniorCommunityData) {
  const schema: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "ResidentialComplex",
    name: community.name,
    description: community.description,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Henderson",
      addressRegion: "NV",
      addressCountry: "US",
    },
    numberOfAccommodationUnits: community.numberOfHomes,
    petsAllowed: true,
  };

  if (community.latitude && community.longitude) {
    schema.geo = {
      "@type": "GeoCoordinates",
      latitude: community.latitude,
      longitude: community.longitude,
    };
  }

  if (community.yearBuilt) {
    schema.yearBuilt = community.yearBuilt;
  }

  // Add amenity features
  if (community.amenities.length > 0) {
    schema.amenityFeature = community.amenities.map((amenity) => ({
      "@type": "LocationFeatureSpecification",
      name: amenity.name,
      value: true,
      ...(amenity.description && { description: amenity.description }),
    }));
  }

  // Add price range as offers
  if (community.priceRange) {
    schema.additionalProperty = [
      {
        "@type": "PropertyValue",
        name: "Price Range",
        value: community.priceRange,
      },
      {
        "@type": "PropertyValue",
        name: "Age Restriction",
        value: community.ageRestriction || "55+",
      },
    ];

    if (community.hoaFees) {
      (schema.additionalProperty as Array<Record<string, unknown>>).push({
        "@type": "PropertyValue",
        name: "HOA Fees",
        value: community.hoaFees,
      });
    }
  }

  return schema;
}

/**
 * Generate RealEstateListing schema for property pages
 */
export function generateRealEstateListingSchema(listing: {
  name: string;
  description: string;
  price: number;
  address: {
    street: string;
    city: string;
    state: string;
    zip: string;
  };
  bedrooms?: number;
  bathrooms?: number;
  sqft?: number;
  images?: string[];
  url: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "RealEstateListing",
    name: listing.name,
    description: listing.description,
    url: listing.url.startsWith("http")
      ? listing.url
      : `${BASE_URL}${listing.url}`,
    offers: {
      "@type": "Offer",
      price: listing.price,
      priceCurrency: "USD",
    },
    address: {
      "@type": "PostalAddress",
      streetAddress: listing.address.street,
      addressLocality: listing.address.city,
      addressRegion: listing.address.state,
      postalCode: listing.address.zip,
      addressCountry: "US",
    },
    ...(listing.bedrooms && { numberOfBedrooms: listing.bedrooms }),
    ...(listing.bathrooms && { numberOfBathroomsTotal: listing.bathrooms }),
    ...(listing.sqft && {
      floorSize: {
        "@type": "QuantitativeValue",
        value: listing.sqft,
        unitCode: "FTK",
      },
    }),
    ...(listing.images &&
      listing.images.length > 0 && {
        image: listing.images.map((img) =>
          img.startsWith("http") ? img : `${BASE_URL}${img}`,
        ),
      }),
  };
}

// ============================================================================
// Page-Specific Schema Generators
// ============================================================================

/**
 * Generate Service schema for services pages
 */
export function generateServiceSchema(service: {
  name: string;
  description: string;
  url: string;
  areaServed?: string[];
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.name,
    description: service.description,
    url: service.url.startsWith("http")
      ? service.url
      : `${BASE_URL}${service.url}`,
    provider: {
      "@id": ORG_ID,
    },
    areaServed: service.areaServed || [
      "Las Vegas",
      "Henderson",
      "Summerlin",
      "North Las Vegas",
    ],
    serviceType: "Real Estate Services",
  };
}

/**
 * Generate WebPage schema
 */
export function generateWebPageSchema(page: {
  name: string;
  description: string;
  url: string;
  datePublished?: string;
  dateModified?: string;
}) {
  const path = page.url.startsWith("http")
    ? page.url.replace(BASE_URL, "") || "/"
    : page.url;
  const dateModified =
    page.dateModified || lastModifiedForPath(path) || undefined;
  return {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${page.url.startsWith("http") ? page.url : `${BASE_URL}${page.url}`}#webpage`,
    name: page.name,
    description: page.description,
    url: page.url.startsWith("http") ? page.url : `${BASE_URL}${page.url}`,
    isPartOf: {
      "@id": `${BASE_URL}#website`,
    },
    about: {
      "@id": ORG_ID,
    },
    ...(page.datePublished && { datePublished: page.datePublished }),
    ...(dateModified && { dateModified }),
  };
}

/**
 * Generate HowTo schema for AEO process guides
 */
export function generateHowToSchema(howto: {
  name: string;
  description: string;
  totalTime?: string;
  steps: { name: string; text: string; url?: string }[];
}) {
  return {
    "@context": "https://schema.org",
    "@type": "HowTo",
    name: howto.name,
    description: howto.description,
    ...(howto.totalTime && { totalTime: howto.totalTime }),
    step: howto.steps.map((step, index) => ({
      "@type": "HowToStep",
      position: index + 1,
      name: step.name,
      text: step.text,
      ...(step.url && {
        url: step.url.startsWith("http") ? step.url : `${BASE_URL}${step.url}`,
      }),
    })),
  };
}

/**
 * Generate Article schema for GEO/AEO guide content
 */
export function generateArticleSchema(article: {
  headline: string;
  description: string;
  url: string;
  datePublished?: string;
  dateModified?: string;
  keywords?: string[];
}) {
  const path = article.url.startsWith("http")
    ? article.url.replace(BASE_URL, "") || "/"
    : article.url;
  const url = article.url.startsWith("http")
    ? article.url
    : `${BASE_URL}${article.url}`;
  const datePublished = article.datePublished || SITE_CONTENT_EPOCH;
  const dateModified =
    article.dateModified || lastModifiedForPath(path) || datePublished;
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.headline,
    description: article.description,
    url,
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `${url}#webpage`,
    },
    author: authorPersonRef(),
    publisher: {
      "@id": ORG_ID,
    },
    datePublished,
    dateModified,
    ...(article.keywords && { keywords: article.keywords.join(", ") }),
  };
}

// ============================================================================
// Utility Functions
// ============================================================================

/**
 * Combine multiple schemas into a single JSON-LD script
 */
export function combineSchemas(...schemas: Record<string, unknown>[]) {
  if (schemas.length === 1) {
    return schemas[0];
  }
  return {
    "@context": "https://schema.org",
    "@graph": schemas.map((schema) => {
      // Remove @context from individual schemas when combining
      const { "@context": _, ...rest } = schema;
      return rest;
    }),
  };
}

/**
 * Convert schema object to JSON-LD string
 */
export function schemaToJsonLd(schema: Record<string, unknown>): string {
  return JSON.stringify(schema);
}
