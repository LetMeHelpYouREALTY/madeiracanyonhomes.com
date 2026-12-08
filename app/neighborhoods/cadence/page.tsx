import type { Metadata } from "next";
import MadeiraFunnelNeighborhood from "@/components/seo/MadeiraFunnelNeighborhood";

export const metadata: Metadata = {
  title: "Cadence vs Madeira Canyon | Henderson Homes Comparison",
  description:
    "Cadence vs Madeira Canyon Homes — master-plan amenities vs Club Madeira and Anthem Highlands elevation. Call (702) 500-1955.",
  alternates: {
    canonical: "https://www.madeiracanyonhomes.com/neighborhoods/cadence",
  },
};

export default function CadencePage() {
  return (
    <MadeiraFunnelNeighborhood
      name="Cadence"
      slug="cadence"
      path="/neighborhoods/cadence"
      heroKey="courtyard"
      contrast="Cadence is a large east-Henderson master plan. Madeira Canyon Homes sit in Anthem Highlands 89044 with Club Madeira — the exclusive focus of MadeiraCanyonHomes.com."
      whyMadeira={[
        "Elevated Anthem Highlands setting with Madeira Canyon Park",
        "Club Madeira gated option inside the same master plan story",
        "Office nearby in Madeira Canyon for same-day Club Madeira tours",
        "Dedicated compare: Madeira Canyon vs Cadence",
      ]}
      faqs={[
        {
          question: "Cadence or Madeira Canyon for relocators?",
          answer:
            "Cadence suits buyers wanting a large amenity campus and newer pockets. Madeira Canyon suits buyers wanting Club Madeira and Anthem elevation. Call (702) 500-1955 for a matched Madeira Canyon tour plan.",
        },
      ]}
    />
  );
}
