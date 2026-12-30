import type { Metadata } from "next";
import MadeiraFunnelNeighborhood from "@/components/seo/MadeiraFunnelNeighborhood";

export const metadata: Metadata = {
  title: "Green Valley vs Madeira Canyon | Henderson Real Estate",
  description:
    "Green Valley vs Madeira Canyon Homes — mature Henderson living vs Club Madeira and Anthem Highlands. Call Dr. Jan Duffy (702) 500-1955.",
  alternates: {
    canonical: "https://www.madeiracanyonhomes.com/neighborhoods/green-valley",
  },
};

export default function GreenValleyPage() {
  return (
    <MadeiraFunnelNeighborhood
      name="Green Valley"
      slug="green-valley"
      path="/neighborhoods/green-valley"
      heroKey="henderson"
      contrast="Green Valley is central Henderson, with mature landscaping. Madeira Canyon is southern Anthem Highlands (89044) with Club Madeira — the only community this site markets in depth."
      whyMadeira={[
        "Club Madeira resort clubhouse and gated streets",
        "Newer Anthem-era housing stock vs older Green Valley pockets",
        "Trail and park access at Madeira Canyon Park",
        "Local pricing reports with a Madeira Canyon specialist",
      ]}
      faqs={[
        {
          question: "Is Madeira Canyon part of Green Valley?",
          answer:
            "No. Madeira Canyon is in the Anthem Highlands area of southern Henderson (ZIP 89044). Green Valley is a separate district. This site focuses on Madeira Canyon Homes only.",
        },
      ]}
    />
  );
}
