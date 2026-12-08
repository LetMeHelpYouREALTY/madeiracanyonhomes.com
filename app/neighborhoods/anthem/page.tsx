import type { Metadata } from "next";
import MadeiraFunnelNeighborhood from "@/components/seo/MadeiraFunnelNeighborhood";

export const metadata: Metadata = {
  title: "Anthem vs Madeira Canyon | Anthem Highlands Homes",
  description:
    "Anthem Highlands includes Madeira Canyon. Focus on Madeira Canyon Homes and Club Madeira with Dr. Jan Duffy — (702) 500-1955.",
  alternates: {
    canonical: "https://www.madeiracanyonhomes.com/neighborhoods/anthem",
  },
};

export default function AnthemPage() {
  return (
    <MadeiraFunnelNeighborhood
      name="Anthem"
      slug="anthem"
      path="/neighborhoods/anthem"
      heroKey="anthem"
      contrast="Anthem Highlands is the broader corridor. Madeira Canyon — including Club Madeira and Videiras — is the village this brand serves exclusively inside that corridor."
      whyMadeira={[
        "Madeira Canyon is the Anthem village we know street-by-street",
        "Club Madeira pricing and HOA clarity without valley-wide noise",
        "Compare guide: Madeira Canyon vs Anthem",
        "Listings search scoped to Madeira Canyon Homes for Sale",
      ]}
      faqs={[
        {
          question: "Is Madeira Canyon in Anthem?",
          answer:
            "Yes — Madeira Canyon sits in the Anthem Highlands area of Henderson. Buyers often search both terms. We represent Madeira Canyon Homes and Club Madeira specifically.",
        },
        {
          question: "Where should I start in Anthem Highlands?",
          answer:
            "Start with /neighborhoods/madeira-canyon and /neighborhoods/club-madeira, or call (702) 500-1955 with a Madeira Canyon specialist.",
        },
      ]}
    />
  );
}
