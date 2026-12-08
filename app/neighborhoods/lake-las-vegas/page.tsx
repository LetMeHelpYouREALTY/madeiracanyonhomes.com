import type { Metadata } from "next";
import MadeiraFunnelNeighborhood from "@/components/seo/MadeiraFunnelNeighborhood";

export const metadata: Metadata = {
  title: "Lake Las Vegas vs Madeira Canyon | Homes by Dr Jan Duffy",
  description:
    "Comparing Lake Las Vegas to Madeira Canyon Homes and Club Madeira in Henderson NV 89044. Call (702) 500-1955.",
  alternates: {
    canonical:
      "https://www.madeiracanyonhomes.com/neighborhoods/lake-las-vegas",
  },
};

export default function Page() {
  return (
    <MadeiraFunnelNeighborhood
      name="Lake Las Vegas"
      slug="lake-las-vegas"
      path="/neighborhoods/lake-las-vegas"
      heroKey="madeiraCanyon"
      contrast="Lake Las Vegas sits outside this site's exclusive Madeira Canyon focus. Use this page to decide whether Madeira Canyon Homes and Club Madeira in Henderson 89044 fit better — then tour with Dr. Jan Duffy."
      whyMadeira={[
        "Exclusive Madeira Canyon and Club Madeira representation",
        "Village-level CMAs with a Madeira Canyon specialist",
        "Buyer and seller guides written only for ZIP 89044 Madeira",
        "Live listings scoped to Madeira Canyon Homes for Sale",
      ]}
      faqs={[
        {
          question: "Should I buy in Lake Las Vegas or Madeira Canyon?",
          answer:
            "If you want Club Madeira, Madeira Canyon Park, and Anthem Highlands elevation, start with Madeira Canyon. Call (702) 500-1955 for a Madeira-matched plan.",
        },
      ]}
    />
  );
}
