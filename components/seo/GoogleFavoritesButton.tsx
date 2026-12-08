"use client";

import { useEffect, useRef } from "react";

/**
 * Google Search Favorites control (Dec 2026).
 * Loads publisher.js only when the footer control nears the viewport so it
 * stays off the LCP critical path. Manual preferred-sources SDK rebinds after
 * App Router navigations (Footer remounts).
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
const PUBLISHER_SRC = "https://news.google.com/swg/js/v1/publisher.js";
const SCRIPT_ATTR = "data-google-favorites-publisher";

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

function ensurePublisherScript() {
  if (typeof document === "undefined") return;
  if (document.querySelector(`script[${SCRIPT_ATTR}]`)) return;

  const script = document.createElement("script");
  script.src = PUBLISHER_SRC;
  script.async = true;
  script.setAttribute(SCRIPT_ATTR, "1");
  script.setAttribute("preferred-sources-control", "manual");
  document.body.appendChild(script);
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
  const rootRef = useRef<HTMLDivElement>(null);
  const apiRef = useRef<PreferredSourceApi | null>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const attach = (api: PreferredSourceApi) => {
      api.init({ theme, lang: "en", label });
      apiRef.current = api;
    };

    const bindQueue = () => {
      const existing = window.PREFERRED_SOURCE;
      if (isPreferredSourceApi(existing)) {
        attach(existing);
        return;
      }
      const queue: PreferredSourceQueue = Array.isArray(existing)
        ? existing
        : [];
      queue.push(attach);
      window.PREFERRED_SOURCE = queue;
    };

    const activate = () => {
      ensurePublisherScript();
      bindQueue();
    };

    if (!("IntersectionObserver" in window)) {
      activate();
      return;
    }

    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          io.disconnect();
          activate();
        }
      },
      { rootMargin: "120px 0px" },
    );
    io.observe(root);

    return () => io.disconnect();
  }, [theme, label]);

  function handleClick() {
    if (apiRef.current) {
      apiRef.current.addPreferredSource();
      return;
    }
    ensurePublisherScript();
    window.open(FAVORITES_DEEPLINK, "_blank", "noopener,noreferrer");
  }

  return (
    <div
      ref={rootRef}
      className={`flex flex-col items-center gap-3 ${className}`}
    >
      <button
        type="button"
        onClick={handleClick}
        className="inline-flex min-h-11 items-center rounded-sm border border-white/30 bg-white/10 px-4 py-2.5 text-sm text-white hover:bg-white/20"
        aria-label="Add Madeira Canyon Homes as a Google Search favorite source"
      >
        Add source to favorites
      </button>
      <a
        href={FAVORITES_DEEPLINK}
        className="inline-flex min-h-11 items-center px-2 text-sm text-slate-300 underline underline-offset-2 hover:text-slate-100"
        rel="noopener noreferrer"
        target="_blank"
      >
        Or open Google Favorites
      </a>
    </div>
  );
}
