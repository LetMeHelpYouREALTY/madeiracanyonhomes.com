/**
 * Real content dates for sitemap lastmod + JSON-LD dateModified.
 * Do not invent build-time cascade timestamps — Google discounts inaccurate lastmod.
 * Update a path's ISO date when that page's substantive content changes.
 */

export const SITE_CONTENT_EPOCH = "2026-07-01";

/** Path without trailing slash ("" or "/" = homepage). ISO date YYYY-MM-DD. */
export const pageLastModified: Record<string, string> = {
  "/": "2026-12-08",
  "/about": "2026-12-08",
  "/contact": "2026-12-08",
  "/listings": "2026-12-08",
  "/faq": "2026-12-08",
  "/guides": "2026-12-08",
  "/guides/buying-madeira-canyon-homes": "2026-12-07",
  "/guides/selling-madeira-canyon": "2026-12-07",
  "/guides/club-madeira-hoa": "2026-12-07",
  "/guides/madeira-canyon-schools": "2026-12-07",
  "/guides/henderson-relocation": "2026-12-01",
  "/compare": "2026-12-01",
  "/compare/madeira-canyon-vs-anthem": "2026-12-08",
  "/compare/madeira-canyon-vs-inspirada": "2026-12-01",
  "/compare/madeira-canyon-vs-cadence": "2026-12-01",
  "/neighborhoods": "2026-12-08",
  "/neighborhoods/madeira-canyon": "2026-12-08",
  "/neighborhoods/club-madeira": "2026-12-08",
  "/buyers": "2026-12-08",
  "/buyers/luxury-homes-las-vegas": "2026-12-08",
  "/sellers": "2026-12-08",
  "/sellers/downsizing": "2026-12-08",
  "/home-valuation": "2026-12-08",
  "/market-update": "2026-12-08",
  "/market-report": "2026-12-08",
  "/market-insights": "2026-12-08",
  "/google-business": "2026-12-08",
  "/resources": "2026-12-08",
  "/photo-credits": "2026-12-08",
  "/luxury-homes": "2026-12-08",
  "/investment-properties": "2026-12-08",
  "/relocation": "2026-12-08",
  "/services": "2026-12-08",
  "/55-plus-communities/solera-anthem": "2026-12-08",
  "/55-plus-communities/sun-city-anthem": "2026-12-08",
  "/55-plus-communities/heritage-stonebridge": "2026-12-08",
  "/new-construction": "2026-12-08",
  "/55-plus-communities": "2026-12-08",
};

export function normalizePath(pathname: string): string {
  if (!pathname || pathname === "/") return "/";
  const withSlash = pathname.startsWith("/") ? pathname : `/${pathname}`;
  return withSlash.replace(/\/$/, "") || "/";
}

/** ISO date for a route, or undefined when unknown (omit lastmod rather than invent). */
export function lastModifiedForPath(pathname: string): string | undefined {
  return pageLastModified[normalizePath(pathname)];
}

/** Display label e.g. "December 2026" from ISO date. */
export function displayMonthYear(isoDate: string): string {
  const d = new Date(`${isoDate}T12:00:00Z`);
  return d.toLocaleDateString("en-US", {
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
}
