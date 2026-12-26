import Navbar from "@/components/layouts/Navbar";
import Footer from "@/components/layouts/Footer";
import RealScoutListings from "@/components/realscout/RealScoutListings";
import Link from "next/link";
import {
  Phone,
  TrendingUp,
  DollarSign,
  Building,
  BarChart,
  CheckCircle,
  Calculator,
} from "lucide-react";
import type { Metadata } from "next";
import PageHero from "@/components/sections/PageHero";
import { getHero } from "@/lib/hero-images";
import MadeiraInternalLinks from "@/components/seo/MadeiraInternalLinks";

export const metadata: Metadata = {
  title: "Las Vegas Investment Properties | Dr. Jan Duffy, REALTOR®",
  description:
    "Invest in Las Vegas real estate with Dr. Jan Duffy. Rental properties, ROI analysis, 1031 exchanges. No state income tax. Call (702) 500-1955.",
  keywords: [
    "Las Vegas investment property",
    "Las Vegas rental property",
    "Henderson real estate investing",
    "Nevada investment homes",
    "1031 exchange Las Vegas",
    "cash flow properties Las Vegas",
  ],
};

// Rechat market data, all homes, November 2026 (read 2026-12-26).
// Change is versus November 2025.
const investmentAreas = [
  {
    area: "North Las Vegas",
    median: "$408,000",
    change: "-4.0%",
    dom: 35,
    sold: 133,
  },
  {
    area: "Henderson",
    median: "$472,375",
    change: "-6.5%",
    dom: 37,
    sold: 238,
  },
  {
    area: "Centennial Hills",
    median: "$470,000",
    change: "+5.0%",
    dom: 37,
    sold: 156,
  },
  {
    area: "Mountain's Edge",
    median: "$482,450",
    change: "+7.4%",
    dom: 38,
    sold: 14,
  },
  {
    area: "Summerlin (ZIP 89135)",
    median: "$1,000,000",
    change: "+60.8%",
    dom: 45,
    sold: 35,
  },
];

export default function InvestmentPropertiesPage() {
  return (
    <>
      <Navbar />
      <PageHero
        title={"Las Vegas Investment Properties"}
        subtitle={
          "No state income tax and a large resale and rental market. See current prices by area and get a rent and return estimate on any home from Dr. Jan Duffy."
        }
        image={getHero("modern")}
      />
      <main className="pb-16">
        <div className="container mx-auto px-4">
          <RealScoutListings />

          {/* Why Las Vegas */}
          <section className="mb-16 bg-slate-900 text-white rounded-2xl p-8 md:p-12 max-w-5xl mx-auto">
            <h2 className="text-2xl font-bold mb-8 text-center">
              Why Invest in Las Vegas?
            </h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="text-center">
                <DollarSign className="h-12 w-12 text-green-400 mx-auto mb-3" />
                <h3 className="font-bold mb-1">No State Income Tax</h3>
                <p className="text-slate-400 text-sm">
                  Keep more of your rental income
                </p>
              </div>
              <div className="text-center">
                <TrendingUp className="h-12 w-12 text-blue-400 mx-auto mb-3" />
                <h3 className="font-bold mb-1">Softer Prices</h3>
                <p className="text-slate-400 text-sm">
                  Valley single-family median $476,000, down 2.7% from a year
                  ago (Las Vegas REALTORS®, November 2026)
                </p>
              </div>
              <div className="text-center">
                <Building className="h-12 w-12 text-purple-400 mx-auto mb-3" />
                <h3 className="font-bold mb-1">Growing Population</h3>
                <p className="text-slate-400 text-sm">Constant rental demand</p>
              </div>
              <div className="text-center">
                <BarChart className="h-12 w-12 text-yellow-400 mx-auto mb-3" />
                <h3 className="font-bold mb-1">Returns by Property</h3>
                <p className="text-slate-400 text-sm">
                  Ask for a rent and cap-rate estimate on any home
                </p>
              </div>
            </div>
          </section>

          {/* Market Stats */}
          <section className="mb-16 max-w-6xl mx-auto">
            <h2 className="text-3xl font-bold text-slate-900 mb-8 text-center">
              Prices in Popular Investment Areas | November 2026
            </h2>
            <div className="overflow-x-auto">
              <table className="w-full bg-white border border-slate-200 rounded-lg">
                <thead className="bg-slate-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-sm font-semibold text-slate-900">
                      Area
                    </th>
                    <th className="px-6 py-3 text-left text-sm font-semibold text-slate-900">
                      Median Sale Price
                    </th>
                    <th className="px-6 py-3 text-left text-sm font-semibold text-slate-900">
                      Change vs. Nov 2025
                    </th>
                    <th className="px-6 py-3 text-left text-sm font-semibold text-slate-900">
                      Days on Market
                    </th>
                    <th className="px-6 py-3 text-left text-sm font-semibold text-slate-900">
                      Homes Sold
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {investmentAreas.map((area, index) => (
                    <tr
                      key={area.area}
                      className={index % 2 === 0 ? "bg-white" : "bg-slate-50"}
                    >
                      <td className="px-6 py-4 font-medium text-slate-900">
                        {area.area}
                      </td>
                      <td className="px-6 py-4 text-slate-700">
                        {area.median}
                      </td>
                      <td className="px-6 py-4 text-slate-700">
                        {area.change}
                      </td>
                      <td className="px-6 py-4 text-slate-700">
                        {area.dom} days
                      </td>
                      <td className="px-6 py-4 text-slate-700">{area.sold}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-center text-slate-500 text-sm mt-4">
              All homes (houses, condos and townhomes), November 2026 · Source:
              Rechat market data, November 2026. One month in a single ZIP code
              can swing a lot. Rents, cap rates and returns vary by property;
              ask Dr. Jan for current rent comps on any home you&apos;re
              considering.
            </p>
          </section>

          {/* Expert Quote */}
          <section className="mb-16 max-w-4xl mx-auto">
            <div className="bg-slate-50 rounded-lg p-8">
              <blockquote className="text-lg text-slate-700 italic mb-4">
                "Las Vegas rental yields are among the best in the country right
                now. But you need to know which neighborhoods are appreciating
                and which have peaked. Not all zip codes perform equally—I help
                investors identify the properties with the best combination of
                cash flow and appreciation potential."
              </blockquote>
              <cite className="text-slate-900 font-semibold">
                — Dr. Jan Duffy, REALTOR®
              </cite>
            </div>
          </section>

          {/* Investment Services */}
          <section className="mb-16 max-w-5xl mx-auto">
            <h2 className="text-3xl font-bold text-slate-900 mb-8 text-center">
              Investment Property Services
            </h2>
            <div className="grid md:grid-cols-2 gap-6">
              {[
                "Property identification based on your criteria",
                "Cash flow and ROI analysis",
                "Neighborhood appreciation research",
                "Rental market comparisons",
                "1031 exchange coordination",
                "Property management referrals",
                "Multi-family opportunity sourcing",
                "Fix-and-flip opportunity identification",
                "Portfolio building strategy",
                "Out-of-state investor support",
              ].map((service) => (
                <div
                  key={service}
                  className="flex items-center bg-white p-4 rounded-lg border border-slate-200"
                >
                  <CheckCircle className="h-5 w-5 text-green-500 mr-3 flex-shrink-0" />
                  <span className="text-slate-700">{service}</span>
                </div>
              ))}
            </div>
          </section>

          {/* Investment Types */}
          <section className="mb-16 bg-blue-600 text-white rounded-2xl p-8 md:p-12 max-w-5xl mx-auto">
            <h2 className="text-2xl font-bold mb-8 text-center">
              Investment Strategies We Support
            </h2>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="bg-blue-700 rounded-lg p-6">
                <h3 className="font-bold text-lg mb-2">Buy & Hold Rentals</h3>
                <p className="text-blue-200 text-sm">
                  Long-term wealth building through rental income and
                  appreciation. Ideal for passive investors seeking steady cash
                  flow.
                </p>
              </div>
              <div className="bg-blue-700 rounded-lg p-6">
                <h3 className="font-bold text-lg mb-2">Fix & Flip</h3>
                <p className="text-blue-200 text-sm">
                  Value-add opportunities for active investors. We identify
                  underpriced properties with renovation potential.
                </p>
              </div>
              <div className="bg-blue-700 rounded-lg p-6">
                <h3 className="font-bold text-lg mb-2">Short-Term Rentals</h3>
                <p className="text-blue-200 text-sm">
                  Vacation rental opportunities in tourist-friendly areas.
                  Higher yields with active management.
                </p>
              </div>
            </div>
          </section>

          {/* Detailed Investment Analysis */}
          <section className="mb-16 max-w-5xl mx-auto">
            <h2 className="text-3xl font-bold text-slate-900 mb-8 text-center">
              Understanding Las Vegas Investment Metrics
            </h2>
            <div className="prose prose-lg max-w-none text-slate-700 mb-8">
              <p>
                Successful real estate investing requires understanding key
                metrics and how they apply to the Las Vegas market specifically.
                Dr. Jan Duffy provides detailed analysis on every property,
                helping you make data-driven decisions rather than emotional
                ones.
              </p>
            </div>
            <div className="grid md:grid-cols-2 gap-8">
              <div className="bg-white border border-slate-200 rounded-xl p-6">
                <Calculator className="h-8 w-8 text-blue-600 mb-4" />
                <h3 className="font-bold text-lg text-slate-900 mb-2">
                  Cap Rate (Capitalization Rate)
                </h3>
                <p className="text-slate-600 text-sm mb-4">
                  Net Operating Income ÷ Property Value. It shows the yearly
                  return before any loan. Cap rates differ by street, home type
                  and rent, so check them home by home.
                </p>
                <div className="bg-slate-50 rounded p-3 text-sm">
                  <strong>Example (made-up numbers):</strong> $485K home with
                  $21,800 a year net income = ~4.5% cap rate
                </div>
              </div>
              <div className="bg-white border border-slate-200 rounded-xl p-6">
                <TrendingUp className="h-8 w-8 text-green-600 mb-4" />
                <h3 className="font-bold text-lg text-slate-900 mb-2">
                  Cash-on-Cash Return
                </h3>
                <p className="text-slate-600 text-sm mb-4">
                  Annual cash flow ÷ Cash invested. It shows what your own money
                  earns after the loan payment, so it changes with your rate and
                  down payment.
                </p>
                <div className="bg-slate-50 rounded p-3 text-sm">
                  <strong>Example (made-up numbers):</strong> $121K down on a
                  $485K property with $400/mo net = 4% cash-on-cash
                </div>
              </div>
              <div className="bg-white border border-slate-200 rounded-xl p-6">
                <BarChart className="h-8 w-8 text-purple-600 mb-4" />
                <h3 className="font-bold text-lg text-slate-900 mb-2">
                  Total Return
                </h3>
                <p className="text-slate-600 text-sm mb-4">
                  Cash flow + price change + loan paydown + tax benefits. Prices
                  can fall as well as rise: the valley single-family median was
                  down 2.7% from a year earlier in November 2026 (Las Vegas
                  REALTORS®).
                </p>
                <div className="bg-slate-50 rounded p-3 text-sm">
                  <strong>Note:</strong> Tax benefits include depreciation,
                  mortgage interest, and expense deductions
                </div>
              </div>
              <div className="bg-white border border-slate-200 rounded-xl p-6">
                <DollarSign className="h-8 w-8 text-amber-600 mb-4" />
                <h3 className="font-bold text-lg text-slate-900 mb-2">
                  Price-to-Rent Ratio
                </h3>
                <p className="text-slate-600 text-sm mb-4">
                  Property price ÷ Annual rent. A lower ratio means the rent
                  covers more of the price. Compare it across the homes you are
                  considering, using current rent comps.
                </p>
                <div className="bg-slate-50 rounded p-3 text-sm">
                  <strong>Example (made-up numbers):</strong> $385K ÷
                  $23,400/year = 16.5 ratio
                </div>
              </div>
            </div>
          </section>

          {/* Neighborhood Deep Dives */}
          <section className="mb-16 bg-slate-50 rounded-2xl p-8 md:p-12 max-w-5xl mx-auto">
            <h2 className="text-3xl font-bold text-slate-900 mb-8 text-center">
              Las Vegas Investment Neighborhoods: Deep Dive
            </h2>
            <div className="space-y-6">
              <div className="bg-white rounded-xl p-6">
                <h3 className="font-bold text-xl text-slate-900 mb-2">
                  North Las Vegas
                </h3>
                <p className="text-slate-600 mb-4">
                  <strong>Best for: Cash flow investors.</strong> Lower entry
                  prices than Henderson or Summerlin: the November 2026 median
                  was $408,000 across 133 sales (Rechat market data). Large
                  employers such as Amazon and Fanatics have warehouses and
                  offices in the area.
                </p>
                <div className="grid grid-cols-3 gap-4 text-sm">
                  <div>
                    <span className="font-medium">Entry:</span> $350K-$450K
                  </div>
                  <div>
                    <span className="font-medium">Rent:</span> Ask for current
                    comps
                  </div>
                  <div>
                    <span className="font-medium">Days on market:</span> 35 (Nov
                    2026)
                  </div>
                </div>
              </div>
              <div className="bg-white rounded-xl p-6">
                <h3 className="font-bold text-xl text-slate-900 mb-2">
                  Henderson
                </h3>
                <p className="text-slate-600 mb-4">
                  <strong>Best for: Balanced investors.</strong> Mid-range
                  prices with many sales to compare: the November 2026 median
                  was $472,375, down 6.5% from a year earlier, across 238 sales
                  (Rechat market data).
                </p>
                <div className="grid grid-cols-3 gap-4 text-sm">
                  <div>
                    <span className="font-medium">Entry:</span> $450K-$600K
                  </div>
                  <div>
                    <span className="font-medium">Rent:</span> Ask for current
                    comps
                  </div>
                  <div>
                    <span className="font-medium">Days on market:</span> 37 (Nov
                    2026)
                  </div>
                </div>
              </div>
              <div className="bg-white rounded-xl p-6">
                <h3 className="font-bold text-xl text-slate-900 mb-2">
                  Summerlin
                </h3>
                <p className="text-slate-600 mb-4">
                  <strong>Best for: Higher-price rentals.</strong> Higher entry
                  prices mean rent covers less of the price, so returns depend
                  on the home. ZIP 89135&apos;s November 2026 median was
                  $1,000,000 across 35 sales (Rechat market data). Amenities
                  include Downtown Summerlin, trails and parks.
                </p>
                <div className="grid grid-cols-3 gap-4 text-sm">
                  <div>
                    <span className="font-medium">Entry:</span> $550K-$800K
                  </div>
                  <div>
                    <span className="font-medium">Rent:</span> Ask for current
                    comps
                  </div>
                  <div>
                    <span className="font-medium">Days on market:</span> 45 (ZIP
                    89135, Nov 2026)
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* 1031 Exchange Section */}
          <section className="mb-16 max-w-5xl mx-auto">
            <h2 className="text-3xl font-bold text-slate-900 mb-8 text-center">
              1031 Exchanges in Las Vegas
            </h2>
            <div className="bg-white border border-slate-200 rounded-xl p-8">
              <p className="text-slate-700 mb-6">
                A 1031 exchange lets you defer capital gains taxes by
                reinvesting proceeds from a sold investment property into a
                "like-kind" replacement property. Las Vegas is a popular
                destination for 1031 exchanges due to no state income tax, and a
                large market of homes to choose from.
              </p>
              <div className="grid md:grid-cols-2 gap-6 mb-6">
                <div>
                  <h3 className="font-bold text-slate-900 mb-3">
                    Key Deadlines
                  </h3>
                  <ul className="space-y-2 text-slate-700">
                    <li className="flex items-start">
                      <CheckCircle className="h-5 w-5 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                      <div>
                        <strong>45 days:</strong> Identify replacement
                        properties
                      </div>
                    </li>
                    <li className="flex items-start">
                      <CheckCircle className="h-5 w-5 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                      <div>
                        <strong>180 days:</strong> Close on replacement property
                      </div>
                    </li>
                    <li className="flex items-start">
                      <CheckCircle className="h-5 w-5 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                      <div>
                        <strong>Day 1:</strong> Begin with qualified
                        intermediary
                      </div>
                    </li>
                  </ul>
                </div>
                <div>
                  <h3 className="font-bold text-slate-900 mb-3">
                    Why Las Vegas for 1031s?
                  </h3>
                  <ul className="space-y-2 text-slate-700">
                    <li className="flex items-start">
                      <CheckCircle className="h-5 w-5 text-blue-500 mr-2 mt-0.5 flex-shrink-0" />
                      <div>No state income tax on rental income</div>
                    </li>
                    <li className="flex items-start">
                      <CheckCircle className="h-5 w-5 text-blue-500 mr-2 mt-0.5 flex-shrink-0" />
                      <div>Many sales each month to compare prices against</div>
                    </li>
                    <li className="flex items-start">
                      <CheckCircle className="h-5 w-5 text-blue-500 mr-2 mt-0.5 flex-shrink-0" />
                      <div>Rent comps available for every area</div>
                    </li>
                  </ul>
                </div>
              </div>
              <p className="text-slate-600 text-sm">
                Dr. Jan works with qualified intermediaries and can help
                identify replacement properties within the 45-day window. Her
                nationwide referral network is invaluable for clients exchanging
                into or out of Las Vegas.
              </p>
            </div>
          </section>

          {/* FAQ */}
          <section className="mb-16 max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold text-slate-900 mb-8 text-center">
              Investment Property FAQs
            </h2>
            <div className="space-y-4">
              {[
                {
                  q: "What returns can I expect from Las Vegas rental property?",
                  a: "Returns depend on the home, its rent and your loan, so there is no single number. Prices can also fall: the valley single-family median was down 2.7% from a year earlier in November 2026 (Las Vegas REALTORS®). Dr. Jan provides a rent and return estimate on any property you're considering.",
                },
                {
                  q: "Do you help out-of-state investors?",
                  a: "Yes! Many of Dr. Jan's investment clients are out-of-state buyers. She provides video tours, detailed market analysis, and coordinates with property managers so you can invest remotely with confidence.",
                },
                {
                  q: "Can you help with 1031 exchanges?",
                  a: "Absolutely. Dr. Jan works with qualified intermediaries and can help identify replacement properties within the 45-day identification window. Her nationwide referral network is particularly valuable for exchanging into or out of Las Vegas.",
                },
                {
                  q: "What's the best area for investment properties?",
                  a: "It depends on your strategy. Lower prices, like North Las Vegas at a $408,000 median in November 2026, let rent cover more of the price. Higher-price areas like Summerlin cost more to enter. Henderson sits in between at $472,375 (all figures Rechat market data, November 2026). Dr. Jan compares rents and prices for your goals.",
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
          <section className="text-center bg-slate-900 text-white rounded-2xl p-8 md:p-12 max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Ready to Invest in Las Vegas?
            </h2>
            <p className="text-xl text-slate-300 mb-8">
              Get expert guidance on Las Vegas investment properties from Dr.
              Jan Duffy.
            </p>
            <a
              href="tel:+17025001955"
              className="inline-flex items-center bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-md font-bold text-lg transition-colors"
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
        <div className="container mx-auto px-4 max-w-5xl">
          <MadeiraInternalLinks pathname="/investment-properties" />
        </div>
      </main>

      <Footer />
    </>
  );
}
