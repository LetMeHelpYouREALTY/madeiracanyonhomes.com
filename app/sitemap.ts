import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/site-config";
import { lastModifiedForPath } from "@/lib/seo/page-dates";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = siteConfig.url.replace(/\/$/, "");

  // Core pages
  const corePages = [
    { url: baseUrl, priority: 1.0, changeFrequency: "weekly" as const },
    {
      url: `${baseUrl}/about`,
      priority: 0.9,
      changeFrequency: "monthly" as const,
    },
    {
      url: `${baseUrl}/contact`,
      priority: 0.9,
      changeFrequency: "monthly" as const,
    },
    {
      url: `${baseUrl}/listings`,
      priority: 0.9,
      changeFrequency: "daily" as const,
    },
    {
      url: `${baseUrl}/why-berkshire-hathaway`,
      priority: 0.9,
      changeFrequency: "monthly" as const,
    },
    {
      url: `${baseUrl}/market-report`,
      priority: 0.9,
      changeFrequency: "weekly" as const,
    },
    {
      url: `${baseUrl}/market-update`,
      priority: 0.9,
      changeFrequency: "weekly" as const,
    },
    {
      url: `${baseUrl}/market-insights`,
      priority: 0.9,
      changeFrequency: "monthly" as const,
    },
    {
      url: `${baseUrl}/google-business`,
      priority: 0.9,
      changeFrequency: "monthly" as const,
    },
    {
      url: `${baseUrl}/resources`,
      priority: 0.85,
      changeFrequency: "monthly" as const,
    },
    {
      url: `${baseUrl}/faq`,
      priority: 0.8,
      changeFrequency: "monthly" as const,
    },
    {
      url: `${baseUrl}/guides`,
      priority: 0.9,
      changeFrequency: "weekly" as const,
    },
    {
      url: `${baseUrl}/compare`,
      priority: 0.8,
      changeFrequency: "weekly" as const,
    },
    {
      url: `${baseUrl}/photo-credits`,
      priority: 0.5,
      changeFrequency: "monthly" as const,
    },
    {
      url: `${baseUrl}/security-policy`,
      priority: 0.3,
      changeFrequency: "yearly" as const,
    },
  ];

  // Service pages
  const servicePages = [
    {
      url: `${baseUrl}/buyers`,
      priority: 0.8,
      changeFrequency: "monthly" as const,
    },
    {
      url: `${baseUrl}/sellers`,
      priority: 0.8,
      changeFrequency: "monthly" as const,
    },
    {
      url: `${baseUrl}/luxury-homes`,
      priority: 0.8,
      changeFrequency: "weekly" as const,
    },
    {
      url: `${baseUrl}/new-construction`,
      priority: 0.8,
      changeFrequency: "weekly" as const,
    },
    {
      url: `${baseUrl}/investment-properties`,
      priority: 0.8,
      changeFrequency: "weekly" as const,
    },
    {
      url: `${baseUrl}/relocation`,
      priority: 0.8,
      changeFrequency: "monthly" as const,
    },
    {
      url: `${baseUrl}/home-valuation`,
      priority: 0.8,
      changeFrequency: "monthly" as const,
    },
    {
      url: `${baseUrl}/55-plus-communities`,
      priority: 0.8,
      changeFrequency: "monthly" as const,
    },
    {
      url: `${baseUrl}/services`,
      priority: 0.7,
      changeFrequency: "monthly" as const,
    },
  ];

  // Buyer persona pages
  const buyerPersonaPages = [
    {
      url: `${baseUrl}/buyers/california-relocator`,
      priority: 0.8,
      changeFrequency: "monthly" as const,
    },
    {
      url: `${baseUrl}/buyers/first-time-buyers`,
      priority: 0.8,
      changeFrequency: "monthly" as const,
    },
    {
      url: `${baseUrl}/buyers/luxury-homes-las-vegas`,
      priority: 0.8,
      changeFrequency: "monthly" as const,
    },
  ];

  // Seller persona pages
  const sellerPersonaPages = [
    {
      url: `${baseUrl}/sellers/move-up`,
      priority: 0.8,
      changeFrequency: "monthly" as const,
    },
    {
      url: `${baseUrl}/sellers/downsizing`,
      priority: 0.8,
      changeFrequency: "monthly" as const,
    },
    {
      url: `${baseUrl}/sellers/divorce-probate`,
      priority: 0.7,
      changeFrequency: "monthly" as const,
    },
    {
      url: `${baseUrl}/sellers/relocation`,
      priority: 0.8,
      changeFrequency: "monthly" as const,
    },
  ];

  // 55+ community sub-pages
  const fiftyPlusCommunityPages = [
    {
      url: `${baseUrl}/55-plus-communities/sun-city-summerlin`,
      priority: 0.8,
      changeFrequency: "monthly" as const,
    },
    {
      url: `${baseUrl}/55-plus-communities/sun-city-anthem`,
      priority: 0.8,
      changeFrequency: "monthly" as const,
    },
    {
      url: `${baseUrl}/55-plus-communities/del-webb-lake-las-vegas`,
      priority: 0.8,
      changeFrequency: "monthly" as const,
    },
    {
      url: `${baseUrl}/55-plus-communities/sun-city-aliante`,
      priority: 0.7,
      changeFrequency: "monthly" as const,
    },
    {
      url: `${baseUrl}/55-plus-communities/solera-anthem`,
      priority: 0.7,
      changeFrequency: "monthly" as const,
    },
    {
      url: `${baseUrl}/55-plus-communities/heritage-stonebridge`,
      priority: 0.7,
      changeFrequency: "monthly" as const,
    },
    {
      url: `${baseUrl}/55-plus-communities/trilogy-summerlin`,
      priority: 0.7,
      changeFrequency: "monthly" as const,
    },
  ];

  // Neighborhood pages
  const neighborhoodPages = [
    {
      url: `${baseUrl}/neighborhoods`,
      priority: 0.8,
      changeFrequency: "weekly" as const,
    },
    {
      url: `${baseUrl}/neighborhoods/madeira-canyon`,
      priority: 1.0,
      changeFrequency: "weekly" as const,
    },
    {
      url: `${baseUrl}/neighborhoods/club-madeira`,
      priority: 1.0,
      changeFrequency: "weekly" as const,
    },
    {
      url: `${baseUrl}/neighborhoods/anthem`,
      priority: 0.9,
      changeFrequency: "weekly" as const,
    },
    {
      url: `${baseUrl}/neighborhoods/henderson`,
      priority: 0.8,
      changeFrequency: "weekly" as const,
    },
    {
      url: `${baseUrl}/neighborhoods/summerlin`,
      priority: 0.8,
      changeFrequency: "weekly" as const,
    },
    {
      url: `${baseUrl}/neighborhoods/green-valley`,
      priority: 0.7,
      changeFrequency: "weekly" as const,
    },
    {
      url: `${baseUrl}/neighborhoods/the-ridges`,
      priority: 0.8,
      changeFrequency: "weekly" as const,
    },
    {
      url: `${baseUrl}/neighborhoods/southern-highlands`,
      priority: 0.7,
      changeFrequency: "weekly" as const,
    },
    {
      url: `${baseUrl}/neighborhoods/north-las-vegas`,
      priority: 0.7,
      changeFrequency: "weekly" as const,
    },
    {
      url: `${baseUrl}/neighborhoods/skye-canyon`,
      priority: 0.7,
      changeFrequency: "weekly" as const,
    },
    {
      url: `${baseUrl}/neighborhoods/centennial-hills`,
      priority: 0.7,
      changeFrequency: "weekly" as const,
    },
    {
      url: `${baseUrl}/neighborhoods/inspirada`,
      priority: 0.8,
      changeFrequency: "weekly" as const,
    },
    {
      url: `${baseUrl}/neighborhoods/mountains-edge`,
      priority: 0.7,
      changeFrequency: "weekly" as const,
    },
    {
      url: `${baseUrl}/neighborhoods/lake-las-vegas`,
      priority: 0.8,
      changeFrequency: "weekly" as const,
    },
    {
      url: `${baseUrl}/neighborhoods/cadence`,
      priority: 0.8,
      changeFrequency: "weekly" as const,
    },
  ];

  // AEO / GEO guide pages
  const guidePages = [
    {
      url: `${baseUrl}/guides/buying-madeira-canyon-homes`,
      priority: 0.9,
      changeFrequency: "monthly" as const,
    },
    {
      url: `${baseUrl}/guides/selling-madeira-canyon`,
      priority: 0.9,
      changeFrequency: "monthly" as const,
    },
    {
      url: `${baseUrl}/guides/club-madeira-hoa`,
      priority: 0.9,
      changeFrequency: "monthly" as const,
    },
    {
      url: `${baseUrl}/guides/henderson-relocation`,
      priority: 0.8,
      changeFrequency: "monthly" as const,
    },
    {
      url: `${baseUrl}/guides/madeira-canyon-schools`,
      priority: 0.85,
      changeFrequency: "monthly" as const,
    },
  ];

  // Comparison pages
  const comparePages = [
    {
      url: `${baseUrl}/compare/madeira-canyon-vs-inspirada`,
      priority: 0.8,
      changeFrequency: "monthly" as const,
    },
    {
      url: `${baseUrl}/compare/madeira-canyon-vs-anthem`,
      priority: 0.8,
      changeFrequency: "monthly" as const,
    },
    {
      url: `${baseUrl}/compare/madeira-canyon-vs-cadence`,
      priority: 0.8,
      changeFrequency: "monthly" as const,
    },
  ];

  const allPages = [
    ...corePages,
    ...servicePages,
    ...buyerPersonaPages,
    ...sellerPersonaPages,
    ...fiftyPlusCommunityPages,
    ...neighborhoodPages,
    ...guidePages,
    ...comparePages,
  ];

  // Real per-route lastmod only — omit when unknown (do not invent build-time dates)
  const base = baseUrl;
  return allPages.map((page) => {
    const path = page.url.replace(base, "") || "/";
    const iso = lastModifiedForPath(path);
    return {
      url: page.url,
      ...(iso ? { lastModified: new Date(`${iso}T12:00:00.000Z`) } : {}),
      changeFrequency: page.changeFrequency,
      priority: page.priority,
    };
  });
}
