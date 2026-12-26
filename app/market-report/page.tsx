import Navbar from "@/components/layouts/Navbar";
import Footer from "@/components/layouts/Footer";
import RealScoutListings from "@/components/realscout/RealScoutListings";
import Link from "next/link";
import {
  TrendingUp,
  TrendingDown,
  Home,
  Calendar,
  DollarSign,
  BarChart,
  Phone,
} from "lucide-react";
import type { Metadata } from "next";
import PageHero from "@/components/sections/PageHero";
import { getHero } from "@/lib/hero-images";
import MadeiraInternalLinks from "@/components/seo/MadeiraInternalLinks";

export const metadata: Metadata = {
  title:
    "Las Vegas Real Estate Market Report November 2026 | Dr. Jan Duffy, REALTOR®",
  description:
    "Las Vegas valley housing numbers for November 2026 from Las Vegas REALTORS®, plus Madeira Canyon listing and sales counts from Rechat market data. Expert analysis from Dr. Jan Duffy.",
  keywords: [
    "Las Vegas real estate market",
    "Las Vegas home prices 2026",
    "Henderson real estate market",
    "Nevada housing market",
    "Berkshire Hathaway market report",
  ],
};

// Report Schema
const reportSchema = {
  "@context": "https://schema.org",
  "@type": "Report",
  name: "Las Vegas Real Estate Market Report - November 2026",
  author: {
    "@type": "RealEstateAgent",
    name: "Dr. Jan Duffy",
    worksFor: "Berkshire Hathaway HomeServices Nevada Properties",
  },
  datePublished: "2026-12-26",
  isBasedOn:
    "https://members.lasvegasrealtor.com/statistics/pdf/2026-11-GLVAR-Article.pdf",
  about: {
    "@type": "Place",
    name: "Las Vegas, Nevada",
  },
};

export default function MarketReportPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(reportSchema) }}
      />
      <Navbar />
      <PageHero
        title={"Las Vegas Real Estate Market Report"}
        subtitle={"November 2026 (LVR) | Expert analysis from Dr. Jan Duffy"}
        image={getHero("skyline")}
      />
      <main className="pb-16">
        <div className="container mx-auto px-4">
          <RealScoutListings />

          {/* Key Stats Overview */}
          <section className="mb-16 bg-slate-900 text-white rounded-2xl p-8 md:p-12 max-w-6xl mx-auto">
            <h2 className="text-2xl font-bold mb-2 text-center">
              Las Vegas Valley Market, November 2026
            </h2>
            <p className="text-slate-400 text-sm text-center mb-8">
              Las Vegas valley, November 2026 · Source: Las Vegas REALTORS®.
              These are valley-wide figures, not Madeira Canyon&apos;s.
            </p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
              <div className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-blue-400 mb-2">
                  $476,000
                </div>
                <div className="text-slate-300 text-sm">
                  Median Single-Family Price
                </div>
                <div className="flex items-center justify-center mt-1 text-slate-400 text-sm">
                  <TrendingDown className="h-4 w-4 mr-1" />
                  Down 2.7% from a year ago
                </div>
              </div>
              <div className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-blue-400 mb-2">
                  69.2%
                </div>
                <div className="text-slate-300 text-sm">
                  Homes Sold Within 60 Days
                </div>
                <div className="flex items-center justify-center mt-1 text-slate-400 text-sm">
                  59.8% of condos and townhomes
                </div>
              </div>
              <div className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-blue-400 mb-2">
                  7,753
                </div>
                <div className="text-slate-300 text-sm">
                  Single-Family Homes for Sale
                </div>
                <div className="flex items-center justify-center mt-1 text-yellow-400 text-sm">
                  Up 10.2% from a year ago
                </div>
              </div>
              <div className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-blue-400 mb-2">
                  Nearly 7
                </div>
                <div className="text-slate-300 text-sm">Months of Supply</div>
                <div className="flex items-center justify-center mt-1 text-slate-400 text-sm">
                  Five months a year ago
                </div>
              </div>
            </div>
            <p className="text-slate-300 text-sm text-center max-w-3xl mx-auto mt-8">
              In Madeira Canyon itself, 17 homes were listed for sale in
              November 2026, down from 29 a year earlier, and 67 sold over the
              12 months ending November 2026. Monthly sales here are too few for
              a steady median price. Source: Rechat market data, November 2026.
            </p>
          </section>

          {/* Area Breakdown */}
          <section className="mb-16 max-w-6xl mx-auto">
            <h2 className="text-3xl font-bold text-slate-900 mb-8 text-center">
              Market Data by Area
            </h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                {
                  area: "Henderson",
                  median: "$472,375",
                  change: "-6.5%",
                  dom: 37,
                  sold: 238,
                  trend: "down",
                },
                {
                  area: "Summerlin (ZIP 89135)",
                  median: "$1,000,000",
                  change: "+60.8%",
                  dom: 45,
                  sold: 35,
                  trend: "up",
                },
                {
                  area: "North Las Vegas",
                  median: "$408,000",
                  change: "-4.0%",
                  dom: 35,
                  sold: 133,
                  trend: "down",
                },
                {
                  area: "Southern Highlands",
                  median: "$637,500",
                  change: "+16.4%",
                  dom: 33,
                  sold: 10,
                  trend: "up",
                },
                {
                  area: "Green Valley",
                  median: "$415,000",
                  change: "-2.9%",
                  dom: 45,
                  sold: 18,
                  trend: "down",
                },
                {
                  area: "Inspirada",
                  median: "$500,000",
                  change: "-14.8%",
                  dom: 40,
                  sold: 17,
                  trend: "down",
                },
              ].map((item) => (
                <div
                  key={item.area}
                  className="bg-white border border-slate-200 rounded-lg p-6 hover:shadow-lg transition-shadow"
                >
                  <h3 className="font-bold text-lg text-slate-900 mb-4">
                    {item.area}
                  </h3>
                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span className="text-slate-600">Median Price</span>
                      <span className="font-semibold text-slate-900">
                        {item.median}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-600">YoY Change</span>
                      <span
                        className={`font-semibold ${
                          item.trend === "up"
                            ? "text-green-600"
                            : item.trend === "down"
                              ? "text-red-600"
                              : "text-slate-600"
                        }`}
                      >
                        {item.change}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-600">Days on Market</span>
                      <span className="font-semibold text-slate-900">
                        {item.dom} days
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-600">Homes Sold</span>
                      <span className="font-semibold text-slate-900">
                        {item.sold}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <p className="text-slate-500 text-sm text-center max-w-3xl mx-auto mt-6">
              All homes (houses, condos and townhomes), November 2026, with
              change from November 2025 · Source: Rechat market data, November
              2026. A single month in one ZIP code or community can swing a lot
              with only a few sales, so ask for a 12-month view before you price
              or bid.
            </p>
          </section>

          {/* Expert Analysis */}
          <section className="mb-16 max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold text-slate-900 mb-8 text-center">
              Expert Market Analysis
            </h2>
            <div className="bg-slate-50 rounded-lg p-8">
              <blockquote className="text-lg text-slate-700 italic mb-6">
                "Southern Nevada cooled through November 2026 — LVR put the
                existing single-family median at $476,000 (−2.7% YoY).
                California relocators still shop Henderson and Madeira Canyon,
                but pricing and condition decide showings. It's a more balanced
                market that rewards street-level solds, not city averages."
              </blockquote>
              <cite className="text-slate-900 font-semibold">
                — Dr. Jan Duffy, REALTOR®
              </cite>
            </div>

            <div className="mt-8 grid md:grid-cols-2 gap-6">
              <div className="bg-white border border-slate-200 rounded-lg p-6">
                <h3 className="font-bold text-slate-900 mb-4 flex items-center">
                  <Home className="h-5 w-5 text-blue-600 mr-2" />
                  For Buyers
                </h3>
                <ul className="space-y-2 text-slate-600">
                  <li>• More inventory = more choices</li>
                  <li>• Negotiating power is returning</li>
                  <li>
                    • 30-year fixed rates averaged 7.21% the week of December
                    24, 2026 (Freddie Mac)
                  </li>
                  <li>• New construction offering incentives</li>
                </ul>
              </div>
              <div className="bg-white border border-slate-200 rounded-lg p-6">
                <h3 className="font-bold text-slate-900 mb-4 flex items-center">
                  <DollarSign className="h-5 w-5 text-green-600 mr-2" />
                  For Sellers
                </h3>
                <ul className="space-y-2 text-slate-600">
                  <li>
                    • Nearly a 7-month supply valley-wide, up from 5 a year ago
                    (Nov 2026 LVR)
                  </li>
                  <li>• Proper pricing is crucial</li>
                  <li>• Valley SFH median −2.7% YoY (Nov 2026 LVR)</li>
                  <li>• Days on market vary — Madeira needs pocket comps</li>
                </ul>
              </div>
            </div>
          </section>

          {/* Market Trends */}
          <section className="mb-16 max-w-5xl mx-auto">
            <h2 className="text-3xl font-bold text-slate-900 mb-8 text-center">
              Key Market Trends to Watch
            </h2>
            <div className="grid md:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="bg-blue-100 rounded-full p-4 w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                  <TrendingUp className="h-8 w-8 text-blue-600" />
                </div>
                <h3 className="font-bold text-lg mb-2">California Migration</h3>
                <p className="text-slate-600 text-sm">
                  Continued influx of California buyers seeking affordability
                  and no state income tax. Summerlin and Henderson remain top
                  destinations.
                </p>
              </div>
              <div className="text-center">
                <div className="bg-blue-100 rounded-full p-4 w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                  <Home className="h-8 w-8 text-blue-600" />
                </div>
                <h3 className="font-bold text-lg mb-2">New Construction</h3>
                <p className="text-slate-600 text-sm">
                  Builders offering significant incentives including rate
                  buydowns, closing cost credits, and upgrades. Great time for
                  new home buyers.
                </p>
              </div>
              <div className="text-center">
                <div className="bg-blue-100 rounded-full p-4 w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                  <BarChart className="h-8 w-8 text-blue-600" />
                </div>
                <h3 className="font-bold text-lg mb-2">Luxury Strength</h3>
                <p className="text-slate-600 text-sm">
                  The $1M+ segment still moves on product and views, not
                  citywide averages. Ask for current luxury comps before you
                  price or bid.
                </p>
              </div>
            </div>
          </section>

          {/* FAQ */}
          <section className="mb-16 max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold text-slate-900 mb-8 text-center">
              Market Questions We're Hearing
            </h2>
            <div className="space-y-4">
              {[
                {
                  q: "Is now a good time to buy in Las Vegas?",
                  a: "It can be. With more homes for sale and more room to negotiate, buyers have more choices than they did in 2021-2022, though rates are higher than a year ago. Las Vegas REALTORS® reported that 69.2% of homes sold within 60 days in November 2026, so well-priced homes still move.",
                },
                {
                  q: "Should I wait for prices to drop?",
                  a: "Valley medians cooled in late 2026 (the November median single-family price was $476,000, down 2.7% from a year ago, per Las Vegas REALTORS®). Madeira Canyon and Club Madeira still trade on local solds, not the city average. Waiting for a bigger drop can cost more in missed inventory than it saves — ask for a live CMA.",
                },
                {
                  q: "Is this a buyer's or seller's market?",
                  a: "Las Vegas REALTORS® reported nearly a seven-month supply valley-wide in November 2026, above the roughly six months usually called balanced. Buyers have more homes to choose from and more room to negotiate, and prices are slightly below last year. Pricing and condition still matter street by street — ask for a live CMA.",
                },
                {
                  q: "What's happening with interest rates?",
                  a: "Freddie Mac's weekly survey put the average 30-year fixed rate at 7.21% for the week of December 24, 2026, up from 7.15% the week before and 6.18% a year earlier. Rates change every week, and your own rate depends on your loan type, credit and down payment. Some builders offer rate buydowns; ask your lender and Dr. Jan for current offers before you compare homes.",
                },
              ].map((faq, index) => (
                <div key={index} className="bg-slate-50 rounded-lg p-6">
                  <h3 className="font-bold text-slate-900 mb-2">{faq.q}</h3>
                  <p className="text-slate-600">{faq.a}</p>
                </div>
              ))}
            </div>
          </section>

          {/* CTA */}
          <section className="text-center bg-blue-600 text-white rounded-2xl p-8 md:p-12 max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Get Personalized Market Insights
            </h2>
            <p className="text-xl text-blue-100 mb-8">
              Want to know what these numbers mean for your specific
              neighborhood or situation? Dr. Jan Duffy provides free market
              consultations.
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
          Last Updated: December 26, 2026 · Valley figures: Las Vegas
          REALTORS®, November 2026 · Area figures: Rechat market data, November
          2026 · Mortgage rates: Freddie Mac, week of December 24, 2026
        </div>
        <div className="container mx-auto px-4 max-w-5xl">
          <MadeiraInternalLinks pathname="/market-report" />
        </div>
      </main>

      <Footer />
    </>
  );
}
