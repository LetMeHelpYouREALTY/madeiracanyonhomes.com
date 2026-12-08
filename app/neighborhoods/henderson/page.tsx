import type { Metadata } from "next";
import MadeiraFunnelNeighborhood from "@/components/seo/MadeiraFunnelNeighborhood";

export const metadata: Metadata = {
  title: "Henderson Homes → Madeira Canyon | Dr. Jan Duffy",
  description:
    "Searching Henderson NV homes? Start with Madeira Canyon Homes and Club Madeira in ZIP 89044. Call (702) 500-1955.",
  alternates: {
    canonical: "https://www.madeiracanyonhomes.com/neighborhoods/henderson",
  },
};

export default function HendersonPage() {
  return (
    <MadeiraFunnelNeighborhood
      name="Henderson"
      slug="henderson"
      path="/neighborhoods/henderson"
      heroKey="henderson"
      contrast="Henderson is a large city. This brand is exclusively Madeira Canyon Homes inside Henderson — Club Madeira, Videiras, and open Madeira in 89044 — not citywide brokerage marketing."
      whyMadeira={[
        "Street-level expertise in one master-plan village, not 100+ Henderson HOAs",
        "Club Madeira luxury without diluting into unrelated zip codes",
        "Office inside the footprint: Suite A, 2721 Bonaparte Ln, Henderson, NV 89044",
        "Buyer and seller guides written only for Madeira Canyon",
      ]}
      faqs={[
        {
          question: "Do you sell all of Henderson?",
          answer:
            "MadeiraCanyonHomes.com is built for Madeira Canyon and Club Madeira. For those addresses, call (702) 500-1955. Citywide searches still funnel into Madeira Canyon representation here.",
        },
      ]}
    />
  );
}
