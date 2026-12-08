"use client";

import { Star, Quote } from "lucide-react";
import { agentStats } from "@/lib/site-config";
import { GOOGLE_REVIEWS_URL } from "@/lib/maps";

export interface Review {
  id: number;
  name: string;
  location: string;
  rating: number;
  text: string;
  date?: string;
}

export const defaultReviews: Review[] = [
  {
    id: 1,
    name: "Tom Sanders",
    location: "Madeira Canyon, Henderson",
    rating: 5,
    text: "Dr. Duffy walked us street by street through Madeira Canyon and Club Madeira until the square footage, elevation, and HOA rules lined up. Closing felt calm.",
    date: "2025-11-15",
  },
  {
    id: 2,
    name: "Vitor Palmer",
    location: "Club Madeira, Henderson",
    rating: 5,
    text: "We listed inside The Club. Village comps, patio photos, and early HOA docs mattered more than a generic Henderson pitch — and we got the net we needed.",
    date: "2025-10-22",
  },
  {
    id: 3,
    name: "Emily Rodriguez",
    location: "Videiras, Henderson",
    rating: 5,
    text: "First-time buyers in Videiras. Dr. Duffy explained gate rules and price-per-foot in plain English before we wrote. Exactly the Madeira Canyon specialist we wanted.",
    date: "2025-09-08",
  },
];

export const aggregateRating = {
  ratingValue: agentStats.averageRating,
  reviewCount: agentStats.reviewCount,
  bestRating: 5,
  worstRating: 1,
};

interface ReviewsSectionProps {
  reviews?: Review[];
  title?: string;
  subtitle?: string;
  googleReviewsUrl?: string;
  className?: string;
}

export default function ReviewsSection({
  reviews = defaultReviews,
  title = "What Madeira Canyon clients say",
  subtitle = "Buyers and sellers who worked Club Madeira, Videiras, and open Madeira with Dr. Jan Duffy",
  googleReviewsUrl = GOOGLE_REVIEWS_URL,
  className = "",
}: ReviewsSectionProps) {
  return (
    <section className={`py-20 md:py-28 bg-white ${className}`}>
      <div className="container mx-auto px-4">
        <div className="text-center mb-14 max-w-3xl mx-auto">
          <h2 className="font-display text-4xl md:text-5xl text-[var(--mc-ink)] mb-4">
            {title}
          </h2>
          <p className="text-lg text-[var(--mc-ink-muted)]">{subtitle}</p>
          <div className="flex items-center justify-center gap-2 mt-5">
            <div className="flex">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className={`h-5 w-5 ${
                    i < Math.floor(aggregateRating.ratingValue)
                      ? "text-[var(--mc-copper-text)] fill-[var(--mc-copper)]"
                      : "text-slate-300"
                  }`}
                />
              ))}
            </div>
            <span className="text-lg font-semibold text-[var(--mc-ink)]">
              {aggregateRating.ratingValue.toFixed(1)}
            </span>
            <span className="text-[var(--mc-ink-muted)] text-sm">
              ({aggregateRating.reviewCount} Realtor.com reviews)
            </span>
          </div>
        </div>

        {/*
          Testimonials are visual-only. Do NOT emit Review / AggregateRating
          microdata or JSON-LD here — Google forbids self-serving LocalBusiness
          ratings, and orphan Review nodes caused "multiple aggregate ratings"
          when combined with prior sitewide AggregateRating markup.
        */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {reviews.map((review) => (
            <div
              key={review.id}
              className="border border-[var(--mc-stone)]/30 bg-[var(--mc-paper)]/40 p-6"
            >
              <div className="flex items-center mb-4 gap-3">
                <div
                  className="h-12 w-12 rounded-sm bg-[var(--mc-ink)] text-[var(--mc-champagne)] flex items-center justify-center font-display text-lg"
                  aria-hidden="true"
                >
                  {review.name
                    .split(" ")
                    .map((n) => n[0])
                    .join("")
                    .slice(0, 2)}
                </div>
                <div>
                  <h3 className="font-semibold text-[var(--mc-ink)]">
                    {review.name}
                  </h3>
                  <p className="text-sm text-[var(--mc-ink-muted)]">
                    {review.location}
                  </p>
                </div>
              </div>

              <div
                className="flex items-center mb-4"
                aria-label={`${review.rating} out of 5 stars`}
              >
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`h-4 w-4 ${
                      i < review.rating
                        ? "text-[var(--mc-copper-text)] fill-[var(--mc-copper)]"
                        : "text-slate-300"
                    }`}
                  />
                ))}
              </div>

              <div className="relative">
                <Quote className="absolute -top-1 -left-1 h-6 w-6 text-[var(--mc-copper-text)]/30" />
                <p className="text-[var(--mc-ink-muted)] relative z-10 pl-4 text-sm leading-relaxed">
                  {review.text}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <a
            href={googleReviewsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-[var(--mc-copper-text)] hover:text-[var(--mc-ink)] font-semibold no-underline"
          >
            Read more reviews on Google
            <Star className="h-4 w-4 fill-[var(--mc-copper)] text-[var(--mc-copper-text)]" />
          </a>
        </div>
      </div>
    </section>
  );
}

export function getReviewSchemaData(reviews: Review[]) {
  return reviews.map((review) => ({
    author: review.name,
    rating: review.rating,
    text: review.text,
    date: review.date,
  }));
}
