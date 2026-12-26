import Navbar from "@/components/layouts/Navbar";
import Footer from "@/components/layouts/Footer";
import RealScoutListings from "@/components/realscout/RealScoutListings";
import Link from "next/link";
import {
  Phone,
  Home as HomeIcon,
  DollarSign,
  Key,
  CheckCircle,
  Calendar,
  FileText,
  Users,
  TrendingUp,
  Building,
  Shield,
  HelpCircle,
} from "lucide-react";
import type { Metadata } from "next";
import PageHero from "@/components/sections/PageHero";
import { getHero } from "@/lib/hero-images";

export const metadata: Metadata = {
  title: "First-Time Home Buyers Las Vegas | Dr. Jan Duffy, REALTOR®",
  description:
    "First-time buyer in Las Vegas? Down payment assistance, builder incentives, and expert guidance from Dr. Jan Duffy. Call (702) 500-1955.",
  keywords: [
    "first time home buyer Las Vegas",
    "first time buyer Nevada",
    "down payment assistance Las Vegas",
    "FHA loans Las Vegas",
    "VA loans Las Vegas",
    "Berkshire Hathaway HomeServices first time buyer",
  ],
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "How much down payment do I need for my first home in Las Vegas?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Down payment requirements vary by loan type: FHA loans require 3.5% down, conventional loans can be as low as 3%, VA loans require 0% down for eligible veterans, and Nevada down payment assistance programs can help qualified buyers; amounts and income limits change, so ask for current terms.",
      },
    },
    {
      "@type": "Question",
      name: "What is the FHA loan limit in Las Vegas for 2026?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "HUD set the 2026 FHA loan limit for Clark County (Las Vegas, Henderson and North Las Vegas) at $541,287 for a single-family home. With 3.5% down, that covers a purchase price of about $560,000.",
      },
    },
    {
      "@type": "Question",
      name: "What neighborhoods are best for first-time buyers in Las Vegas?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Popular areas for first-time buyers include North Las Vegas ($408,000 median), Mountain's Edge ($482,450 median) and Centennial Hills ($470,000 median), per Rechat market data for November 2026. These areas offer new construction options, parks and freeway access.",
      },
    },
    {
      "@type": "Question",
      name: "Are there builder incentives for first-time buyers?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Often, yes. Builders commonly offer closing cost credits, rate buydowns and upgrade packages, but the amounts and deadlines change month to month and by community. Ask Dr. Jan for this month's offers before you visit a model home.",
      },
    },
  ],
};

export default function FirstTimeBuyersPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <Navbar />
      <PageHero
        title={"Your First Home in Las Vegas Starts Here"}
        subtitle={
          "Down payment assistance. Builder incentives. Expert guidance every step of the way."
        }
        image={getHero("buyers")}
      />
      <main className="pb-16">
        <div className="container mx-auto px-4">
          {/* Breadcrumb */}
          <div className="max-w-6xl mx-auto mb-6">
            <nav className="text-sm text-slate-500">
              <Link href="/" className="hover:text-blue-600">
                Home
              </Link>
              {" / "}
              <Link href="/buyers" className="hover:text-blue-600">
                Buyers
              </Link>
              {" / "}
              <span className="text-slate-900">First-Time Buyers</span>
            </nav>
          </div>

          <RealScoutListings />

          {/* Financing Options */}
          <section className="mb-16 max-w-5xl mx-auto">
            <h2 className="text-3xl font-bold text-slate-900 mb-8 text-center">
              First-Time Buyer Financing Options
            </h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="bg-white border border-slate-200 rounded-xl p-6 text-center">
                <div className="bg-blue-100 w-14 h-14 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl font-bold text-blue-600">3.5%</span>
                </div>
                <h3 className="font-bold text-slate-900 mb-2">FHA Loans</h3>
                <p className="text-sm text-slate-600 mb-3">
                  Only 3.5% down with credit scores as low as 580
                </p>
                <div className="text-xs text-slate-500">
                  2026 Clark County limit: $541,287 (HUD)
                </div>
              </div>
              <div className="bg-white border border-slate-200 rounded-xl p-6 text-center">
                <div className="bg-green-100 w-14 h-14 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl font-bold text-green-600">0%</span>
                </div>
                <h3 className="font-bold text-slate-900 mb-2">VA Loans</h3>
                <p className="text-sm text-slate-600 mb-3">
                  Zero down payment for eligible veterans & military
                </p>
                <div className="text-xs text-slate-500">No PMI required</div>
              </div>
              <div className="bg-white border border-slate-200 rounded-xl p-6 text-center">
                <div className="bg-purple-100 w-14 h-14 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl font-bold text-purple-600">3%</span>
                </div>
                <h3 className="font-bold text-slate-900 mb-2">Conventional</h3>
                <p className="text-sm text-slate-600 mb-3">
                  As low as 3% down with good credit (680+)
                </p>
                <div className="text-xs text-slate-500">
                  PMI removable at 20%
                </div>
              </div>
              <div className="bg-white border border-slate-200 rounded-xl p-6 text-center">
                <div className="bg-amber-100 w-14 h-14 rounded-full flex items-center justify-center mx-auto mb-4">
                  <DollarSign className="h-8 w-8 text-amber-600" />
                </div>
                <h3 className="font-bold text-slate-900 mb-2">
                  Down Payment Help
                </h3>
                <p className="text-sm text-slate-600 mb-3">
                  Nevada programs offer help; ask for current amounts
                </p>
                <div className="text-xs text-slate-500">
                  Income limits apply
                </div>
              </div>
            </div>
          </section>

          {/* Top Neighborhoods */}
          <section className="mb-16 bg-slate-50 rounded-2xl p-8 md:p-12 max-w-5xl mx-auto">
            <h2 className="text-3xl font-bold text-slate-900 mb-8 text-center">
              Best Neighborhoods for First-Time Buyers
            </h2>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="bg-white rounded-xl p-6 border border-slate-200">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-bold text-lg text-slate-900">
                    North Las Vegas
                  </h3>
                  <span className="bg-green-100 text-green-700 px-2 py-1 rounded text-xs font-semibold">
                    Best Value
                  </span>
                </div>
                <div className="text-2xl font-bold text-blue-600 mb-2">
                  $350K - $450K
                </div>
                <p className="text-slate-600 text-sm mb-4">
                  Most affordable new construction in the valley. Growing
                  rapidly with new schools, shopping, and infrastructure
                  investments.
                </p>
                <ul className="text-sm space-y-1 text-slate-700">
                  <li className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                    New construction from $350K
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                    FHA-friendly pricing
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                    Median $408,000 (Nov 2026)
                  </li>
                </ul>
                <Link
                  href="/neighborhoods/north-las-vegas"
                  className="block mt-4 text-blue-600 font-semibold hover:text-blue-700 text-sm"
                >
                  Explore North Las Vegas →
                </Link>
              </div>

              <div className="bg-white rounded-xl p-6 border border-slate-200">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-bold text-lg text-slate-900">
                    Mountains Edge
                  </h3>
                  <span className="bg-blue-100 text-blue-700 px-2 py-1 rounded text-xs font-semibold">
                    Great Parks
                  </span>
                </div>
                <div className="text-2xl font-bold text-blue-600 mb-2">
                  $380K - $480K
                </div>
                <p className="text-slate-600 text-sm mb-4">
                  Southwest Las Vegas near Exploration Peak Park, with mountain
                  views and easy freeway access. Median $482,450 in November
                  2026.
                </p>
                <ul className="text-sm space-y-1 text-slate-700">
                  <li className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                    Exploration Peak Park
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                    Mountain views
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                    Parks nearby
                  </li>
                </ul>
                <Link
                  href="/neighborhoods/mountains-edge"
                  className="block mt-4 text-blue-600 font-semibold hover:text-blue-700 text-sm"
                >
                  Explore Mountains Edge →
                </Link>
              </div>

              <div className="bg-white rounded-xl p-6 border border-slate-200">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-bold text-lg text-slate-900">
                    Centennial Hills
                  </h3>
                  <span className="bg-purple-100 text-purple-700 px-2 py-1 rounded text-xs font-semibold">
                    Near Red Rock
                  </span>
                </div>
                <div className="text-2xl font-bold text-blue-600 mb-2">
                  $470K Median
                </div>
                <p className="text-slate-600 text-sm mb-4">
                  Northwest Las Vegas near Centennial Hills Hospital, parks and
                  Red Rock Canyon. Median $470,000 across 156 sales in November
                  2026.
                </p>
                <ul className="text-sm space-y-1 text-slate-700">
                  <li className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                    Parks and trails
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                    Near outdoor recreation
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                    Medical facilities nearby
                  </li>
                </ul>
                <Link
                  href="/neighborhoods/centennial-hills"
                  className="block mt-4 text-blue-600 font-semibold hover:text-blue-700 text-sm"
                >
                  Explore Centennial Hills →
                </Link>
              </div>
            </div>
          </section>

          {/* Builder Incentives */}
          <section className="mb-16 bg-green-600 text-white rounded-2xl p-8 md:p-12 max-w-5xl mx-auto">
            <div className="flex items-center justify-center mb-6">
              <Building className="h-8 w-8 mr-3" />
              <h2 className="text-3xl font-bold">
                New Construction Incentives
              </h2>
            </div>
            <p className="text-center text-green-100 mb-8 max-w-2xl mx-auto">
              Builders often offer incentives that can lower your cost to buy a
              new home. Amounts and deadlines change month to month, so ask for
              this month&apos;s offers:
            </p>
            <div className="grid md:grid-cols-3 gap-6 mb-8">
              <div className="bg-white/10 rounded-xl p-6 text-center">
                <div className="text-2xl font-bold mb-2">
                  Closing Cost Credits
                </div>
                <p className="text-sm text-green-200 mt-2">
                  Money toward your closing costs
                </p>
              </div>
              <div className="bg-white/10 rounded-xl p-6 text-center">
                <div className="text-2xl font-bold mb-2">Rate Buydowns</div>
                <p className="text-sm text-green-200 mt-2">
                  A lower rate for a set time with the builder&apos;s lender
                </p>
              </div>
              <div className="bg-white/10 rounded-xl p-6 text-center">
                <div className="text-2xl font-bold mb-2">Upgrade Credits</div>
                <p className="text-sm text-green-200 mt-2">
                  Design center credits on select homes
                </p>
              </div>
            </div>
            <div className="text-center">
              <Link
                href="/new-construction"
                className="inline-flex items-center bg-white text-green-600 px-6 py-3 rounded-md font-bold hover:bg-green-50 transition-colors"
              >
                View Builder Incentives →
              </Link>
            </div>
          </section>

          {/* Rent vs Buy */}
          <section className="mb-16 max-w-5xl mx-auto">
            <h2 className="text-3xl font-bold text-slate-900 mb-8 text-center">
              Rent vs. Buy in Las Vegas
            </h2>
            <div className="grid md:grid-cols-2 gap-8">
              <div className="bg-red-50 border border-red-200 rounded-xl p-6">
                <h3 className="font-bold text-lg text-red-900 mb-4 flex items-center">
                  <HomeIcon className="h-5 w-5 mr-2" />
                  Renting example: $1,800/month
                </h3>
                <ul className="space-y-2 text-red-800">
                  <li>• No equity building</li>
                  <li>• Rent can rise at each renewal</li>
                  <li>• No mortgage interest deduction</li>
                  <li>• Landlord controls your living situation</li>
                  <li>• After 5 years at $1,800: $108,000 paid, no equity</li>
                </ul>
              </div>
              <div className="bg-green-50 border border-green-200 rounded-xl p-6">
                <h3 className="font-bold text-lg text-green-900 mb-4 flex items-center">
                  <Key className="h-5 w-5 mr-2" />
                  Buying example: about $2,440/month*
                </h3>
                <ul className="space-y-2 text-green-800">
                  <li>
                    • About $400/month goes to paying down the loan at first
                  </li>
                  <li>
                    • Principal and interest stay fixed on a fixed-rate loan
                  </li>
                  <li>
                    • Mortgage interest may be tax-deductible (ask a tax pro)
                  </li>
                  <li>• Freedom to customize your home</li>
                  <li>• After 5 years: about $24,700 of the loan paid off</li>
                </ul>
                <p className="text-xs text-green-600 mt-3">
                  *Example only, not a current rate: $400K home, 3.5% down,
                  30-year fixed loan at 6.5%, principal and interest only.
                  Taxes, insurance, HOA dues and FHA mortgage insurance are
                  extra. Freddie Mac&apos;s average 30-year fixed rate was 7.21%
                  the week of December 24, 2026; rates change weekly.
                </p>
              </div>
            </div>
          </section>

          {/* Timeline */}
          <section className="mb-16 max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold text-slate-900 mb-8 text-center">
              First-Time Buyer Timeline
            </h2>
            <div className="space-y-6">
              <div className="flex items-start">
                <div className="bg-blue-600 text-white w-10 h-10 rounded-full flex items-center justify-center font-bold mr-4 flex-shrink-0">
                  1
                </div>
                <div className="bg-white border border-slate-200 rounded-xl p-6 flex-grow">
                  <h3 className="font-bold text-slate-900 mb-2">
                    Get Pre-Approved (1-3 days)
                  </h3>
                  <p className="text-slate-600">
                    We connect you with trusted lenders who specialize in
                    first-time buyers. Know exactly what you can afford before
                    you start looking.
                  </p>
                </div>
              </div>
              <div className="flex items-start">
                <div className="bg-blue-600 text-white w-10 h-10 rounded-full flex items-center justify-center font-bold mr-4 flex-shrink-0">
                  2
                </div>
                <div className="bg-white border border-slate-200 rounded-xl p-6 flex-grow">
                  <h3 className="font-bold text-slate-900 mb-2">
                    Find Your Home (2-8 weeks)
                  </h3>
                  <p className="text-slate-600">
                    Dr. Jan shows you homes that fit your budget and wishlist.
                    She'll explain what to look for and help you avoid common
                    first-time buyer mistakes.
                  </p>
                </div>
              </div>
              <div className="flex items-start">
                <div className="bg-blue-600 text-white w-10 h-10 rounded-full flex items-center justify-center font-bold mr-4 flex-shrink-0">
                  3
                </div>
                <div className="bg-white border border-slate-200 rounded-xl p-6 flex-grow">
                  <h3 className="font-bold text-slate-900 mb-2">
                    Make an Offer & Negotiate (1-5 days)
                  </h3>
                  <p className="text-slate-600">
                    We craft a competitive offer and negotiate on your behalf.
                    Dr. Jan's experience means you don't overpay and get
                    favorable terms.
                  </p>
                </div>
              </div>
              <div className="flex items-start">
                <div className="bg-blue-600 text-white w-10 h-10 rounded-full flex items-center justify-center font-bold mr-4 flex-shrink-0">
                  4
                </div>
                <div className="bg-white border border-slate-200 rounded-xl p-6 flex-grow">
                  <h3 className="font-bold text-slate-900 mb-2">
                    Inspections & Due Diligence (10-14 days)
                  </h3>
                  <p className="text-slate-600">
                    Professional inspections ensure you know exactly what you're
                    buying. We negotiate repairs or credits if issues are found.
                  </p>
                </div>
              </div>
              <div className="flex items-start">
                <div className="bg-green-600 text-white w-10 h-10 rounded-full flex items-center justify-center font-bold mr-4 flex-shrink-0">
                  5
                </div>
                <div className="bg-white border border-slate-200 rounded-xl p-6 flex-grow">
                  <h3 className="font-bold text-slate-900 mb-2">
                    Close & Get Your Keys (30-45 days total)
                  </h3>
                  <p className="text-slate-600">
                    Sign the final paperwork, get your keys, and celebrate!
                    You're officially a homeowner.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* FAQ Section */}
          <section className="mb-16 max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold text-slate-900 mb-8 text-center">
              First-Time Buyer FAQs
            </h2>
            <div className="space-y-6">
              <div className="bg-white border border-slate-200 rounded-lg p-6">
                <h3 className="font-bold text-slate-900 mb-2 flex items-center">
                  <HelpCircle className="h-5 w-5 text-blue-600 mr-2" />
                  How much down payment do I need?
                </h3>
                <p className="text-slate-600">
                  Down payment requirements vary: FHA loans require 3.5%,
                  conventional can be as low as 3%, VA loans require 0% for
                  eligible veterans. Nevada assistance programs can help
                  qualified buyers; amounts and income limits change.
                </p>
              </div>
              <div className="bg-white border border-slate-200 rounded-lg p-6">
                <h3 className="font-bold text-slate-900 mb-2 flex items-center">
                  <HelpCircle className="h-5 w-5 text-blue-600 mr-2" />
                  What credit score do I need?
                </h3>
                <p className="text-slate-600">
                  FHA loans accept scores as low as 580 (3.5% down) or 500 (10%
                  down). Conventional loans typically require 620+. Better
                  scores mean better rates. Dr. Jan can connect you with lenders
                  who work with all credit situations.
                </p>
              </div>
              <div className="bg-white border border-slate-200 rounded-lg p-6">
                <h3 className="font-bold text-slate-900 mb-2 flex items-center">
                  <HelpCircle className="h-5 w-5 text-blue-600 mr-2" />
                  Do I pay for Dr. Jan's services as a buyer?
                </h3>
                <p className="text-slate-600">
                  No! Buyer's agent services are typically free to buyers—the
                  seller pays the commission. You get full professional buyer's
                  agent help at no cost to you.
                </p>
              </div>
              <div className="bg-white border border-slate-200 rounded-lg p-6">
                <h3 className="font-bold text-slate-900 mb-2 flex items-center">
                  <HelpCircle className="h-5 w-5 text-blue-600 mr-2" />
                  Should I buy new construction or resale?
                </h3>
                <p className="text-slate-600">
                  Both have advantages. New construction offers modern features,
                  warranties, and current builder incentives. Resales may have
                  established landscaping and lower HOA dues. Dr. Jan helps you
                  weigh options based on your specific situation.
                </p>
              </div>
            </div>
          </section>

          {/* Expert Quote */}
          <section className="mb-16 max-w-4xl mx-auto">
            <div className="bg-blue-50 border-l-4 border-blue-600 rounded-r-xl p-8">
              <blockquote className="text-lg text-slate-700 italic mb-4">
                "Buying your first home is exciting AND overwhelming. My job is
                to make it less overwhelming. I walk first-time buyers through
                every step, explain everything in plain English, and make sure
                you're confident in your decision. As a REALTOR® licensed since
                2008 · 35 years in Las Vegas, I have resources and connections
                built over a long career."
              </blockquote>
              <cite className="text-slate-900 font-semibold">
                — Dr. Jan Duffy, REALTOR®
              </cite>
            </div>
          </section>

          {/* CTA */}
          <section className="text-center bg-blue-600 text-white rounded-2xl p-8 md:p-12 max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Ready to Stop Renting?
            </h2>
            <p className="text-xl text-blue-100 mb-8">
              Let's talk about your options. Dr. Jan Duffy will help you
              understand what you can afford and create a plan to make
              homeownership happen.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="tel:+17025001955"
                className="inline-flex items-center justify-center bg-white text-blue-600 px-8 py-4 rounded-md font-bold text-lg hover:bg-blue-50 transition-colors"
              >
                <Phone className="h-5 w-5 mr-2" />
                Call/Text (702) 500-1955
              </a>
              <a
                href="https://calendly.com/drjanduffy/appointment"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center bg-blue-500 text-white px-8 py-4 rounded-md font-bold text-lg hover:bg-blue-400 transition-colors"
              >
                Schedule Free Consultation
              </a>
            </div>
          </section>
        </div>
        <div className="text-center text-sm text-slate-500 mt-8">
          Last Updated: December 26, 2026
        </div>
      </main>

      <Footer />
    </>
  );
}
