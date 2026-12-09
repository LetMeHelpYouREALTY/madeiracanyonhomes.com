import { agentInfo, officeInfo, siteConfig } from "@/lib/site-config";
import { getDrJanPhotoAbsoluteUrl } from "@/lib/agent-photo";

const BASE_URL = siteConfig.url.replace(/\/$/, "");

/**
 * Organization @id must match generateLocalBusinessSchema in gbp-schema
 * (`${siteConfig.url}/#organization`) — the schema actually emitted in root layout.
 */
export const ORG_ID = `${BASE_URL}/#organization`;

/** Stable Person @id — referenced by Article/FAQ authors sitewide */
export const AGENT_PERSON_ID = `${BASE_URL}/about#person`;

/**
 * Verified-style sameAs list (agent personal brand).
 * Prefer @drjanduffy over unverified @madeiracanyonhomes brand handles.
 * Aligns LocalBusiness sameAs in gbp-schema with Article author Person.
 */
export const agentSameAs = [
  "https://www.facebook.com/drjanduffy",
  "https://www.instagram.com/drjanduffy",
  "https://www.linkedin.com/in/drjanduffy",
  "https://www.youtube.com/@drjanduffy",
  "https://twitter.com/drjanduffy",
] as const;

export function generatePersonSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": AGENT_PERSON_ID,
    name: agentInfo.name,
    jobTitle: `${agentInfo.title}, ${agentInfo.brokerage}`,
    description:
      "Nevada REALTOR® specializing in Madeira Canyon and Club Madeira homes in Henderson, NV (ZIP 89044).",
    url: `${BASE_URL}/about`,
    image: {
      "@type": "ImageObject",
      contentUrl: getDrJanPhotoAbsoluteUrl(BASE_URL),
      url: getDrJanPhotoAbsoluteUrl(BASE_URL),
      name: `${agentInfo.name} headshot`,
      caption: `${agentInfo.name}, REALTOR® — Madeira Canyon | Homes by Dr Jan Duffy`,
      creditText: `Photo by Madeira Canyon | Homes by Dr Jan Duffy · All rights reserved (site brand asset)`,
      copyrightNotice: "Madeira Canyon | Homes by Dr Jan Duffy",
      license: `${BASE_URL}/photo-credits`,
      acquireLicensePage: `${BASE_URL}/photo-credits`,
    },
    email: agentInfo.email,
    telephone: "+1-702-500-1955",
    identifier: agentInfo.license,
    sameAs: [...agentSameAs],
    worksFor: {
      "@id": ORG_ID,
    },
    homeLocation: {
      "@type": "Place",
      name: "Madeira Canyon, Henderson, NV",
      address: {
        "@type": "PostalAddress",
        addressLocality: officeInfo.address.city,
        addressRegion: officeInfo.address.state,
        postalCode: officeInfo.address.zip,
        addressCountry: "US",
      },
    },
    knowsAbout: [
      "Madeira Canyon Homes",
      "Madeira Canyon Homes for Sale",
      "Madeira Canyon Homes Henderson NV",
      "Club Madeira",
      "The Club at Madeira Canyon",
      "Club at Madeira Canyon Homes for Sale",
      "Madeira Canyon Park",
      "Videiras Henderson",
      "Henderson NV real estate",
      "Las Vegas valley real estate",
      "California relocation to Henderson",
    ],
  };
}

/** Compact author node for Article / NewsArticle — references Person @id */
export function authorPersonRef() {
  return {
    "@type": "Person" as const,
    "@id": AGENT_PERSON_ID,
    name: agentInfo.name,
    url: `${BASE_URL}/about`,
  };
}
