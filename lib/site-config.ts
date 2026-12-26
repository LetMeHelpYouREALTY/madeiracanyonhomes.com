// Site Configuration - MadeiraCanyonHomes.com
// Berkshire Hathaway HomeServices Nevada Properties

export const siteConfig = {
  name: "Madeira Canyon | Homes by Dr Jan Duffy",
  fullName: "Berkshire Hathaway HomeServices Nevada Properties",
  tagline: "Luxury Madeira Canyon & Club Madeira Homes in Henderson, NV",
  /** Primary brand line for titles and Open Graph */
  brandLine: "Madeira Canyon | Homes by Dr Jan Duffy",
  brandName: "Berkshire Hathaway HomeServices",
  shortName: "BHHS",
  url: "https://www.madeiracanyonhomes.com",
  /** Primary SEO focus keyword: Madeira Canyon Homes (Club Madeira / Madeira Canyon searches) */
  primaryKeyword: "Madeira Canyon Homes",
  description:
    "Luxury Madeira Canyon Homes for sale — buy or sell Club Madeira, Videiras, and open Madeira with Dr. Jan Duffy, REALTOR®. Suite A, 2721 Bonaparte Ln, Henderson, NV 89044.",
  keywords: [
    "Madeira Canyon Homes",
    "Madeira Canyon Homes for Sale",
    "Madeira Canyon Homes Henderson NV",
    "Madeira Canyon Henderson Nevada",
    "Madeira Canyon Las Vegas",
    "Madeira Canyon Park",
    "Buy Madeira Canyon home",
    "Sell Madeira Canyon home",
    "Club Madeira homes",
    "Club Madeira Homes Henderson NV",
    "Club at Madeira Canyon Homes for Sale",
    "The Club at Madeira Canyon Henderson NV",
    "Club Madeira Henderson",
    "Videiras Henderson",
    "Madeira Canyon realtor",
    "Homes by Dr Jan Duffy",
  ],
};

export const agentInfo = {
  name: "Dr. Jan Duffy",
  title: "REALTOR®",
  license: "S.0197614.LLC",
  phone: "(702) 500-1955",
  phoneFormatted: "(702) 500-1955",
  phoneTel: "tel:+17025001955",
  email: "DrDuffy@MadeiraCanyonHomes.com",
  brokerage: "Berkshire Hathaway HomeServices Nevada Properties",
};

export const officeInfo = {
  name: "Madeira Canyon | Homes by Dr Jan Duffy",
  address: {
    street: "Suite A, 2721 Bonaparte Ln",
    city: "Henderson",
    state: "NV",
    zip: "89044",
    full: "Suite A, 2721 Bonaparte Ln, Henderson, NV 89044",
  },
  // Adjacent listing coords for Club Madeira / 272x Bonaparte Ln (Compass MLS)
  coordinates: {
    lat: 35.927504,
    lng: -115.090006,
  },
  phone: "(702) 500-1955",
  phoneTel: "tel:+17025001955",
};

// Market Statistics — Madeira Canyon village summaries (public, Dec 2026)
// Verify with a live CMA before quoting a specific address.
export const marketStats = {
  lastUpdated: "December 2026",
  madeiraCanyon: {
    medianPrice: 745000,
    medianPriceFormatted: "$745K",
    yearOverYearChange: "+8%",
    daysOnMarket: 45,
    priceBand: "$515K–$2M+",
    pricePerSqFt: 296,
    note: "Public 12-mo neighborhood median; Club Madeira and Videiras often trade higher.",
  },
  clubMadeira: {
    medianPrice: 1130000,
    medianPriceFormatted: "$1.13M",
    yearOverYearChange: "+2%",
    daysOnMarket: 45,
    priceBand: "$900K–$1.3M+",
    note: "The Club at Madeira Canyon — Q2 2026 public market summaries.",
  },
  // Valley figures (Las Vegas valley-wide, not Madeira Canyon): Las Vegas
  // REALTORS® November 2026 statistics, released 2026-12-08:
  // https://members.lasvegasrealtor.com/statistics/pdf/2026-11-GLVAR-Article.pdf
  lasVegas: {
    medianPrice: 476000,
    medianPriceFormatted: "$476,000",
    priceChange: "Down 2.7% from a year ago",
    condoMedianPriceFormatted: "$263,500",
    soldWithin60DaysPct: 69.2,
    singleFamilyForSale: 7753,
    totalSales: 1602,
    cashSalesPct: 26.7,
    monthsSupply: "Nearly 7",
    sourceNote: "Las Vegas REALTORS®, Las Vegas valley, November 2026",
  },
  // Madeira Canyon itself: Rechat market data (all residential), read
  // 2026-12-26. Counts only; monthly sales are too few for a steady median.
  madeiraCanyonRechat: {
    period: "November 2026",
    source: "Rechat market data",
    activeListings: 17,
    activeListingsYearAgo: 29,
    salesLast12Months: 67,
  },
  henderson: {
    medianPrice: 489990,
    medianPriceFormatted: "$490,000",
    yearOverYearChange: "-3.0%",
    daysOnMarket: 35,
    activeListings: 1922,
    sourceNote: "Henderson city closed median summaries, Nov 2026",
  },
  summerlin: {
    medianPrice: 625000,
    medianPriceFormatted: "$625,000",
    yearOverYearChange: "verify with CMA",
    daysOnMarket: 22,
    luxuryMedian: 1200000,
    luxuryMedianFormatted: "$1.2M",
  },
  luxury: {
    medianPrice: 1200000,
    medianPriceFormatted: "$1.2M",
    activeListings: 890,
    daysOnMarket: 45,
    pricePerSqFt: 385,
  },
};

// Agent Stats
export const agentStats = {
  servingSince: 2008,
  transactionsClosed: 500,
  volumeClosed: "$127M+",
  averageRating: 5.0,
  reviewCount: 50,
};

// Value Propositions
export const valuePropositions = {
  main: "When you work with Dr. Jan Duffy, you get a Las Vegas REALTOR® known for trust and ethical standards.",
  trust:
    "Dr. Jan Duffy has been licensed since 2008 · 35 years in Las Vegas, with 500+ transactions and a nationwide referral network.",
  expertise:
    "Licensed since 2008 · 35 years in Las Vegas with $127M+ in Dr. Duffy Group career sales, Dr. Jan Duffy combines deep local market knowledge with a long track record.",
};

// Neighborhoods served
export const neighborhoods = [
  {
    name: "Summerlin",
    slug: "summerlin",
    description:
      "Master-planned community with parks, trails, and nearby public schools",
    medianPrice: "$625,000",
    highlights: [
      "Red Rock views",
      "150+ parks",
      "Nearby public schools",
      "Golf courses",
    ],
  },
  {
    name: "Henderson",
    slug: "henderson",
    description:
      "Nevada's second-largest city with master-planned neighborhoods",
    medianPrice: "$490,000",
    highlights: [
      "Anthem Highlands corridor",
      "Named CCSD schools by address",
      "Lake Las Vegas",
      "Green Valley",
    ],
  },
  {
    name: "Green Valley",
    slug: "green-valley",
    description:
      "Central Henderson master-plan area with mature landscaping and retail corridors",
    medianPrice: "$520,000",
    highlights: ["Golf courses", "Walking trails", "Shopping", "Parks"],
  },
  {
    name: "The Ridges",
    slug: "the-ridges",
    description: "Ultra-luxury guard-gated community in Summerlin",
    medianPrice: "$2.5M",
    highlights: [
      "Custom estates",
      "Bear's Best Golf",
      "Strip views",
      "Guard-gated access",
    ],
  },
  {
    name: "Southern Highlands",
    slug: "southern-highlands",
    description: "Master-planned luxury community with championship golf",
    medianPrice: "$750,000",
    highlights: [
      "Golf community",
      "Guard-gated",
      "Mountain views",
      "Luxury amenities",
    ],
  },
  {
    name: "North Las Vegas",
    slug: "north-las-vegas",
    description: "Rapidly growing area with affordable new construction",
    medianPrice: "$385,000",
    highlights: ["New construction", "Affordable", "Growing area"],
  },
  {
    name: "Skye Canyon",
    slug: "skye-canyon",
    description: "Newer master-planned community in northwest Las Vegas",
    medianPrice: "$550,000",
    highlights: [
      "New homes",
      "Mountain views",
      "Modern amenities",
      "Nearby public schools",
    ],
  },
  {
    name: "Centennial Hills",
    slug: "centennial-hills",
    description: "Northwest Las Vegas community with mountain proximity",
    medianPrice: "$495,000",
    highlights: ["Mountain access", "Parks", "Shopping"],
  },
  {
    name: "Inspirada",
    slug: "inspirada",
    description: "Henderson master-planned community with resort-style living",
    medianPrice: "$525,000",
    highlights: [
      "Resort pools",
      "Walking trails",
      "New construction",
      "Nearby public schools",
    ],
  },
  {
    name: "Mountains Edge",
    slug: "mountains-edge",
    description: "Southwest Las Vegas master-planned community",
    medianPrice: "$475,000",
    highlights: [
      "Mountain views",
      "Parks",
      "Growing area",
      "Affordable luxury",
    ],
  },
];

// Services offered
export const services = [
  {
    name: "Home Buying",
    slug: "buyers",
    description:
      "Expert guidance through every step of the home buying process",
    icon: "Home",
  },
  {
    name: "Home Selling",
    slug: "sellers",
    description:
      "Maximize your home's value with professional marketing and negotiation",
    icon: "TrendingUp",
  },
  {
    name: "Luxury Homes",
    slug: "luxury-homes",
    description: "Specialized expertise in Las Vegas luxury real estate",
    icon: "Star",
  },
  {
    name: "New Construction",
    slug: "new-construction",
    description: "Free buyer's agent help for new home purchases",
    icon: "Building",
  },
  {
    name: "Investment Properties",
    slug: "investment-properties",
    description: "Strategic consulting for rental and investment opportunities",
    icon: "DollarSign",
  },
  {
    name: "Relocation",
    slug: "relocation",
    description: "Comprehensive relocation assistance for moves to Las Vegas",
    icon: "Truck",
  },
  {
    name: "Home Valuation",
    slug: "home-valuation",
    description: "Free property valuations using current market data",
    icon: "Calculator",
  },
  {
    name: "Market Analysis",
    slug: "market-report",
    description: "In-depth Las Vegas real estate market insights",
    icon: "BarChart",
  },
];

// Expert quotes from Dr. Jan Duffy
export const expertQuotes = {
  market: `"The Las Vegas market remains strong heading into 2026. We're seeing continued demand from California relocators and remote workers, but the days of 20 offers on every listing are behind us. Buyers finally have some negotiating power."`,
  buyers: `"My job isn't just to show you houses—it's to make sure you don't overpay, that you understand what you're buying, and that you're protected through every step of the transaction."`,
  sellers: `"Pricing your home correctly from day one is the single most important factor in getting top dollar. Overpriced homes sit, and every day on market costs you money."`,
  luxury: `"Luxury buyers expect discretion, market expertise, and flawless execution. In this price range, one wrong move can cost hundreds of thousands of dollars."`,
  investment: `"Las Vegas rental yields are among the best in the country right now. But you need to know which neighborhoods are appreciating and which have peaked."`,
  relocation: `"Moving to a new city is stressful enough. I handle everything from neighborhood tours to school research to contractor referrals so you can focus on your new beginning."`,
  newConstruction: `"Builders have sales agents who work for them, not you. Having your own buyer's agent costs you nothing but can save you tens of thousands in upgrades and negotiations."`,
  valueProposition: `"When clients ask why they should choose me, I tell them: you get a REALTOR® licensed since 2008 · 35 years in Las Vegas, world-class marketing, and someone who puts your interests first."`,
};

// Common FAQs
export const commonFAQs = {
  general: [
    {
      question: "Why should I choose Dr. Jan Duffy?",
      answer:
        "Dr. Jan Duffy is a Las Vegas REALTOR® licensed since 2008 · 35 years in Las Vegas, with 500+ transactions. When you're making the biggest purchase of your life, that trust matters.",
    },
    {
      question: "What areas does Dr. Jan Duffy cover?",
      answer:
        "Dr. Jan Duffy serves all of Las Vegas, Henderson, North Las Vegas, and surrounding areas, with specialized expertise in Summerlin, The Ridges, Skye Canyon, Southern Highlands, Green Valley, and Henderson's master-planned communities.",
    },
    {
      question: "How do REALTORS® get paid?",
      answer:
        "Commission structures are negotiable. Dr. Jan Duffy offers transparent pricing and will walk you through all costs before you sign anything. For buyers, our services are typically free as commissions are paid by the seller.",
    },
    {
      question: "What is Dr. Jan Duffy's experience in Las Vegas real estate?",
      answer:
        "Dr. Jan Duffy has been licensed since 2008 · 35 years in Las Vegas, backed by $127M+ in Dr. Duffy Group career sales and 500+ satisfied clients. Her expertise spans residential, luxury, investment, and new construction properties throughout Southern Nevada.",
    },
  ],
  buying: [
    {
      question: "How long does the home buying process take in Las Vegas?",
      answer:
        "Typically 30-45 days from offer acceptance to closing. Cash purchases can close in as little as 7-14 days. The timeline depends on financing, inspections, and other contingencies.",
    },
    {
      question: "Do I need a pre-approval before looking at homes?",
      answer:
        "Yes, a pre-approval letter is essential. It shows sellers you're serious and gives you a clear budget. Dr. Jan can connect you with trusted local lenders who offer competitive rates.",
    },
    {
      question: "How much do I need for a down payment?",
      answer:
        "Down payment requirements vary: FHA loans require 3.5%, conventional loans typically 3-20%, and VA/USDA loans may require 0% down. Dr. Jan can connect you with lenders who specialize in various loan programs.",
    },
  ],
  selling: [
    {
      question: "What is my home worth in today's Las Vegas market?",
      answer:
        "Home values depend on location, condition, size, and recent comparable sales. Dr. Jan provides free, comprehensive home valuations using current market data and her expertise as a REALTOR® licensed since 2008 · 35 years in Las Vegas.",
    },
    {
      question: "How long will it take to sell my home?",
      answer:
        "In November 2026, 69.2% of homes across the Las Vegas valley sold within 60 days (Las Vegas REALTORS®). Luxury homes may take longer. With nearly a seven-month supply, pricing strategy is crucial—overpriced homes can sit for months.",
    },
    {
      question: "What do I need to do to prepare my home for sale?",
      answer:
        "Dr. Jan provides a personalized preparation checklist for every listing. Generally, decluttering, minor repairs, fresh paint, and professional photography are the highest-ROI improvements.",
    },
  ],
};
