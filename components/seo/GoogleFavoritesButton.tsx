"use client";

/**
 * Google Search Favorites button (Dec 2026).
 * Helps visitors favorite this site so content is more likely to appear as a
 * supporting link in AI Mode / AI Overviews for those users.
 * @see https://developers.google.com/search/docs/appearance/favorites
 */
export default function GoogleFavoritesButton({
  theme = "dark",
  label = "source",
  className = "",
}: {
  theme?: "light" | "dark";
  label?: "default" | "source" | "creator";
  className?: string;
}) {
  return (
    <div
      className={className}
      dangerouslySetInnerHTML={{
        __html: `<div google-favorites-btn data-theme="${theme}" data-label="${label}" data-lang="en"></div>`,
      }}
    />
  );
}
