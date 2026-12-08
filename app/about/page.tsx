import Navbar from "@/components/layouts/Navbar";
import Footer from "@/components/layouts/Footer";
import RealScoutListings from "@/components/realscout/RealScoutListings";
import Link from "next/link";
import Image from "next/image";
import {
  Phone,
  Mail,
  Home,
  TrendingUp,
  CheckCircle,
  MapPin,
  Star,
  Clock,
  ArrowRight,
} from "lucide-react";
import type { Metadata } from "next";
import PageHero from "@/components/sections/PageHero";
import { getHero } from "@/lib/hero-images";
import { getDrJanPhotoAbsoluteUrl, getDrJanPhotoUrl } from "@/lib/agent-photo";

export const metadata: Metadata = {
  title: "About Dr. Jan Duffy | Madeira Canyon | Homes by Dr Jan Duffy",
  description:
    "Meet Dr. Jan Duffy — Madeira Canyon | Homes by Dr Jan Duffy. Club Madeira & Madeira Canyon specialist (Madeira Canyon Homes), licensed since 2008 · 35 years in Las Vegas. Suite A, 2721 Bonaparte Ln, Henderson, NV 89044. Call (702) 500-1955.",
  keywords: [
    "Madeira Canyon Homes",
    "Dr. Jan Duffy",
    "Madeira Canyon Homes",
    "Club Madeira Henderson",
    "Berkshire Hathaway HomeServices agent",
    "Henderson real estate agent",
    "BHHS Nevada Properties",
  ],
};

const agentPhotoUrl = getDrJanPhotoAbsoluteUrl(
  "https://www.madeiracanyonhomes.com",
);

// Person Schema for Dr. Jan Duffy
const personSchema = {
  "@context": "https://schema.org",
  "@type": "RealEstateAgent",
  name: "Dr. Jan Duffy",
  jobTitle: "REALTOR®",
  description:
    "Madeira Canyon | Homes by Dr Jan Duffy — licensed REALTOR® with Berkshire Hathaway HomeServices Nevada Properties, specializing in Madeira Canyon and Club Madeira (Madeira Canyon Homes) in Henderson, NV.",
  image: agentPhotoUrl,
  telephone: "+17025001955",
  email: "DrDuffy@MadeiraCanyonHomes.com",
  url: "https://www.madeiracanyonhomes.com/about",
  worksFor: {
    "@type": "RealEstateAgent",
    name: "Madeira Canyon | Homes by Dr Jan Duffy",
    alternateName: "Berkshire Hathaway HomeServices Nevada Properties",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Suite A, 2721 Bonaparte Ln",
      addressLocality: "Henderson",
      addressRegion: "NV",
      postalCode: "89044",
      addressCountry: "US",
    },
  },
  hasCredential: {
    "@type": "EducationalOccupationalCredential",
    credentialCategory: "Real Estate License",
    credentialNumber: "S.0197614.LLC",
  },
  knowsAbout: [
    "Madeira Canyon Homes",
    "Club Madeira Henderson",
    "Madeira Canyon homes",
    "Madeira Canyon Henderson",
    "Henderson NV real estate",
    "Anthem Highlands",
    "Luxury real estate",
    "Investment properties",
    "California relocation",
  ],
};

const specializations = [
  {
    title: "Buy Madeira Canyon Homes",
    description:
      "Club Madeira, Videiras, and open Madeira buyer representation in Henderson 89044",
  },
  {
    title: "Sell Madeira Canyon Homes",
    description:
      "Village-smart pricing, staging, and marketing for Madeira Canyon listings",
  },
  {
    title: "Club Madeira Luxury",
    description:
      "Guard-gated Club Madeira estates, view lots, and remodeled luxury homes",
  },
  {
    title: "Madeira Canyon Valuations",
    description:
      "Free CMAs built on same-pocket Madeira Canyon and Club Madeira comps",
  },
  {
    title: "HOA & Village Guidance",
    description:
      "Club Madeira vs open Madeira rules, dues, and amenity access explained plainly",
  },
  {
    title: "Relocate into Madeira Canyon",
    description:
      "Out-of-state buyers landing in ZIP 89044 with school and commute clarity",
  },
];

const areasServed = [
  "Madeira Canyon",
  "Club Madeira",
  "Videiras",
  "Vareda",
  "Anthem Highlands (Madeira Canyon)",
  "Henderson NV 89044",
];

export default function AboutPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
      />
      <Navbar />
      <PageHero
        title="Dr. Jan Duffy — Madeira Canyon realtor"
        subtitle="Luxury hyperlocal representation for Madeira Canyon Homes — Club Madeira, Videiras, and open Madeira in Henderson, NV 89044."
        image={getHero("about")}
      />
      <main className="pb-16 bg-[var(--mc-paper)]">
        <div className="container mx-auto px-4">
          <RealScoutListings />

          {/* Agent Profile */}
          <section className="mb-16">
            <div className="grid md:grid-cols-2 gap-12 items-start max-w-6xl mx-auto">
              <div>
                <h2 className="font-display text-3xl md:text-4xl text-[var(--mc-ink)] mb-4">
                  Dr. Jan Duffy
                </h2>
                <p className="text-lg text-[var(--mc-copper)] mb-6 font-semibold">
                  Madeira Canyon | Homes by Dr Jan Duffy · REALTOR®
                </p>

                <div className="prose prose-lg text-[var(--mc-ink-muted)] mb-8 space-y-4">
                  <p>
                    This brand is exclusively Madeira Canyon. If you are buying
                    or selling Club Madeira or open Madeira, you get
                    village-level comps, HOA clarity, and tours that start from
                    Bonaparte Lane — not a valley-wide feed.
                  </p>
                  <p>
                    Licensed since 2008 with 35 years in Las Vegas, I bring
                    Berkshire Hathaway HomeServices Nevada Properties resources
                    to one master plan: Madeira Canyon Homes. Club Madeira
                    luxury, remodeled mid-villages, and relocators into 89044
                    are the work.
                  </p>
                  <p>
                    You get honest pricing against same-pocket solds, discreet
                    Club Madeira showings, and a single NAP on every page: Suite
                    A, 2721 Bonaparte Ln, Henderson, NV 89044 · (702) 500-1955.
                  </p>
                </div>

                {/* Contact Info */}
                <div className="bg-slate-50 rounded-lg p-6 mb-8">
                  <h3 className="font-bold text-slate-900 mb-4">
                    Contact Dr. Jan Duffy
                  </h3>
                  <div className="space-y-3">
                    <a
                      href="tel:+17025001955"
                      className="flex items-center text-slate-700 hover:text-blue-600"
                    >
                      <Phone className="h-5 w-5 mr-3 text-blue-600" />
                      <span className="font-semibold">(702) 500-1955</span>
                    </a>
                    <a
                      href="mailto:DrDuffy@MadeiraCanyonHomes.com"
                      className="flex items-center text-slate-700 hover:text-blue-600"
                    >
                      <Mail className="h-5 w-5 mr-3 text-blue-600" />
                      DrDuffy@MadeiraCanyonHomes.com
                    </a>
                    <div className="flex items-start text-slate-700">
                      <MapPin className="h-5 w-5 mr-3 text-blue-600 mt-0.5" />
                      <address className="not-italic">
                        Suite A, 2721 Bonaparte Ln
                        <br />
                        Henderson, NV 89044
                      </address>
                    </div>
                    <div className="flex items-center text-slate-700">
                      <Clock className="h-5 w-5 mr-3 text-blue-600" />
                      Mon-Fri 9am-6pm, Sat 10am-4pm, Sun by appointment
                    </div>
                  </div>
                </div>

                {/* Quote */}
                <blockquote className="border-l-4 border-blue-600 pl-6 italic text-slate-700">
                  "My job isn't just to show you houses—it's to make sure you
                  don't overpay, that you understand what you're buying, and
                  that you're protected through every step of the transaction. I
                  treat every client like family and won't stop until we achieve
                  your real estate goals."
                  <cite className="block mt-2 text-slate-900 font-semibold not-italic">
                    — Dr. Jan Duffy, REALTOR®
                  </cite>
                </blockquote>
              </div>

              {/* Stats & Credentials */}
              <div className="space-y-6">
                <figure className="relative aspect-[3/4] overflow-hidden rounded-lg bg-slate-100">
                  <Image
                    src={getDrJanPhotoUrl({ variant: "headshot" })}
                    alt="Dr. Jan Duffy, REALTOR® — Madeira Canyon Henderson"
                    fill
                    className="object-cover object-top"
                    sizes="(max-width: 768px) 100vw, 480px"
                    priority
                  />
                  <figcaption className="sr-only">
                    Professional headshot of Dr. Jan Duffy, REALTOR®
                  </figcaption>
                </figure>

                {/* Stats Grid */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-blue-50 rounded-lg p-6 text-center">
                    <div className="text-3xl font-bold text-blue-600 mb-1">
                      Since 2008
                    </div>
                    <div className="text-sm text-slate-600">Licensed</div>
                  </div>
                  <div className="bg-blue-50 rounded-lg p-6 text-center">
                    <div className="text-3xl font-bold text-blue-600 mb-1">
                      $127M+
                    </div>
                    <div className="text-sm text-slate-600">
                      Team Career Sales
                    </div>
                  </div>
                  <div className="bg-blue-50 rounded-lg p-6 text-center">
                    <div className="text-3xl font-bold text-blue-600 mb-1">
                      500+
                    </div>
                    <div className="text-sm text-slate-600">Team Sales</div>
                  </div>
                  <div className="bg-blue-50 rounded-lg p-6 text-center">
                    <div className="text-3xl font-bold text-blue-600 mb-1">
                      5.0★
                    </div>
                    <div className="text-sm text-slate-600">
                      Realtor.com (50 reviews)
                    </div>
                  </div>
                </div>

                {/* Quick Services */}
                <div className="bg-white border border-slate-200 rounded-lg p-6">
                  <h3 className="font-bold text-slate-900 mb-4">Quick Links</h3>
                  <div className="space-y-2">
                    <Link
                      href="/buyers"
                      className="flex items-center text-slate-700 hover:text-blue-600"
                    >
                      <ArrowRight className="h-4 w-4 mr-2 text-blue-600" />
                      Home Buying Guide
                    </Link>
                    <Link
                      href="/sellers"
                      className="flex items-center text-slate-700 hover:text-blue-600"
                    >
                      <ArrowRight className="h-4 w-4 mr-2 text-blue-600" />
                      Selling Your Home
                    </Link>
                    <Link
                      href="/home-valuation"
                      className="flex items-center text-slate-700 hover:text-blue-600"
                    >
                      <ArrowRight className="h-4 w-4 mr-2 text-blue-600" />
                      Free Home Valuation
                    </Link>
                    <a
                      href="http://drjanduffy.realscout.com/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center text-slate-700 hover:text-blue-600"
                    >
                      <ArrowRight className="h-4 w-4 mr-2 text-blue-600" />
                      Browse Listings
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Specializations Section */}
          <section className="mb-16 bg-slate-50 rounded-2xl p-8 md:p-12 max-w-6xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4 text-center">
              Areas of Specialization
            </h2>
            <p className="text-slate-600 text-center max-w-3xl mx-auto mb-8">
              Dr. Jan Duffy brings specialized expertise across multiple real
              estate categories. Whether you're a first-time buyer, luxury home
              seeker, investor, or retiree looking for the perfect 55+
              community, you'll receive tailored guidance for your specific
              needs.
            </p>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {specializations.map((spec) => (
                <div
                  key={spec.title}
                  className="bg-white rounded-lg p-6 border border-slate-200"
                >
                  <h3 className="font-bold text-slate-900 mb-2 flex items-center">
                    <CheckCircle className="h-5 w-5 text-green-500 mr-2" />
                    {spec.title}
                  </h3>
                  <p className="text-slate-600 text-sm">{spec.description}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Areas Served */}
          <section className="mb-16 max-w-6xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4 text-center">
              Areas Served by Dr. Jan Duffy
            </h2>
            <p className="text-slate-600 text-center max-w-3xl mx-auto mb-8">
              Dr. Jan Duffy serves the entire Las Vegas Valley with specialized
              knowledge of each neighborhood's unique characteristics, price
              points, and lifestyle offerings. From luxury estates in The Ridges
              to affordable new construction in North Las Vegas, she provides
              expert guidance wherever you want to buy or sell.
            </p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {areasServed.map((area) => (
                <div
                  key={area}
                  className="bg-slate-50 rounded-lg p-4 text-center hover:bg-blue-50 transition-colors"
                >
                  <Home className="h-5 w-5 mx-auto mb-2 text-blue-600" />
                  <span className="text-slate-700 font-medium">{area}</span>
                </div>
              ))}
            </div>
            <div className="text-center mt-6">
              <Link
                href="/neighborhoods"
                className="text-blue-600 font-semibold hover:text-blue-700 inline-flex items-center"
              >
                Explore All Neighborhoods{" "}
                <ArrowRight className="h-4 w-4 ml-2" />
              </Link>
            </div>
          </section>

          {/* Client Testimonials */}
          <section className="mb-16 max-w-5xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4 text-center">
              What Clients Say About Dr. Jan Duffy
            </h2>
            <p className="text-slate-600 text-center max-w-3xl mx-auto mb-8">
              With a 5.0★ rating from 50 Realtor.com reviews and hundreds of
              satisfied clients, Dr. Jan has built a reputation for excellence,
              integrity, and personalized service.
            </p>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-white border border-slate-200 rounded-lg p-6">
                <div className="flex items-center mb-3">
                  <Star className="h-5 w-5 text-yellow-400" />
                  <Star className="h-5 w-5 text-yellow-400" />
                  <Star className="h-5 w-5 text-yellow-400" />
                  <Star className="h-5 w-5 text-yellow-400" />
                  <Star className="h-5 w-5 text-yellow-400" />
                </div>
                <p className="text-slate-600 italic mb-3">
                  "Dr. Jan made our California to Las Vegas relocation seamless.
                  She understood exactly what we were looking for and found us
                  the perfect home in Summerlin. Her knowledge of the market is
                  exceptional."
                </p>
                <p className="text-slate-900 font-semibold">
                  — Michael & Sarah T., Summerlin
                </p>
              </div>
              <div className="bg-white border border-slate-200 rounded-lg p-6">
                <div className="flex items-center mb-3">
                  <Star className="h-5 w-5 text-yellow-400" />
                  <Star className="h-5 w-5 text-yellow-400" />
                  <Star className="h-5 w-5 text-yellow-400" />
                  <Star className="h-5 w-5 text-yellow-400" />
                  <Star className="h-5 w-5 text-yellow-400" />
                </div>
                <p className="text-slate-600 italic mb-3">
                  "As first-time home buyers, we were nervous about the process.
                  Dr. Jan walked us through every step, explained everything
                  clearly, and helped us get a great deal. Highly recommend!"
                </p>
                <p className="text-slate-900 font-semibold">
                  — Jennifer & David K., Henderson
                </p>
              </div>
            </div>
          </section>

          {/* CTA */}
          <section className="text-center bg-blue-600 text-white rounded-2xl p-8 md:p-12 max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Ready to Get Started?
            </h2>
            <p className="text-xl text-blue-100 mb-8">
              Questions about buying or selling in Las Vegas? Call or text Dr.
              Jan Duffy today for a free consultation. Whether you're ready to
              start your search or just exploring options, she's here to help.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="tel:+17025001955"
                className="inline-flex items-center justify-center bg-white text-blue-600 px-8 py-4 rounded-md font-bold text-lg hover:bg-blue-50 transition-colors"
              >
                <Phone className="h-5 w-5 mr-2" />
                Call (702) 500-1955
              </a>
              <a
                href="https://calendly.com/drjanduffy/appointment"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center bg-blue-500 text-white px-8 py-4 rounded-md font-bold text-lg hover:bg-blue-400 transition-colors"
              >
                Schedule Consultation
              </a>
            </div>
          </section>
        </div>

        {/* Last Updated */}
        <div className="text-center text-sm text-slate-500 mt-8">
          Last Updated: January 2026
        </div>
      </main>

      <Footer />
    </>
  );
}
