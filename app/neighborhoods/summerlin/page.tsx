import type { Metadata } from "next";
import MadeiraFunnelNeighborhood from "@/components/seo/MadeiraFunnelNeighborhood";

export const metadata: Metadata = {
  title: "Summerlin vs Madeira Canyon | Henderson Homes Comparison",
  description:
    "Comparing Summerlin to Madeira Canyon Homes? See Club Madeira, prices near $745K median, and why Henderson 89044 may fit. Call (702) 500-1955.",
  keywords: [
    "Summerlin vs Madeira Canyon",
    "Madeira Canyon Homes",
    "Club Madeira vs Summerlin",
    "Henderson vs Summerlin homes",
  ],
  alternates: {
    canonical: "https://www.madeiracanyonhomes.com/neighborhoods/summerlin",
  },
};

export default function SummerlinPage() {
  return (
    <MadeiraFunnelNeighborhood
      name="Summerlin"
      slug="summerlin"
      path="/neighborhoods/summerlin"
      heroKey="summerlin"
      contrast="Summerlin is a large west-valley master plan near Red Rock. Madeira Canyon is an elevated Henderson (89044) community with Club Madeira, Madeira Canyon Park, and Anthem Highlands access — this site specializes only in Madeira Canyon Homes."
      whyMadeira={[
        "Club Madeira guard-gated village with valley and Strip night views",
        "Neighborhood median near $745K with a $515K–$2M+ public band — verify with a live CMA",
        "Office on Bonaparte Lane inside the community footprint — Suite A, 2721 Bonaparte Ln",
        "Hyperlocal HOA packets for Club Madeira vs open Madeira before you write",
      ]}
      faqs={[
        {
          question: "Should I buy in Summerlin or Madeira Canyon?",
          answer:
            "Choose Summerlin for Red Rock west-valley living and Downtown Summerlin retail. Choose Madeira Canyon for Henderson 89044 elevation, Club Madeira amenities, and Anthem Highlands parks. Dr. Jan Duffy focuses representation on Madeira Canyon Homes.",
        },
        {
          question: "Is Madeira Canyon cheaper than Summerlin?",
          answer:
            "Medians overlap by product. Public Madeira Canyon summaries sit near $745K; Club Madeira often $900K–$1.3M+. Summerlin village medians vary widely. Compare same bed/bath and HOA, not citywide averages.",
        },
        {
          question: "Can Dr. Jan help if I started shopping Summerlin?",
          answer:
            "Yes — call (702) 500-1955. We map your criteria onto Madeira Canyon and Club Madeira inventory and tour from the Bonaparte Lane office.",
        },
      ]}
    />
  );
}
