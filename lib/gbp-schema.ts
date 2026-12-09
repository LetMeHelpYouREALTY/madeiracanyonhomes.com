// Google Business Profile Schema Data
// Supports GBP ranking factors: Relevance, Distance, Prominence

import { getDrJanPhotoAbsoluteUrl } from "./agent-photo";
import { agentStats, siteConfig } from "./site-config";

export const businessInfo = {
  // NAP - Must match GBP exactly
  name: "Madeira Canyon | Homes by Dr Jan Duffy",
  address: {
    streetAddress: "Suite A, 2721 Bonaparte Ln",
    addressLocality: "Henderson",
    addressRegion: "NV",
    postalCode: "89044",
    addressCountry: "US",
  },
  phone: {
    display: "(702) 500-1955",
    tel: "+17025001955",
  },
  email: "DrDuffy@MadeiraCanyonHomes.com",
  url: siteConfig.url,

  // Business Details
  license: "S.0197614.LLC",
  priceRange: "$$",

  // Hours - Match GBP exactly
  hours: {
    monday: "09:00-18:00",
    tuesday: "09:00-18:00",
    wednesday: "09:00-18:00",
    thursday: "09:00-18:00",
    friday: "09:00-18:00",
    saturday: "10:00-16:00",
    sunday: "By Appointment",
  },

  // Geo coordinates for distance ranking (Club Madeira / Bonaparte Ln)
  geo: {
    latitude: 35.927504,
    longitude: -115.090006,
  },

  // Service areas - Start focused on Madeira Canyon / Henderson
  serviceAreas: [
    "Madeira Canyon, Henderson, NV",
    "Club Madeira, Henderson, NV",
    "Henderson, NV",
    "Anthem Highlands, NV",
    "Las Vegas, NV",
    "Clark County, NV",
  ],

  // Categories - Primary + Secondary for GBP
  categories: {
    primary: "Real Estate Agent",
    secondary: ["Real Estate Agency", "Real Estate Consultant"],
  },

  // Services - Each creates searchable fields in GBP
  services: [
    // Core Services
    {
      name: "Buyer Representation",
      description: "Full-service home buying assistance",
    },
    {
      name: "Seller Representation",
      description: "List and sell your home for top dollar",
    },
    { name: "Luxury Home Sales", description: "High-end properties $1M+" },
    // Niche Services (trigger intent phrases)
    {
      name: "California Relocation Services",
      description: "Helping CA buyers transition to Las Vegas",
    },
    {
      name: "55+ Community Specialist",
      description: "Sun City, Anthem, Del Webb communities",
    },
    {
      name: "First-Time Home Buyer Guidance",
      description: "FHA, VA, down payment assistance",
    },
    {
      name: "Probate Real Estate Sales",
      description: "Estate and probate property transactions",
    },
    {
      name: "Divorce Real Estate Sales",
      description: "Neutral representation for marital asset division",
    },
    {
      name: "Relocation Services",
      description: "Corporate and individual relocation assistance",
    },
    {
      name: "Investment Property Consulting",
      description: "Rental properties and investment analysis",
    },
    {
      name: "New Construction Representation",
      description: "Builder negotiations and buyer protection",
    },
    {
      name: "Military/VA Home Buying",
      description: "Specialized service for veterans",
    },
    {
      name: "Downsizing Consultation",
      description: "Transition to smaller, maintenance-free living",
    },
    {
      name: "Luxury Condo Sales",
      description: "High-rise and resort-style condominiums",
    },
  ],

  // Attributes for GBP - Fill out ALL available
  attributes: {
    // Accessibility (important for GBP)
    accessibility: [
      "Wheelchair accessible entrance",
      "Wheelchair accessible parking lot",
      "Wheelchair accessible restroom",
    ],
    // Service options
    serviceOptions: [
      "Online appointments",
      "Onsite services",
      "Same-day appointments",
    ],
    // Highlights
    highlights: ["Identifies as women-owned", "LGBTQ+ friendly", "Veteran-led"],
    // Offerings
    offerings: ["Free consultation", "Free estimates"],
    // Amenities
    amenities: ["Free Wi-Fi", "Free parking"],
    // Planning
    planning: ["Appointment required", "Accepts new clients"],
    // Payments (if applicable)
    payments: ["Credit cards", "Checks", "Wire transfer"],
  },

  // Social profiles for sameAs — keep in sync with lib/seo/agent-entity.ts
  socialProfiles: [
    "https://www.facebook.com/drjanduffy",
    "https://www.instagram.com/drjanduffy",
    "https://www.linkedin.com/in/drjanduffy",
    "https://www.youtube.com/@drjanduffy",
    "https://twitter.com/drjanduffy",
  ] as const,

  // Languages spoken
  languages: ["English", "Spanish"],

  // Payment methods accepted
  paymentAccepted: ["Credit Card", "Check", "Wire Transfer"],

  // Year established
  foundingDate: "2010",
};

// 750-word GBP Description (3 sections)
export const gbpDescription = {
  // Section 1: Who you are/mission (~250 words)
  whoWeAre: `Madeira Canyon | Homes by Dr Jan Duffy is the local real estate resource for buyers and sellers in Madeira Canyon and Club Madeira in Henderson, NV—the community known as Madeira Canyon Homes. Dr. Jan Duffy, REALTOR®, licensed since 2008 · 35 years in Las Vegas, focuses on this Anthem Highlands corridor with clear pricing comparisons, amenity knowledge, and practical next steps—not generic valley-wide marketing.

With $127M+ in Dr. Duffy Group career sales and hundreds of clients helped, Dr. Jan brings Madeira Canyon market insight from working this map daily. Whether you are comparing Club Madeira listings, reviewing HOA dues tied to Club Madeira HOA info, or relocating to Henderson for Nevada's tax advantages, you get data-backed guidance and a single point of contact.`,

  // Section 2: What/why - Value proposition (~250 words)
  whatWeDo: `What sets this practice apart is Madeira Canyon focus from a Las Vegas REALTOR®. Clients get current pricing for Club Madeira and surrounding Madeira Canyon villages, clear offer help, and honest advice—not sales pressure. Sellers get professional marketing; buyers get representation that costs them nothing when the seller’s side pays the commission.

Services include buyer and seller representation in Madeira Canyon / Club Madeira, Henderson market analysis, California relocation assistance, investment property consulting, new construction representation, and first-time buyer programs (FHA, VA, conventional, Nevada down-payment assistance).

Dr. Jan's approach: know the street-level inventory, match amenities (clubhouse, pool, fitness, courts) to your criteria, and stay on the file until closing.`,

  // Section 3: Where - Areas served (~250 words)
  whereWeServe: `Primary focus: Madeira Canyon and Club Madeira in Henderson, NV 89044—a named village in the Anthem Highlands corridor that buyers often research for Madeira Canyon Homes. Club Madeira is the separate guard-gated association inside Madeira Canyon; the main Madeira Canyon HOA is not marked gated on the City of Henderson HOA map. Nearby coverage includes Anthem Highlands, Green Valley, Inspirada, and the broader Henderson / Las Vegas Valley market when your search expands.

Hours Monday–Friday 9am–6pm, Saturday 10am–4pm, Sunday by appointment. Call (702) 500-1955 or email DrDuffy@MadeiraCanyonHomes.com. Start at madeiracanyonhomes.com for Madeira Canyon homes by Dr. Jan Duffy.`,

  /** Full GBP paste text (includes street address) — not for on-page body copy */
  whereWeServeGbpPaste: `Primary focus: Madeira Canyon and Club Madeira in Henderson, NV 89044—a named village in the Anthem Highlands corridor that buyers often research for Madeira Canyon Homes. Club Madeira is the separate guard-gated association inside Madeira Canyon; the main Madeira Canyon HOA is not marked gated on the City of Henderson HOA map. Nearby coverage includes Anthem Highlands, Green Valley, Inspirada, and the broader Henderson / Las Vegas Valley market when your search expands.

Office: Suite A, 2721 Bonaparte Ln, Henderson, NV 89044 (at The Club at Madeira Canyon clubhouse address). Hours Monday–Friday 9am–6pm, Saturday 10am–4pm, Sunday by appointment. Call (702) 500-1955 or email DrDuffy@MadeiraCanyonHomes.com. Start at madeiracanyonhomes.com for Madeira Canyon homes by Dr. Jan Duffy.`,
};

// FAQ Schema for GBP Q&A section
export const gbpFAQs = [
  {
    question: "What areas does Dr. Jan Duffy serve?",
    answer:
      "Primary focus is Madeira Canyon and Club Madeira in Henderson, NV (Madeira Canyon Homes), plus Anthem Highlands, Green Valley, Inspirada, and the broader Henderson / Las Vegas Valley market.",
  },
  {
    question: "Is this the Club Madeira HOA website?",
    answer:
      "No. The Club Madeira HOA has its own community website. Madeira Canyon Homes (MadeiraCanyonHomes.com) is Dr. Jan Duffy — for buying and selling in Madeira Canyon and Club Madeira. Use Search Homes for Sale to browse listings.",
  },
  {
    question: "Does Dr. Jan help buyers relocating from California?",
    answer:
      "Yes! California relocation is a specialty. Dr. Jan helps CA buyers understand Nevada's 0% state income tax advantage, compare home values (40-60% lower than comparable CA properties), and find the perfect Las Vegas neighborhood. Call (702) 500-1955 for California relocation assistance.",
  },
  {
    question: "What 55+ communities does Dr. Jan specialize in?",
    answer:
      "Dr. Jan specializes in Sun City Summerlin (Nevada's largest 55+ community with 7,700+ homes), Sun City Anthem in Henderson, Del Webb Lake Las Vegas, and Solera at Anthem. Each community offers different amenities and price points for active adult living.",
  },
  {
    question: "Does Dr. Jan help with new construction?",
    answer:
      "Yes! Dr. Jan provides free buyer's agent help for new construction purchases from builders like Toll Brothers, Lennar, and Century Communities. The builder pays the commission, but Dr. Jan works exclusively for you—protecting your interests during the build process.",
  },
  {
    question:
      "How does Dr. Jan help with probate or divorce real estate sales?",
    answer:
      "Dr. Jan handles sensitive transactions with discretion and professionalism. For probate sales, she coordinates with estate attorneys and ensures court compliance. For divorce sales, she provides neutral representation and works with both parties' attorneys. Call (702) 500-1955 for a confidential consultation.",
  },
  {
    question: "What is the average home price in Las Vegas in 2026?",
    answer:
      "Per Las Vegas REALTORS® MLS stats for November 2026, the Southern Nevada existing single-family median sale price was $476,000 (−2.7% year-over-year). Henderson city medians are typically near the high $480Ks; Madeira Canyon village summaries often run higher (neighborhood medians near ~$745K; Club Madeira often ~$900K–$1.3M+). Call Dr. Jan for a live CMA — figures move monthly.",
  },
  {
    question: "Does Dr. Jan work with first-time home buyers?",
    answer:
      "Absolutely! Dr. Jan guides first-time buyers through every step, including pre-approval, loan programs (FHA 3.5% down, VA 0% down, conventional options), Nevada down payment assistance programs, and new construction incentives. Free buyer consultations available.",
  },
  {
    question: "Why choose Dr. Jan Duffy over other agents?",
    answer:
      "Dr. Jan Duffy is a Las Vegas REALTOR® licensed since 2008 · 35 years in Las Vegas, with 500+ transactions and $127M+ in closed volume. You get world-class marketing and a REALTOR® known for integrity.",
  },
  {
    question: "How do I schedule a consultation with Dr. Jan Duffy?",
    answer:
      "Call or text (702) 500-1955 for immediate assistance, or email DrDuffy@MadeiraCanyonHomes.com. Monday-Friday 9am-6pm, Saturday 10am-4pm, Sunday by appointment.",
  },
  {
    question: "Does Dr. Jan help with investment properties in Las Vegas?",
    answer:
      "Yes! Dr. Jan provides investment property consulting including rental property analysis, cap rate calculations, short-term rental regulations, and multi-family opportunities across the Las Vegas Valley. Contact (702) 500-1955 for investment property guidance.",
  },
];

// Generate LocalBusiness Schema
export function generateLocalBusinessSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "RealEstateAgent",
    "@id": `${siteConfig.url.replace(/\/$/, "")}/#organization`,
    name: businessInfo.name,
    image: getDrJanPhotoAbsoluteUrl(siteConfig.url),
    url: businessInfo.url,
    telephone: businessInfo.phone.tel,
    email: businessInfo.email,
    priceRange: businessInfo.priceRange,
    address: {
      "@type": "PostalAddress",
      ...businessInfo.address,
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: businessInfo.geo.latitude,
      longitude: businessInfo.geo.longitude,
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: "Monday",
        opens: "09:00",
        closes: "18:00",
      },
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: "Tuesday",
        opens: "09:00",
        closes: "18:00",
      },
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: "Wednesday",
        opens: "09:00",
        closes: "18:00",
      },
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: "Thursday",
        opens: "09:00",
        closes: "18:00",
      },
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: "Friday",
        opens: "09:00",
        closes: "18:00",
      },
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: "Saturday",
        opens: "10:00",
        closes: "16:00",
      },
    ],
    areaServed: businessInfo.serviceAreas.map((area) => ({
      "@type": "City",
      name: area,
    })),
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Real Estate Services",
      itemListElement: businessInfo.services.map((service) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: service.name,
          description: service.description,
        },
      })),
    },
    sameAs: [
      "https://www.facebook.com/drjanduffy",
      "https://www.instagram.com/drjanduffy",
      "https://www.linkedin.com/in/drjanduffy",
    ],
  };
}

// Generate FAQPage Schema
export function generateFAQSchema(faqs = gbpFAQs) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}
