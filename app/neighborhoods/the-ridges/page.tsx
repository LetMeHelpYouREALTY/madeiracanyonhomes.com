import type { Metadata } from "next";
import MadeiraFunnelNeighborhood from "@/components/seo/MadeiraFunnelNeighborhood";

export const metadata: Metadata = {
  title: "The Ridges vs Club Madeira | Luxury Madeira Canyon Alternative",
  description:
    "Comparing The Ridges to Club Madeira luxury? See Madeira Canyon Homes pricing, gates, and valley views in Henderson 89044. Call (702) 500-1955.",
  keywords: [
    "The Ridges vs Club Madeira",
    "Club Madeira luxury homes",
    "Madeira Canyon luxury",
    "Henderson guard gated homes",
  ],
  alternates: {
    canonical: "https://www.madeiracanyonhomes.com/neighborhoods/the-ridges",
  },
};

export default function TheRidgesPage() {
  return (
    <MadeiraFunnelNeighborhood
      name="The Ridges"
      slug="the-ridges"
      path="/neighborhoods/the-ridges"
      heroKey="luxuryClub"
      contrast="The Ridges is ultra-luxury Summerlin. Club Madeira inside Madeira Canyon offers guard-gated Henderson living with clubhouse views — typically a lower entry than Ridges custom estates, with Madeira Canyon Homes as the exclusive focus of this site."
      whyMadeira={[
        "Club Madeira ~546-home gated village with resort clubhouse",
        "Public Club Madeira band often $900K–$1.3M+ vs multi-million Ridges customs",
        "Same-agent tours for Club Madeira view lots and remodeled Madeira resales",
        "NAP-aligned office: Suite A, 2721 Bonaparte Ln, Henderson, NV 89044",
      ]}
      faqs={[
        {
          question: "Is Club Madeira like The Ridges?",
          answer:
            "Both are gated luxury products, but Ridges is Summerlin ultra-custom territory. Club Madeira is Henderson Madeira Canyon — resort clubhouse, valley views, and a tighter public price band. This brokerage site only markets Madeira Canyon Homes.",
        },
        {
          question: "Where should luxury buyers start?",
          answer:
            "If Henderson 89044 and Club Madeira amenities fit, start with Madeira Canyon listings and a Club Madeira tour. Call (702) 500-1955.",
        },
      ]}
    />
  );
}
