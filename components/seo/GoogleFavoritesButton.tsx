"use client";

import { useEffect, useRef } from "react";

/**
 * Google Search Favorites control (Dec 2026).
 * Uses manual preferred-sources SDK so the control re-binds after App Router
 * navigations (Footer remounts). Deeplink is the no-JS / pre-load fallback.
 * @see https://developers.google.com/search/docs/appearance/favorites
 */

type PreferredSourceApi = {
  init: (opts: {
    theme?: "light" | "dark";
    lang?: string;
    label?: "default" | "source" | "creator";
  }) => void;
  addPreferredSource: () => void;
};

type PreferredSourceQueue = Array<(api: PreferredSourceApi) => void>;

declare global {
  interface Window {
    PREFERRED_SOURCE?: PreferredSourceQueue | PreferredSourceApi;
  }
}

const FAVORITES_DEEPLINK =
  "https://www.google.com/preferences/favorites?q=https://www.madeiracanyonhomes.com";

function isPreferredSourceApi(
  value: PreferredSourceQueue | PreferredSourceApi | undefined,
): value is PreferredSourceApi {
  return (
    !!value &&
    !Array.isArray(value) &&
    typeof (value as PreferredSourceApi).init === "function" &&
    typeof (value as PreferredSourceApi).addPreferredSource === "function"
  );
}

export default function GoogleFavoritesButton({
  theme = "dark",
  label = "source",
  className = "",
}: {
  theme?: "light" | "dark";
  label?: "default" | "source" | "creator";
  className?: string;
}) {
  const apiRef = useRef<PreferredSourceApi | null>(null);

  useEffect(() => {
    const attach = (api: PreferredSourceApi) => {
      api.init({ theme, lang: "en", label });
      apiRef.current = api;
    };

    const existing = window.PREFERRED_SOURCE;
    if (isPreferredSourceApi(existing)) {
      attach(existing);
      return;
    }

    const queue: PreferredSourceQueue = Array.isArray(existing) ? existing : [];
    queue.push(attach);
    window.PREFERRED_SOURCE = queue;
  }, [theme, label]);

  function handleClick() {
    if (apiRef.current) {
      apiRef.current.addPreferredSource();
      return;
    }
    window.open(FAVORITES_DEEPLINK, "_blank", "noopener,noreferrer");
  }

  return (
    <div className={className}>
      <button
        type="button"
        onClick={handleClick}
        className="inline-flex items-center rounded-sm border border-white/30 bg-white/10 px-3 py-2 text-sm text-white hover:bg-white/20"
        aria-label="Add Madeira Canyon Homes as a Google Search favorite source"
      >
        Add source to favorites
      </button>
      <p className="mt-2 text-center text-xs text-slate-400">
        <a
          href={FAVORITES_DEEPLINK}
          className="underline underline-offset-2 hover:text-slate-200"
          rel="noopener noreferrer"
          target="_blank"
        >
          Or open Google Favorites
        </a>
      </p>
    </div>
  );
}
