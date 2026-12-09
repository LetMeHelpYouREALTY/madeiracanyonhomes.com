import Navbar from "@/components/layouts/Navbar";
import Footer from "@/components/layouts/Footer";
import PageHero from "@/components/sections/PageHero";
import MadeiraInternalLinks from "@/components/seo/MadeiraInternalLinks";
import type { Metadata } from "next";
import { getHero } from "@/lib/hero-images";
import {
  authorityCitations,
  citationNap,
  externalLinkOutreach,
  generateLinkableAssetsItemListSchema,
  preferredBacklinkTargets,
  SITE_ORIGIN,
} from "@/lib/seo/linking-strategy";
import { agentSameAs } from "@/lib/seo/agent-entity";

export const metadata: Metadata = {
  title:
    "Resources & Citation Kit | Madeira Canyon Homes by Dr Jan Duffy | Henderson NV",
  description:
    "Media and citation kit for Madeira Canyon | Homes by Dr Jan Duffy — exact NAP, preferred backlink URLs, and authority sources for Henderson NV 89044. Call (702) 500-1955.",
  alternates: {
    canonical: `${SITE_ORIGIN}/resources`,
  },
  openGraph: {
    title: "Madeira Canyon Homes — Resources & Citation Kit",
    description:
      "Exact NAP and preferred link targets for Madeira Canyon Homes by Dr Jan Duffy.",
    url: `${SITE_ORIGIN}/resources`,
    type: "website",
  },
};

const webPageSchema = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  "@id": `${SITE_ORIGIN}/resources#webpage`,
  url: `${SITE_ORIGIN}/resources`,
  name: "Madeira Canyon Homes resources and citation kit",
  description:
    "Citation-ready NAP, preferred backlink targets, and authority sources for Madeira Canyon | Homes by Dr Jan Duffy.",
  isPartOf: { "@id": `${SITE_ORIGIN}/#website` },
  about: { "@id": `${SITE_ORIGIN}/#organization` },
  primaryImageOfPage: {
    "@type": "ImageObject",
    url: `${SITE_ORIGIN}/images/dr-jan-duffy.jpg`,
  },
};

export default function ResourcesPage() {
  const itemListSchema = generateLinkableAssetsItemListSchema();
  const napLine = `${citationNap.name} · ${citationNap.streetAddress}, ${citationNap.addressLocality}, ${citationNap.addressRegion} ${citationNap.postalCode} · ${citationNap.telephoneDisplay} · ${citationNap.website}`;

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(webPageSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListSchema) }}
      />
      <Navbar />
      <PageHero
        title="Resources & citation kit"
        subtitle="Exact NAP, preferred backlink URLs, and authority sources for Madeira Canyon | Homes by Dr Jan Duffy — Henderson, NV 89044."
        image={getHero("contact")}
      />
      <main className="pb-16 bg-[var(--mc-paper)]">
        <div className="container mx-auto px-4 max-w-4xl space-y-12">
          <section aria-labelledby="nap-heading">
            <h2
              id="nap-heading"
              className="font-display text-2xl md:text-3xl text-[var(--mc-ink)] mb-3"
            >
              Exact NAP for citations
            </h2>
            <p className="text-[var(--mc-ink-muted)] mb-4 max-w-2xl">
              Use this string everywhere — Google Business Profile, directories,
              and partner sites. Do not invent alternate spellings or phone
              lines.
            </p>
            <address className="not-italic border border-[var(--mc-stone)]/25 bg-white p-6 text-[var(--mc-ink)] leading-relaxed">
              <strong>{citationNap.name}</strong>
              <br />
              {citationNap.streetAddress}
              <br />
              {citationNap.addressLocality}, {citationNap.addressRegion}{" "}
              {citationNap.postalCode}
              <br />
              <a
                href={`tel:${citationNap.telephoneE164}`}
                className="text-[var(--mc-copper-text)] font-medium"
              >
                {citationNap.telephoneDisplay}
              </a>
              <br />
              <a
                href={`mailto:${citationNap.email}`}
                className="text-[var(--mc-copper-text)] font-medium"
              >
                {citationNap.email}
              </a>
              <br />
              <a
                href={citationNap.website}
                className="text-[var(--mc-copper-text)] font-medium"
              >
                {citationNap.website}
              </a>
            </address>
            <p className="mt-3 text-sm text-[var(--mc-ink-muted)]">
              One-line copy: {napLine}
            </p>
          </section>

          <section aria-labelledby="backlink-heading">
            <h2
              id="backlink-heading"
              className="font-display text-2xl md:text-3xl text-[var(--mc-ink)] mb-3"
            >
              Preferred backlink targets
            </h2>
            <p className="text-[var(--mc-ink-muted)] mb-4 max-w-2xl">
              When another site links here, use these URLs and localized
              anchors. Concentrates equity on Madeira Canyon money pages instead
              of spreading flat footer-only links.
            </p>
            <ul className="space-y-3 border border-[var(--mc-stone)]/25 bg-white p-6">
              {preferredBacklinkTargets.map((item) => {
                const url = `${SITE_ORIGIN}${item.href === "/" ? "" : item.href}`;
                return (
                  <li key={item.href} className="text-sm md:text-base">
                    <a
                      href={item.href}
                      className="text-[var(--mc-copper-text)] font-medium no-underline hover:underline"
                    >
                      {item.anchor}
                    </a>
                    <span className="block text-[var(--mc-ink-muted)] break-all">
                      {url}
                    </span>
                  </li>
                );
              })}
            </ul>
          </section>

          <section aria-labelledby="outreach-heading">
            <h2
              id="outreach-heading"
              className="font-display text-2xl md:text-3xl text-[var(--mc-ink)] mb-3"
            >
              External linking campaign (off-site)
            </h2>
            <p className="text-[var(--mc-ink-muted)] mb-4 max-w-2xl">
              Google Search Console currently reports{" "}
              <strong className="text-[var(--mc-ink)]">0 external links</strong>
              . Crawl Discovery stays near 2% until directories and profiles
              point at www. Complete Tier 1 first.
            </p>
            <ol className="space-y-4">
              {externalLinkOutreach.map((item) => (
                <li
                  key={item.action}
                  className="border border-[var(--mc-stone)]/25 bg-white p-5"
                >
                  <p className="text-xs uppercase tracking-widest text-[var(--mc-copper-text)] font-semibold mb-1">
                    Tier {item.tier}
                  </p>
                  <h3 className="font-semibold text-[var(--mc-ink)] mb-1">
                    {item.action}
                  </h3>
                  <p className="text-sm text-[var(--mc-ink-muted)]">
                    {item.detail}
                  </p>
                </li>
              ))}
            </ol>
          </section>

          <section aria-labelledby="social-heading">
            <h2
              id="social-heading"
              className="font-display text-2xl md:text-3xl text-[var(--mc-ink)] mb-3"
            >
              Social profiles (schema sameAs)
            </h2>
            <ul className="space-y-2 text-sm">
              {agentSameAs.map((url) => (
                <li key={url}>
                  <a
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[var(--mc-copper-text)] font-medium hover:underline"
                  >
                    {url}
                  </a>
                </li>
              ))}
            </ul>
          </section>

          <section aria-labelledby="authority-heading">
            <h2
              id="authority-heading"
              className="font-display text-2xl md:text-3xl text-[var(--mc-ink)] mb-3"
            >
              Authority sources we cite
            </h2>
            <ul className="space-y-2 text-sm text-[var(--mc-ink-muted)]">
              {authorityCitations.map((c) => (
                <li key={c.href}>
                  <a
                    href={c.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[var(--mc-ink)] font-medium hover:underline"
                  >
                    {c.label}
                  </a>
                  {" — "}
                  {c.note}
                </li>
              ))}
            </ul>
          </section>

          <MadeiraInternalLinks
            pathname="/resources"
            title="Explore Madeira Canyon Homes"
            showCitations={false}
          />
        </div>
      </main>
      <Footer />
    </>
  );
}
