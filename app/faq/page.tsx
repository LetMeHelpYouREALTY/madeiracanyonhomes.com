import Navbar from "@/components/layouts/Navbar";
import Footer from "@/components/layouts/Footer";
import RealScoutListings from "@/components/realscout/RealScoutListings";
import Link from "next/link";
import { Phone } from "lucide-react";
import type { Metadata } from "next";
import SchemaScript from "@/components/SchemaScript";
import {
  generateFAQSchema,
  generateWebPageSchema,
  combineSchemas,
} from "@/lib/schema";
import PageHero from "@/components/sections/PageHero";
import { getHero } from "@/lib/hero-images";
import { marketStats } from "@/lib/site-config";
import MadeiraInternalLinks from "@/components/seo/MadeiraInternalLinks";

export const metadata: Metadata = {
  title: "Madeira Canyon Homes FAQ | Buy & Sell | Dr. Jan Duffy",
  description:
    "FAQ for buying and selling Madeira Canyon Homes — Club Madeira HOA, prices, schools, and realtor process with Dr. Jan Duffy in Henderson NV 89044.",
  keywords: [
    "Madeira Canyon Homes FAQ",
    "Club Madeira HOA questions",
    "buy Madeira Canyon home FAQ",
    "sell Madeira Canyon home",
  ],
  alternates: { canonical: "https://www.madeiracanyonhomes.com/faq" },
};

const faqCategories = [
  {
    title: "Working with a Madeira Canyon realtor",
    faqs: [
      {
        q: "Why choose Dr. Jan Duffy for Madeira Canyon?",
        a: "Dr. Jan Duffy focuses this brand exclusively on Madeira Canyon Homes — Club Madeira, Videiras, and open Madeira. Licensed since 2008 with deep Henderson transaction experience.",
      },
      {
        q: "What areas does this site cover?",
        a: "Madeira Canyon only: Club Madeira (The Club at Madeira Canyon), Videiras, and non-gated Madeira streets in ZIP 89044. Compare pages exist only to help you choose Madeira Canyon over nearby villages.",
      },
      {
        q: "How do I contact Madeira Canyon Homes?",
        a: "Call (702) 500-1955, email DrDuffy@MadeiraCanyonHomes.com, or book Calendly from the contact page. Office hours Mon–Fri 9–6, Sat 10–4; Sunday and evenings by appointment for showings.",
      },
    ],
  },
  {
    title: "Buying a Madeira Canyon home",
    faqs: [
      {
        q: "What do Madeira Canyon homes cost?",
        a: `${marketStats.madeiraCanyon.salesLast12Months} Madeira Canyon homes sold from December 2025 through November 2026, at an average of ${marketStats.madeiraCanyon.averageSaleFormatted} (${marketStats.madeiraCanyon.source}). Homes in the guard-gated Club at Madeira Canyon usually sell higher than the open streets. Ask for sales on your street before you make an offer.`,
      },
      {
        q: "Do I need pre-approval before touring Club Madeira?",
        a: "Yes. Club Madeira buyers often need ceilings near $900K–$1.3M+. A pre-approval letter keeps gated tours productive and strengthens offers.",
      },
      {
        q: "How long does a Madeira Canyon purchase take?",
        a: "Typical financed closings run about 30–45 days after acceptance. Cash can be faster. Marketing time in public Madeira summaries is near 45 days DOM — your deal timeline still depends on inspections and lender.",
      },
    ],
  },
  {
    title: "Selling in Madeira Canyon",
    faqs: [
      {
        q: "How do I get a Madeira Canyon home valuation?",
        a: "Request a free CMA on the home valuation page or call (702) 500-1955. We use same-pocket Club Madeira and open Madeira comps — not Zillow alone.",
      },
      {
        q: "What sells Club Madeira homes faster?",
        a: "Accurate village pricing, strong twilight photography, staged kitchens for canyon light, and clear HOA disclosures. Overpricing view lots vs same-elevation solds adds DOM.",
      },
    ],
  },
  {
    title: "Club Madeira & community",
    faqs: [
      {
        q: "What is Club Madeira?",
        a: "Club Madeira is The Club at Madeira Canyon — a guard-gated village of roughly 546 homes inside Madeira Canyon with resort clubhouse, pool, and valley views.",
      },
      {
        q: "Is the Club Madeira HOA site a brokerage?",
        a: "No. HOA community sites cover covenants and amenities. Home search and agent help for Madeira Canyon Homes run through MadeiraCanyonHomes.com and Dr. Jan Duffy.",
      },
    ],
  },
];

const flatFaqs = faqCategories.flatMap((c) =>
  c.faqs.map((f) => ({ question: f.q, answer: f.a })),
);

export default function FAQPage() {
  const hero = getHero("services");
  const schemas = combineSchemas(
    generateWebPageSchema({
      name: "Madeira Canyon Homes FAQ",
      description: metadata.description as string,
      url: "https://www.madeiracanyonhomes.com/faq",
    }),
    generateFAQSchema(flatFaqs),
  );

  return (
    <>
      <SchemaScript schema={schemas} />
      <Navbar />
      <PageHero
        title="Madeira Canyon Homes FAQ"
        subtitle="Straight answers for buyers and sellers in Club Madeira and open Madeira — Henderson NV 89044."
        image={hero}
      />
      <main className="pb-16 bg-[var(--mc-paper)]">
        <div className="container mx-auto px-4 max-w-3xl mt-10 space-y-12">
          {faqCategories.map((cat) => (
            <section key={cat.title}>
              <h2 className="font-display text-2xl text-[var(--mc-ink)] mb-4">
                {cat.title}
              </h2>
              <div className="space-y-4">
                {cat.faqs.map((faq) => (
                  <div
                    key={faq.q}
                    className="border border-[var(--mc-stone)]/25 bg-white p-5"
                  >
                    <h3 className="font-semibold text-[var(--mc-ink)] mb-2">
                      {faq.q}
                    </h3>
                    <p className="text-sm text-[var(--mc-ink-muted)] leading-relaxed">
                      {faq.a}
                    </p>
                  </div>
                ))}
              </div>
            </section>
          ))}

          <section>
            <RealScoutListings />
          </section>

          <section className="text-center border border-[var(--mc-stone)]/25 bg-white p-8">
            <h2 className="font-display text-2xl text-[var(--mc-ink)] mb-2">
              Still have a Madeira Canyon question?
            </h2>
            <p className="text-[var(--mc-ink-muted)] mb-4">
              Call (702) 500-1955 or book a consult on the contact page.
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              <a
                href="tel:+17025001955"
                className="inline-flex items-center gap-2 bg-[var(--mc-copper)] text-[var(--mc-ink)] px-5 py-3 font-semibold no-underline"
              >
                <Phone className="h-5 w-5" />
                (702) 500-1955
              </a>
              <Link
                href="/contact"
                className="inline-flex border border-[var(--mc-ink)] text-[var(--mc-ink)] px-5 py-3 font-semibold no-underline"
              >
                Contact page
              </Link>
            </div>
          </section>
        </div>
        <div className="container mx-auto px-4 max-w-5xl">
          <MadeiraInternalLinks pathname="/faq" />
        </div>
      </main>
      <Footer />
    </>
  );
}
