import Navbar from "@/components/layouts/Navbar";
import Footer from "@/components/layouts/Footer";
import RealScoutListings from "@/components/realscout/RealScoutListings";
import Link from "next/link";
import {
  Phone,
  MapPin,
  Shield,
  Home as HomeIcon,
  Dumbbell,
  Users,
  CheckCircle,
  Heart,
  Mountain,
  DollarSign,
} from "lucide-react";
import type { Metadata } from "next";
import PageHero from "@/components/sections/PageHero";
import { getHero } from "@/lib/hero-images";

export const metadata: Metadata = {
  title:
    "Solera at Anthem Homes for Sale | Guard-Gated 55+ Henderson | Dr. Jan Duffy",
  description:
    "Solera at Anthem — guard-gated 55+ community in Henderson. Homes from $380K-$650K. Lower HOA fees, Del Webb product. Dr. Jan Duffy, REALTOR®. Call (702) 500-1955.",
  keywords: [
    "Solera at Anthem homes for sale",
    "Solera Anthem Henderson",
    "guard-gated 55+ community Henderson",
    "Henderson 55+ communities",
    "Del Webb Solera Anthem",
    "Berkshire Hathaway Solera Anthem",
  ],
  openGraph: {
    title: "Solera at Anthem - Guard-Gated 55+ in Henderson",
    description:
      "Guard-gated Del Webb 55+ community with lower HOA fees in Henderson. From $380K. Dr. Jan Duffy, REALTOR®.",
    type: "website",
  },
};

const communitySchema = {
  "@context": "https://schema.org",
  "@type": "Place",
  name: "Solera at Anthem",
  description:
    "Guard-gated 55+ community in Henderson with 1,200+ homes and resort-style amenities",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Henderson",
    addressRegion: "NV",
    postalCode: "89052",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: 35.9982,
    longitude: -115.0961,
  },
};

export default function SoleraAnthemPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(communitySchema) }}
      />
      <Navbar />
      <PageHero
        title={"Solera at Anthem"}
        subtitle={
          "A smaller Del Webb 55+ alternative with guard-gated entry in Henderson."
        }
        image={getHero("fiftyPlus")}
      />
      <main className="pb-16">
        <div className="container mx-auto px-4">
          {/* Breadcrumb */}
          <div className="mx-auto mb-6 max-w-6xl">
            <nav className="text-sm text-slate-500">
              <Link href="/" className="hover:text-blue-600">
                Home
              </Link>
              {" / "}
              <Link href="/55-plus-communities" className="hover:text-blue-600">
                55+ Communities
              </Link>
              {" / "}
              <span className="text-slate-900">Solera at Anthem</span>
            </nav>
          </div>

          <RealScoutListings />

          {/* Quick Stats */}
          <section className="mx-auto mb-16 max-w-5xl rounded-2xl bg-slate-900 p-8 text-white md:p-12">
            <h2 className="mb-8 text-center text-2xl font-bold">
              Solera at Anthem at a Glance
            </h2>
            <div className="grid grid-cols-2 gap-6 md:grid-cols-4">
              <div className="text-center">
                <div className="mb-1 text-3xl font-bold text-teal-400">
                  $380K-$650K
                </div>
                <div className="text-sm text-slate-300">Price Range</div>
              </div>
              <div className="text-center">
                <div className="mb-1 text-3xl font-bold text-teal-400">
                  $170-$210
                </div>
                <div className="text-sm text-slate-300">Monthly HOA</div>
              </div>
              <div className="text-center">
                <div className="mb-1 text-3xl font-bold">1,200+</div>
                <div className="text-sm text-slate-300">Homes</div>
              </div>
              <div className="text-center">
                <div className="mb-1 text-3xl font-bold text-teal-400">
                  55+ Only
                </div>
                <div className="text-sm text-slate-300">All Residents</div>
              </div>
            </div>
          </section>

          {/* About */}
          <section className="mx-auto mb-16 max-w-4xl">
            <div className="prose prose-lg max-w-none text-slate-700">
              <h2 className="mb-6 text-3xl font-bold text-slate-900">
                About Solera at Anthem
              </h2>
              <p>
                <strong>Solera at Anthem</strong> offers something increasingly
                rare in Las Vegas 55+ living—a smaller-scale Del Webb community
                where neighbors become friends. With approximately 1,200 homes,
                Solera is significantly smaller than Sun City's 7,000+ home
                developments, with a smaller footprint than larger communities
                simply can't replicate.
              </p>
              <p>
                Built by Del Webb from 2002-2006, Solera features guard-gated
                security, a beautiful clubhouse, resort-style pool, fitness
                center, and active social programming. Unlike some 55+
                communities where one spouse can be younger, Solera requires{" "}
                <strong>all residents to be 55+</strong>, ensuring a consistent
                community demographic.
              </p>
              <p>
                Dr. Jan Duffy helps buyers who value community over amenity
                overload. She understands why some buyers prefer Solera's
                smaller scale and all-55+ requirement to larger developments.
              </p>
            </div>
          </section>

          {/* Key Differentiator */}
          <section className="mx-auto mb-16 max-w-5xl">
            <div className="rounded-r-xl border-l-4 border-teal-600 bg-teal-50 p-8">
              <div className="flex items-start">
                <Users className="mr-4 mt-1 h-8 w-8 flex-shrink-0 text-teal-600" />
                <div>
                  <h3 className="mb-4 text-xl font-bold text-slate-900">
                    All Residents 55+
                  </h3>
                  <p className="mb-4 text-slate-700">
                    Most 55+ communities allow younger spouses under the 80/20
                    HOPA rule. Solera is different—
                    <strong>every resident must be 55 or older</strong>. This
                    creates a truly age-matched community where everyone shares
                    similar life stages and interests.
                  </p>
                  <div className="grid gap-4 md:grid-cols-2">
                    <div className="rounded-lg bg-white p-4">
                      <div className="mb-1 font-bold text-teal-600">
                        Solera at Anthem
                      </div>
                      <div className="text-sm text-slate-600">
                        100% of residents 55+
                      </div>
                    </div>
                    <div className="rounded-lg bg-white p-4">
                      <div className="mb-1 font-bold text-slate-500">
                        Most 55+ Communities
                      </div>
                      <div className="text-sm text-slate-600">
                        80% with 55+ resident, 20% can be younger
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Amenities */}
          <section className="mx-auto mb-16 max-w-5xl">
            <h2 className="mb-8 text-center text-3xl font-bold text-slate-900">
              Community Amenities
            </h2>
            <div className="grid gap-6 md:grid-cols-3">
              <div className="rounded-xl border border-slate-200 bg-white p-6">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-teal-100">
                  <Shield className="h-6 w-6 text-teal-600" />
                </div>
                <h3 className="mb-2 font-bold text-slate-900">
                  Guard-Gated Security
                </h3>
                <ul className="space-y-1 text-sm text-slate-600">
                  <li>• 24/7 manned gate</li>
                  <li>• Visitor verification</li>
                  <li>• Community patrol</li>
                  <li>• Peace of mind</li>
                </ul>
              </div>
              <div className="rounded-xl border border-slate-200 bg-white p-6">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-blue-100">
                  <Dumbbell className="h-6 w-6 text-blue-600" />
                </div>
                <h3 className="mb-2 font-bold text-slate-900">
                  Clubhouse & Fitness
                </h3>
                <ul className="space-y-1 text-sm text-slate-600">
                  <li>• Resort-style pool</li>
                  <li>• Spa & relaxation</li>
                  <li>• Fitness center</li>
                  <li>• Meeting rooms</li>
                </ul>
              </div>
              <div className="rounded-xl border border-slate-200 bg-white p-6">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-green-100">
                  <HomeIcon className="h-6 w-6 text-green-600" />
                </div>
                <h3 className="mb-2 font-bold text-slate-900">
                  Tennis & Recreation
                </h3>
                <ul className="space-y-1 text-sm text-slate-600">
                  <li>• Tennis courts</li>
                  <li>• Pickleball</li>
                  <li>• Bocce ball</li>
                  <li>• Walking paths</li>
                </ul>
              </div>
            </div>
          </section>

          {/* Henderson Location */}
          <section className="mx-auto mb-16 max-w-5xl rounded-2xl bg-slate-50 p-8 md:p-12">
            <h2 className="mb-6 text-center text-3xl font-bold text-slate-900">
              Henderson: Crime Data You Can Check
            </h2>
            <div className="grid gap-6 md:grid-cols-2">
              <div className="rounded-xl border border-slate-200 bg-white p-6">
                <div className="flex items-start">
                  <Shield className="mr-3 h-6 w-6 flex-shrink-0 text-teal-600" />
                  <div>
                    <h3 className="mb-2 font-bold text-slate-900">
                      Top Safety Rankings
                    </h3>
                    <p className="text-sm text-slate-600">
                      Henderson Police publish a 90-day crime map online within
                      the cities in America. Double security: Henderson's safety
                      plus Solera's guard gate.
                    </p>
                  </div>
                </div>
              </div>
              <div className="rounded-xl border border-slate-200 bg-white p-6">
                <div className="flex items-start">
                  <Mountain className="mr-3 h-6 w-6 flex-shrink-0 text-teal-600" />
                  <div>
                    <h3 className="mb-2 font-bold text-slate-900">
                      Anthem Master-Planned Community
                    </h3>
                    <p className="text-sm text-slate-600">
                      Located within the Anthem master-planned community.
                      Beautiful mountain views and desert landscapes.
                    </p>
                  </div>
                </div>
              </div>
              <div className="rounded-xl border border-slate-200 bg-white p-6">
                <div className="flex items-start">
                  <MapPin className="mr-3 h-6 w-6 flex-shrink-0 text-teal-600" />
                  <div>
                    <h3 className="mb-2 font-bold text-slate-900">
                      Near Sun City Anthem
                    </h3>
                    <p className="text-sm text-slate-600">
                      Adjacent to Sun City Anthem with access to nearby golf,
                      dining, and the vibrant Anthem community.
                    </p>
                  </div>
                </div>
              </div>
              <div className="rounded-xl border border-slate-200 bg-white p-6">
                <div className="flex items-start">
                  <DollarSign className="mr-3 h-6 w-6 flex-shrink-0 text-teal-600" />
                  <div>
                    <h3 className="mb-2 font-bold text-slate-900">
                      Lower HOA Than Larger Communities
                    </h3>
                    <p className="text-sm text-slate-600">
                      $170-$210/month—less than Sun City Anthem's $180-$230
                      because you're not subsidizing massive amenity complexes.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Why Choose Solera */}
          <section className="mx-auto mb-16 max-w-4xl">
            <h2 className="mb-8 text-center text-3xl font-bold text-slate-900">
              Why Buyers Choose Solera at Anthem
            </h2>
            <div className="space-y-4">
              <div className="flex items-start">
                <CheckCircle className="mr-3 mt-0.5 h-6 w-6 flex-shrink-0 text-green-500" />
                <div>
                  <strong className="text-slate-900">
                    Smaller community scale with clubhouse amenities
                  </strong>
                  <p className="text-sm text-slate-600">
                    1,200 homes vs. 7,000+—you'll actually know your neighbors
                  </p>
                </div>
              </div>
              <div className="flex items-start">
                <CheckCircle className="mr-3 mt-0.5 h-6 w-6 flex-shrink-0 text-green-500" />
                <div>
                  <strong className="text-slate-900">
                    All residents 55+—no exceptions
                  </strong>
                  <p className="text-sm text-slate-600">
                    Consistent community demographic with shared life
                    experiences
                  </p>
                </div>
              </div>
              <div className="flex items-start">
                <CheckCircle className="mr-3 mt-0.5 h-6 w-6 flex-shrink-0 text-green-500" />
                <div>
                  <strong className="text-slate-900">
                    Guard-gated entry in Henderson
                  </strong>
                  <p className="text-sm text-slate-600">
                    Double layer of security: Henderson's safety record plus
                    24/7 guard gate
                  </p>
                </div>
              </div>
              <div className="flex items-start">
                <CheckCircle className="mr-3 mt-0.5 h-6 w-6 flex-shrink-0 text-green-500" />
                <div>
                  <strong className="text-slate-900">
                    Lower HOA than mega-communities
                  </strong>
                  <p className="text-sm text-slate-600">
                    Pay for what you use, not massive golf courses and rec
                    centers you may not need
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* Expert Quote */}
          <section className="mx-auto mb-16 max-w-4xl">
            <div className="rounded-r-xl border-l-4 border-blue-600 bg-blue-50 p-8">
              <blockquote className="mb-4 text-lg italic text-slate-700">
                "Solera at Anthem is perfect for buyers who find Sun City
                overwhelming. It's smaller-scale, genuinely guard-gated, and
                everyone is actually 55+. The community feels like a
                neighborhood, not a small city. As a REALTOR®, I often
                recommend Solera to buyers who prioritize community connection
                over endless amenities."
              </blockquote>
              <cite className="font-semibold text-slate-900">
                — Dr. Jan Duffy, REALTOR®
              </cite>
            </div>
          </section>

          {/* CTA */}
          <section className="mx-auto max-w-4xl rounded-2xl bg-teal-600 p-8 text-center text-white md:p-12">
            <h2 className="mb-4 text-3xl font-bold md:text-4xl">
              Experience Guard-Gated 55+ Living
            </h2>
            <p className="mb-8 text-xl text-teal-100">
              Discover why Solera at Anthem offers a smaller-scale community
              experience larger developments can't match. Tour with Dr. Jan
              Duffy.
            </p>
            <div className="mb-6 flex flex-col justify-center gap-4 sm:flex-row">
              <a
                href="tel:+17025001955"
                className="inline-flex items-center justify-center rounded-md bg-white px-8 py-4 text-lg font-bold text-teal-600 transition-colors hover:bg-teal-50"
              >
                <Phone className="mr-2 h-5 w-5" />
                Call (702) 500-1955
              </a>
              <a
                href="https://calendly.com/drjanduffy/appointment"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center rounded-md bg-teal-500 px-8 py-4 text-lg font-bold text-white transition-colors hover:bg-teal-400"
              >
                Schedule a Tour
              </a>
            </div>
            <p className="text-teal-200">
              Here to make your transition smooth, Dr. Jan{" "}
              <span role="img" aria-label="sunshine">
                ☀️
              </span>
            </p>
          </section>
        </div>
        <div className="mt-8 text-center text-sm text-slate-500">
          Last Updated: December 2026
        </div>
      </main>

      <Footer />
    </>
  );
}
