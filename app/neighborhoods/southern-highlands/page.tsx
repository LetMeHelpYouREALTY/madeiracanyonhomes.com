import type { Metadata } from "next";
import MadeiraFunnelNeighborhood from "@/components/seo/MadeiraFunnelNeighborhood";

export const metadata: Metadata = {
  title: "Southern Highlands vs Madeira Canyon | Henderson Luxury",
  description:
    "Southern Highlands vs Club Madeira / Madeira Canyon Homes — golf luxury vs Anthem Highlands elevation. Call (702) 500-1955.",
  alternates: {
    canonical:
      "https://www.madeiracanyonhomes.com/neighborhoods/southern-highlands",
  },
};

export default function SouthernHighlandsPage() {
  return (
    <MadeiraFunnelNeighborhood
      name="Southern Highlands"
      slug="southern-highlands"
      path="/neighborhoods/southern-highlands"
      heroKey="golf"
      contrast="Southern Highlands is southwest-valley golf luxury. Madeira Canyon Homes in Henderson 89044 center on Club Madeira and Anthem Highlands — the exclusive focus of this site."
      whyMadeira={[
        "Club Madeira gated living with valley views",
        "Closer Anthem / St. Rose patterns for many Henderson commuters",
        "Hyperlocal comps instead of multi-community averages",
        "Same village-level CMA process for Madeira Canyon Homes",
      ]}
      faqs={[
        {
          question: "Southern Highlands or Club Madeira?",
          answer:
            "Tour both if golf-course living is the priority. If you want Madeira Canyon Park and Club Madeira specifically, start with Madeira Canyon listings and call (702) 500-1955.",
        },
      ]}
    />
  );
}
