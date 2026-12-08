import Link from "next/link";
import {
  relatedLinksForPath,
  authorityCitations,
  type SpokeLink,
} from "@/lib/seo/linking-strategy";

type Props = {
  pathname: string;
  title?: string;
  links?: SpokeLink[];
  showCitations?: boolean;
};

/**
 * Contextual Madeira Canyon hub links — breaks flat nav-only equity (GSC ~22/page)
 * by adding in-content spoke → hub anchors with localized text.
 */
export default function MadeiraInternalLinks({
  pathname,
  title = "Explore Madeira Canyon Homes",
  links,
  showCitations = true,
}: Props) {
  const items = links ?? relatedLinksForPath(pathname);

  return (
    <section
      className="border border-[var(--mc-stone)]/25 bg-white p-6 md:p-8 my-12"
      aria-labelledby="madeira-internal-links-heading"
    >
      <h2
        id="madeira-internal-links-heading"
        className="font-display text-2xl text-[var(--mc-ink)] mb-2"
      >
        {title}
      </h2>
      <p className="text-sm text-[var(--mc-ink-muted)] mb-6 max-w-2xl">
        Hyperlocal Madeira Canyon resources for buyers and sellers in Henderson
        NV 89044 — Club Madeira, Videiras, and open Madeira.
      </p>
      <ul className="grid sm:grid-cols-2 gap-3 mb-8">
        {items.map((link) => (
          <li key={link.href}>
            <Link
              href={link.href}
              className="text-[var(--mc-copper-text)] font-medium no-underline hover:underline"
            >
              {link.anchor}
            </Link>
          </li>
        ))}
      </ul>
      {showCitations && (
        <div>
          <h3 className="text-sm uppercase tracking-widest text-[var(--mc-copper-text)] font-semibold mb-3">
            Authority sources
          </h3>
          <ul className="space-y-2 text-sm text-[var(--mc-ink-muted)]">
            {authorityCitations.map((c) => (
              <li key={c.href}>
                <a
                  href={c.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[var(--mc-ink)] font-medium underline-offset-2 hover:underline"
                >
                  {c.label}
                </a>
                {" — "}
                {c.note}
              </li>
            ))}
          </ul>
        </div>
      )}
    </section>
  );
}
