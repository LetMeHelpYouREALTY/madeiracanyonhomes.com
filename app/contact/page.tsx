import Navbar from "@/components/layouts/Navbar";
import Footer from "@/components/layouts/Footer";
import RealScoutListings from "@/components/realscout/RealScoutListings";
import { Phone, Mail, MapPin, Clock, Calendar } from "lucide-react";
import CalendlyWidget from "@/components/calendly/CalendlyWidget";
import MadeiraCanyonMap from "@/components/maps/MadeiraCanyonMap";
import Link from "next/link";
import type { Metadata } from "next";
import PageHero from "@/components/sections/PageHero";
import { getHero } from "@/lib/hero-images";
import { officeInfo, agentInfo } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Contact Madeira Canyon Realtor | Dr. Jan Duffy | (702) 500-1955",
  description:
    "Contact Dr. Jan Duffy for Madeira Canyon Homes — buy or sell Club Madeira and open Madeira. Suite A, 2721 Bonaparte Ln, Henderson, NV 89044. Call (702) 500-1955.",
  keywords: [
    "contact Madeira Canyon realtor",
    "Dr Jan Duffy phone",
    "Madeira Canyon Homes contact",
    "Club Madeira realtor Henderson",
    "2721 Bonaparte Ln Henderson",
  ],
  alternates: { canonical: "https://www.madeiracanyonhomes.com/contact" },
};

const contactSchema = {
  "@context": "https://schema.org",
  "@type": "ContactPage",
  mainEntity: {
    "@type": "RealEstateAgent",
    name: "Madeira Canyon | Homes by Dr Jan Duffy",
    telephone: "+17025001955",
    email: "DrDuffy@MadeiraCanyonHomes.com",
    url: "https://www.madeiracanyonhomes.com/contact",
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
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
        opens: "09:00",
        closes: "18:00",
      },
    ],
  },
};

export default function ContactPage() {
  const hero = getHero("contact");

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(contactSchema) }}
      />
      <Navbar />
      <PageHero
        title="Contact your Madeira Canyon realtor"
        subtitle="Buy or sell Madeira Canyon Homes with Dr. Jan Duffy — Club Madeira, Videiras, and open Madeira from Suite A on Bonaparte Lane."
        image={hero}
      />
      <main className="pb-16 bg-[var(--mc-paper)]">
        <div className="container mx-auto px-4">
          <RealScoutListings />

          <div className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto mt-10">
            <div>
              <h2 className="font-display text-3xl text-[var(--mc-ink)] mb-4">
                Madeira Canyon office hours & NAP
              </h2>
              <p className="text-[var(--mc-ink-muted)] mb-8 leading-relaxed">
                One community focus: Madeira Canyon. Call for private Club
                Madeira tours, listing CMAs, or HOA packet walkthroughs before
                you write.
              </p>

              <div className="space-y-4 mb-8">
                <div className="flex items-start border border-[var(--mc-stone)]/25 bg-white p-4">
                  <Phone className="h-6 w-6 text-[var(--mc-copper)] mr-4 flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-semibold text-[var(--mc-ink)] mb-1">
                      Call
                    </h3>
                    <a
                      href={agentInfo.phoneTel}
                      className="text-[var(--mc-copper)] font-semibold text-lg no-underline"
                    >
                      {agentInfo.phone}
                    </a>
                  </div>
                </div>
                <div className="flex items-start border border-[var(--mc-stone)]/25 bg-white p-4">
                  <Mail className="h-6 w-6 text-[var(--mc-copper)] mr-4 flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-semibold text-[var(--mc-ink)] mb-1">
                      Email
                    </h3>
                    <a
                      href={`mailto:${agentInfo.email}`}
                      className="text-[var(--mc-copper)] no-underline break-all"
                    >
                      {agentInfo.email}
                    </a>
                  </div>
                </div>
                <div className="flex items-start border border-[var(--mc-stone)]/25 bg-white p-4">
                  <MapPin className="h-6 w-6 text-[var(--mc-copper)] mr-4 flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-semibold text-[var(--mc-ink)] mb-1">
                      Office
                    </h3>
                    <p className="text-[var(--mc-ink-muted)]">
                      {officeInfo.address.full}
                    </p>
                    <div className="flex flex-wrap gap-3 mt-2 text-sm">
                      <a
                        href={`https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(officeInfo.address.full)}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[var(--mc-copper)] font-medium"
                      >
                        Directions
                      </a>
                      <a
                        href="https://www.google.com/maps/search/?api=1&query=Madeira+Canyon+Homes+Dr+Jan+Duffy+Henderson"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[var(--mc-copper)] font-medium"
                      >
                        View Google Reviews
                      </a>
                    </div>
                  </div>
                </div>
                <div className="flex items-start border border-[var(--mc-stone)]/25 bg-white p-4">
                  <Clock className="h-6 w-6 text-[var(--mc-copper)] mr-4 flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-semibold text-[var(--mc-ink)] mb-1">
                      Hours
                    </h3>
                    <p className="text-[var(--mc-ink-muted)]">
                      Mon–Fri 9:00 AM – 6:00 PM (America/Los_Angeles)
                    </p>
                    <p className="text-sm text-[var(--mc-ink-muted)] mt-1">
                      Evenings and weekends by appointment for Madeira Canyon
                      showings.
                    </p>
                  </div>
                </div>
              </div>

              <div className="mb-8">
                <h3 className="font-display text-xl text-[var(--mc-ink)] mb-3">
                  Map to Madeira Canyon Homes
                </h3>
                <MadeiraCanyonMap />
              </div>

              <div className="flex flex-wrap gap-3">
                <Link
                  href="/buyers"
                  className="inline-flex items-center bg-[var(--mc-copper)] text-[var(--mc-ink)] px-5 py-3 font-semibold no-underline"
                >
                  Buy in Madeira Canyon
                </Link>
                <Link
                  href="/sellers"
                  className="inline-flex items-center border border-[var(--mc-ink)] text-[var(--mc-ink)] px-5 py-3 font-semibold no-underline"
                >
                  Sell your Madeira home
                </Link>
              </div>
            </div>

            <div>
              <h2 className="font-display text-3xl text-[var(--mc-ink)] mb-4 flex items-center gap-2">
                <Calendar className="h-7 w-7 text-[var(--mc-copper)]" />
                Book a Madeira Canyon consult
              </h2>
              <p className="text-[var(--mc-ink-muted)] mb-6">
                Pick a time for buyer strategy, seller pricing, or a Club
                Madeira walkthrough. Same NAP on every page:{" "}
                {officeInfo.address.full}.
              </p>
              <CalendlyWidget />
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
