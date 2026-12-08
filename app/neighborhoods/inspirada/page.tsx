import type { Metadata } from "next";
import MadeiraFunnelNeighborhood from "@/components/seo/MadeiraFunnelNeighborhood";

export const metadata: Metadata = {
  title: "Inspirada vs Madeira Canyon | Henderson Neighborhood Guide",
  description:
    "Inspirada vs Madeira Canyon Homes — new construction vs elevated Anthem living and Club Madeira. Call Dr. Jan Duffy (702) 500-1955.",
  keywords: [
    "Inspirada vs Madeira Canyon",
    "Madeira Canyon Homes",
    "Henderson new construction vs resale",
  ],
  alternates: {
    canonical: "https://www.madeiracanyonhomes.com/neighborhoods/inspirada",
  },
};

export default function InspiradaPage() {
  return (
    <MadeiraFunnelNeighborhood
      name="Inspirada"
      slug="inspirada"
      path="/neighborhoods/inspirada"
      heroKey="pool"
      contrast="Inspirada leans newer construction and resort pools in Henderson. Madeira Canyon Homes emphasize elevation, trails, and Club Madeira — established Anthem Highlands living this site covers exclusively."
      whyMadeira={[
        "Established streetscapes with Madeira Canyon Park nearby",
        "Club Madeira gates and clubhouse for buyers who want that product",
        "Resale comps you can walk — not only builder models",
        "Direct compare page: Madeira Canyon vs Inspirada",
      ]}
      faqs={[
        {
          question: "Is Inspirada or Madeira Canyon better for new systems?",
          answer:
            "Inspirada often wins on newer mechanicals and builder warranties. Madeira Canyon wins on elevation, Club Madeira, and park access. Model total cost including HOA before you decide.",
        },
        {
          question: "Where is the side-by-side comparison?",
          answer:
            "See /compare/madeira-canyon-vs-inspirada or call (702) 500-1955 to tour both with Madeira Canyon representation focused on your end goal.",
        },
      ]}
    />
  );
}
