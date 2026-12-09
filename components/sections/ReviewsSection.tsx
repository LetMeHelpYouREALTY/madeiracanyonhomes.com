"use client";

import { Star } from "lucide-react";
import { GOOGLE_REVIEWS_URL } from "@/lib/maps";

export interface Review {
  id: number;
  name: string;
  location: string;
  rating: number;
  text: string;
  date?: string;
}

/**
 * No default named quotes — fabricated testimonials are a compliance risk.
 * Pass verified reviews only when Marketing-Use approved (GBP Reviews tracker).
 */
export const defaultReviews: Review[] = [];

interface ReviewsSectionProps {
  reviews?: Review[];
  title?: string;
  subtitle?: string;
  googleReviewsUrl?: string;
  className?: string;
}

export default function ReviewsSection({
  reviews = defaultReviews,
  title = "Client reviews",
  subtitle = "Read verified Google reviews for Madeira Canyon | Homes by Dr Jan Duffy — then call (702) 500-1955 to tour Club Madeira, Videiras, or open Madeira.",
  googleReviewsUrl = GOOGLE_REVIEWS_URL,
  className = "",
}: ReviewsSectionProps) {
  const hasVerifiedReviews = reviews.length > 0;

  return (
    <section className={`py-20 md:py-28 bg-white ${className}`}>
      <div className="container mx-auto px-4">
        <div className="text-center mb-14 max-w-3xl mx-auto">
          <h2 className="font-display text-4xl md:text-5xl text-[var(--mc-ink)] mb-4">
            {title}
          </h2>
          <p className="text-lg text-[var(--mc-ink-muted)]">{subtitle}</p>
        </div>

        {/*
          Testimonials are visual-only. Do NOT emit Review / AggregateRating
          microdata or JSON-LD here — Google forbids self-serving LocalBusiness
          ratings, and orphan Review nodes caused "multiple aggregate ratings"
          when combined with prior sitewide AggregateRating markup.
        */}
        {hasVerifiedReviews ? (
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

                <p className="text-[var(--mc-ink-muted)] text-sm leading-relaxed">
                  {review.text}
                </p>
              </div>
            ))}
          </div>
        ) : (
          <div className="max-w-xl mx-auto text-center border border-[var(--mc-stone)]/30 bg-[var(--mc-paper)]/40 px-8 py-10">
            <div className="flex justify-center mb-4" aria-hidden="true">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className="h-6 w-6 text-[var(--mc-copper-text)] fill-[var(--mc-copper)]"
                />
              ))}
            </div>
            <p className="text-[var(--mc-ink-muted)] mb-6">
              We publish only Marketing-Use–approved client feedback. Open our
              Google Business Profile for the current review set.
            </p>
            <a
              href={googleReviewsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-[var(--mc-ink)] text-[var(--mc-champagne)] px-6 py-3 font-semibold no-underline hover:bg-[var(--mc-copper)] hover:text-[var(--mc-ink)] transition-colors"
            >
              View Google Reviews
              <Star className="h-4 w-4 fill-current" aria-hidden="true" />
            </a>
          </div>
        )}

        {hasVerifiedReviews && (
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
        )}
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
