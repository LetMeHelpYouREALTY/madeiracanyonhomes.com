import Navbar from "@/components/layouts/Navbar";
import Footer from "@/components/layouts/Footer";
import RealScoutListings from "@/components/realscout/RealScoutListings";
import Link from "next/link";
import { MapPin, Phone, Home, Users, GraduationCap } from "lucide-react";
import type { Metadata } from "next";
import PageHero from "@/components/sections/PageHero";
import { getHero } from "@/lib/hero-images";

export const metadata: Metadata = {
  title: "Madeira Canyon & Nearby Neighborhoods | Dr. Jan Duffy",
  description:
    "Madeira Canyon Homes hub — Club Madeira, Videiras, and comparisons to Anthem, Inspirada, Cadence, and Summerlin. Call (702) 500-1955.",
  keywords: [
    "Madeira Canyon Homes",
    "Club Madeira Henderson",
    "Madeira Canyon vs Anthem",
    "Henderson neighborhoods 89044",
  ],
  alternates: {
    canonical: "https://www.madeiracanyonhomes.com/neighborhoods",
  },
};

const neighborhoods = [
  {
    name: "Madeira Canyon",
    slug: "madeira-canyon",
    medianPrice: "$922,600 avg. sale",
    priceChange: "verify CMA",
    description:
      "Primary focus: elevated Anthem Highlands living, Madeira Canyon Park, Club Madeira & Videiras",
    highlights: ["Club Madeira", "Trails", "Strip Views", "ZIP 89044"],
    bestFor: "Move-up buyers, relocators, Club Madeira shoppers",
  },
  {
    name: "Club Madeira",
    slug: "club-madeira",
    medianPrice: "$900K–$1.3M+",
    priceChange: "View premium",
    description: "Guard-gated Club at Madeira Canyon — Madeira Canyon Homes",
    highlights: [
      "Guard-Gated",
      "Clubhouse",
      "Valley Views",
      "Madeira Canyon Homes",
    ],
    bestFor: "Buyers wanting Club amenities and gates",
  },
  {
    name: "Anthem",
    slug: "anthem",
    medianPrice: "Varies by village",
    priceChange: "Corridor",
    description:
      "Broader Anthem Highlands area that includes Madeira Canyon and nearby villages",
    highlights: ["Parks", "Madeira Canyon", "St. Rose Access", "Multiple HOAs"],
    bestFor: "Buyers still mapping the Anthem corridor",
  },
  {
    name: "Summerlin",
    slug: "summerlin",
    medianPrice: "$1,000,000 median (ZIP 89135)",
    priceChange: "+60.8%",
    description:
      "Master-planned community with parks, trails, and long-standing amenities",
    highlights: ["150+ Parks", "Red Rock Views", "Downtown Summerlin", "Golf"],
    bestFor: "Professionals, outdoor enthusiasts",
  },
  {
    name: "Henderson",
    slug: "henderson",
    medianPrice: "$472,375 median",
    priceChange: "-6.5%",
    description:
      "Nevada's second-largest city with Green Valley, Inspirada, Lake Las Vegas, and Madeira Canyon",
    highlights: ["Green Valley", "Inspirada", "Lake Las Vegas", "Cadence"],
    bestFor: "Citywide explorers, relocators, commuters",
  },
  {
    name: "Green Valley",
    slug: "green-valley",
    medianPrice: "$415,000 median",
    priceChange: "-2.9%",
    description:
      "Central Henderson master-plan area with mature landscaping and retail corridors",
    highlights: [
      "Golf Courses",
      "Walking Trails",
      "The District",
      "Mature Trees",
    ],
    bestFor: "Golfers, professionals, relocators",
  },
  {
    name: "The Ridges",
    slug: "the-ridges",
    medianPrice: "Custom estates",
    priceChange: "Few monthly sales",
    description:
      "Ultra-luxury guard-gated community with custom estates and Strip-view lots",
    highlights: [
      "Guard-Gated",
      "Custom Estates",
      "Bear's Best Golf",
      "Strip Views",
    ],
    bestFor: "Luxury buyers, executives",
  },
  {
    name: "Southern Highlands",
    slug: "southern-highlands",
    medianPrice: "$637,500 median",
    priceChange: "+16.4%",
    description:
      "Master-planned luxury community with championship golf and mountain views",
    highlights: [
      "Golf Community",
      "Guard-Gated",
      "Mountain Views",
      "Luxury Amenities",
    ],
    bestFor: "Golfers, luxury buyers, relocators",
  },
  {
    name: "North Las Vegas",
    slug: "north-las-vegas",
    medianPrice: "$408,000 median",
    priceChange: "-4.0%",
    description:
      "Rapidly growing area with affordable new construction communities",
    highlights: [
      "New Construction",
      "Affordable",
      "Growing Area",
      "Investor Interest",
    ],
    bestFor: "First-time buyers, investors",
  },
  {
    name: "Skye Canyon",
    slug: "skye-canyon",
    medianPrice: "$549,000 median",
    priceChange: "+4.9%",
    description:
      "Newer master-planned community in northwest Las Vegas with mountain views",
    highlights: ["New Homes", "Mountain Views", "Skye Center", "Parks"],
    bestFor: "Outdoor enthusiasts, commuters",
  },
  {
    name: "Centennial Hills",
    slug: "centennial-hills",
    medianPrice: "$470,000 median",
    priceChange: "+5.0%",
    description:
      "Northwest Las Vegas community with mountain proximity and retail centers",
    highlights: ["Mountain Access", "Parks", "Shopping", "Trail Access"],
    bestFor: "Outdoor lovers, professionals",
  },
  {
    name: "Inspirada",
    slug: "inspirada",
    medianPrice: "$500,000 median",
    priceChange: "-14.8%",
    description:
      "Henderson master-planned community with resort-style living and modern homes",
    highlights: [
      "Resort Pools",
      "Walking Trails",
      "New Construction",
      "Sports Courts",
    ],
    bestFor: "New home buyers, resort-pool fans",
  },
  {
    name: "Mountains Edge",
    slug: "mountains-edge",
    medianPrice: "$482,450 median",
    priceChange: "+7.4%",
    description:
      "Southwest Las Vegas master-planned community with mountain views and parks",
    highlights: ["Mountain Views", "Parks", "Growing Area", "Value Options"],
    bestFor: "Commuters, value-seekers",
  },
  {
    name: "Lake Las Vegas",
    slug: "lake-las-vegas",
    medianPrice: "Condo–estate",
    priceChange: "Water premium",
    description:
      "Marina, golf, and resort-village living east of the Anthem / Madeira corridor",
    highlights: ["Lake", "Golf", "Resort Villages", "Del Webb Nearby"],
    bestFor: "Waterfront and golf lifestyle buyers",
  },
  {
    name: "Cadence",
    slug: "cadence",
    medianPrice: "New + resale",
    priceChange: "Builder incentives",
    description:
      "Large Henderson master plan with modern floor plans and new construction villages",
    highlights: [
      "New Construction",
      "Parks",
      "Modern Plans",
      "Relocator Favorite",
    ],
    bestFor: "New-home buyers, relocators",
  },
];

export default function NeighborhoodsPage() {
  return (
    <>
      <Navbar />
      <PageHero
        title="Madeira Canyon & nearby comparisons"
        subtitle="Start with Madeira Canyon Homes and Club Madeira — then compare Anthem, Inspirada, Cadence, and Summerlin when you need options nearby."
        image={getHero("madeiraCanyon")}
      />
      <main className="pb-16">
        <div className="container mx-auto px-4">
          <RealScoutListings />

          {/* Neighborhood Grid */}
          <section className="mb-16 max-w-6xl mx-auto">
            <div className="grid md:grid-cols-2 gap-6">
              {neighborhoods.map((neighborhood) => (
                <Link
                  key={neighborhood.slug}
                  href={`/neighborhoods/${neighborhood.slug}`}
                  className="bg-white border border-slate-200 rounded-lg p-6 hover:shadow-lg transition-all hover:border-blue-300 group"
                >
                  <div className="flex justify-between items-start mb-3">
                    <div>
                      <h2 className="text-xl font-bold text-slate-900 group-hover:text-blue-600 transition-colors">
                        {neighborhood.name}
                      </h2>
                      <p className="text-sm text-slate-500">
                        {neighborhood.bestFor}
                      </p>
                    </div>
                    <div className="text-right">
                      <div className="font-bold text-slate-900">
                        {neighborhood.medianPrice}
                      </div>
                      <div
                        className={`text-sm ${
                          neighborhood.priceChange.startsWith("-") ||
                          neighborhood.priceChange.startsWith("−")
                            ? "text-red-600"
                            : neighborhood.priceChange.includes("%")
                              ? "text-green-600"
                              : "text-slate-500"
                        }`}
                      >
                        {neighborhood.priceChange.includes("%")
                          ? `${neighborhood.priceChange} YoY`
                          : neighborhood.priceChange}
                      </div>
                    </div>
                  </div>
                  <p className="text-slate-600 text-sm mb-4">
                    {neighborhood.description}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {neighborhood.highlights.map((highlight) => (
                      <span
                        key={highlight}
                        className="bg-slate-100 text-slate-700 text-xs px-2 py-1 rounded"
                      >
                        {highlight}
                      </span>
                    ))}
                  </div>
                </Link>
              ))}
            </div>
            <p className="text-slate-500 text-sm text-center max-w-3xl mx-auto mt-6">
              Median sale price for all homes in November 2026, with change from
              November 2025 · Source: Rechat market data, November 2026. Madeira
              Canyon shows its 12-month average sale (December 2025 to November
              2026) because its monthly sales are too few for a steady median.
              Community medians swing month to month; ask for current solds
              before you price or bid.
            </p>
          </section>

          {/* Expert Quote */}
          <section className="mb-16 max-w-4xl mx-auto">
            <div className="bg-slate-50 rounded-lg p-8">
              <blockquote className="text-lg text-slate-700 italic mb-4">
                "Madeira Canyon is the hub. Nearby neighborhood pages exist to
                help you decide for Madeira Canyon Homes — Club Madeira,
                Videiras, and open Madeira — with street-level pricing."
              </blockquote>
              <cite className="text-slate-900 font-semibold">
                — Dr. Jan Duffy, REALTOR®
              </cite>
            </div>
          </section>

          {/* Neighborhood Services */}
          <section className="mb-16 bg-slate-900 text-white rounded-2xl p-8 md:p-12 max-w-5xl mx-auto">
            <h2 className="text-2xl font-bold mb-8 text-center">
              Neighborhood Services
            </h2>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="text-center">
                <MapPin className="h-12 w-12 text-blue-400 mx-auto mb-3" />
                <h3 className="font-bold mb-2">Area Tours</h3>
                <p className="text-slate-400 text-sm">
                  Personalized neighborhood tours to help you experience each
                  community firsthand
                </p>
              </div>
              <div className="text-center">
                <GraduationCap className="h-12 w-12 text-blue-400 mx-auto mb-3" />
                <h3 className="font-bold mb-2">School Research</h3>
                <p className="text-slate-400 text-sm">
                  Detailed school district information, ratings, and enrollment
                  guidance
                </p>
              </div>
              <div className="text-center">
                <Home className="h-12 w-12 text-blue-400 mx-auto mb-3" />
                <h3 className="font-bold mb-2">Home Matching</h3>
                <p className="text-slate-400 text-sm">
                  Find homes that match your criteria in the neighborhoods you
                  love
                </p>
              </div>
            </div>
          </section>

          {/* CTA */}
          <section className="text-center bg-blue-600 text-white rounded-2xl p-8 md:p-12 max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Need Help Choosing a Neighborhood?
            </h2>
            <p className="text-xl text-blue-100 mb-8">
              Dr. Jan Duffy focuses on Madeira Canyon and Club Madeira. Call for
              a village-matched tour plan.
            </p>
            <a
              href="tel:+17025001955"
              className="inline-flex items-center bg-white text-blue-600 px-8 py-4 rounded-md font-bold text-lg hover:bg-blue-50 transition-colors"
            >
              <Phone className="h-5 w-5 mr-2" />
              Call (702) 500-1955
            </a>
          </section>
        </div>

        {/* Last Updated */}
        <div className="text-center text-sm text-slate-500 mt-8">
          Last Updated: December 26, 2026
        </div>
      </main>

      <Footer />
    </>
  );
}
