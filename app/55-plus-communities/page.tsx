import type { Metadata } from "next";
import MadeiraFunnelNeighborhood from "@/components/seo/MadeiraFunnelNeighborhood";

export const metadata: Metadata = {
  title: "55+ Communities vs Madeira Canyon | Club Madeira Lifestyle",
  description:
    "Comparing 55+ Las Vegas communities to Madeira Canyon and Club Madeira? Hyperlocal Henderson 89044 guidance from Dr. Jan Duffy — (702) 500-1955.",
  alternates: {
    canonical: "https://www.madeiracanyonhomes.com/55-plus-communities",
  },
};

export default function FiftyPlusPage() {
  return (
    <MadeiraFunnelNeighborhood
      name="55+ Communities"
      slug="55-plus-communities"
      path="/55-plus-communities"
      heroKey="clubMadeiraClubhouse"
      contrast="Sun City and Del Webb communities serve age-qualified buyers. Madeira Canyon Homes — including Club Madeira — are not marketed here as 55+ products; this page exists to route you into Madeira Canyon when Anthem Highlands elevation and Club amenities fit better."
      whyMadeira={[
        "Club Madeira resort clubhouse without requiring a 55+ deed restriction narrative on this brand",
        "Full Madeira Canyon resale inventory for multi-generational households",
        "Same-agent CMAs if you are leaving a 55+ community for Madeira Canyon",
        "Office: Suite A, 2721 Bonaparte Ln, Henderson, NV 89044",
      ]}
      faqs={[
        {
          question: "Is Club Madeira a 55+ community?",
          answer:
            "Confirm current HOA occupancy rules in the Club Madeira packet before you buy — associations can differ by parcel. This site markets Madeira Canyon Homes generally; call (702) 500-1955 for document review.",
        },
        {
          question: "I live in Sun City — can you help me move to Madeira?",
          answer:
            "Yes. We price your Madeira Canyon or Club Madeira purchase against your timeline and coordinate the Madeira side from Bonaparte Lane.",
        },
      ]}
    />
  );
}
