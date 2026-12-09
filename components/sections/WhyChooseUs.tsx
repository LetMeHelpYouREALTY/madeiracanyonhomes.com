import {
  MapPin,
  FileText,
  Home,
  KeyRound,
  BarChart3,
  Shield,
} from "lucide-react";

const features = [
  {
    icon: MapPin,
    title: "Madeira Canyon only",
    description:
      "Club Madeira, Videiras, Vareda, and open Madeira streets — village comps, not valley averages.",
  },
  {
    icon: BarChart3,
    title: "Pricing for your street",
    description:
      "Price and buy against the right pocket of 89044. Elevation, views, and updates drive value here.",
  },
  {
    icon: FileText,
    title: "HOA package clarity",
    description:
      "Club Madeira and Madeira Canyon documents ordered early so escrow does not stall on rules or dues.",
  },
  {
    icon: KeyRound,
    title: "Same-day Madeira tours",
    description:
      "Showings and strategy meetings that start inside the Madeira Canyon footprint — not across the valley.",
  },
  {
    icon: Home,
    title: "Buy and sell under one roof",
    description:
      "Offer strategy, listing prep, and move-up timing for Madeira Canyon Homes clients who need both sides.",
  },
  {
    icon: Shield,
    title: "Career depth in Henderson",
    description:
      "Dr. Jan Duffy, REALTOR® — $127M+ career volume with a local Madeira Canyon focus.",
  },
];

export default function WhyChooseUs() {
  return (
    <section className="py-20 md:py-28 bg-[var(--mc-paper)]">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="max-w-3xl mb-14">
          <p className="text-sm uppercase tracking-[0.2em] text-[var(--mc-copper-text)] mb-3 font-semibold">
            Why Madeira Canyon Homes
          </p>
          <h2 className="font-display text-4xl md:text-5xl text-[var(--mc-ink)] mb-4">
            Focused on Madeira Canyon — not the whole valley
          </h2>
          <p className="text-lg text-[var(--mc-ink-muted)]">
            If you are buying or selling in Madeira Canyon, you need a realtor
            who works this map daily — not a valley-wide desk.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-12">
          {features.map((feature) => {
            const Icon = feature.icon;
            return (
              <div key={feature.title}>
                <div className="mb-4 text-[var(--mc-copper-text)]">
                  <Icon className="h-7 w-7" aria-hidden="true" />
                </div>
                <h3 className="font-display text-xl text-[var(--mc-ink)] mb-2">
                  {feature.title}
                </h3>
                <p className="text-[var(--mc-ink-muted)] text-sm leading-relaxed">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
