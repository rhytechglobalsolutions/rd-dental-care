
"use client";

import { useEffect, useState } from "react";
import { Star, Quote, ExternalLink } from "lucide-react";

type Review = {
  [key: string]: unknown;
};

type ReviewsData = {
  reviews: Review[];
  rating: number | null;
  totalReviews: number | null;
  googleMapsUrl: string | null;
};

export default function GoogleReviews() {
  const [data, setData] = useState<ReviewsData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    async function fetchReviews() {
      try {
        const response = await fetch("/api/google-reviews");

        if (!response.ok) throw new Error("Unable to load reviews");

        const result = await response.json();
        setData(result);
      } catch {
        setError(true);
      } finally {
        setLoading(false);
      }
    }

    fetchReviews();
  }, []);

  if (loading) {
    return (
      <div className="grid gap-5 md:grid-cols-2">
        {[1, 2].map((item) => (
          <div
            key={item}
            className="h-[300px] animate-pulse bg-white p-8"
          />
        ))}
      </div>
    );
  }

  if (error || !data) {
    return (
      <p className="bg-white p-8 text-sm text-[#778293]">
        Patient reviews are temporarily unavailable.
      </p>
    );
  }

 if (!Array.isArray(data?.reviews) || data.reviews.length === 0) {
  return (
    <p className="bg-white p-8 text-sm text-[#778293]">
      No reviews are currently available.
    </p>
  );
}

  return (
    <div>
      <div className="grid gap-5 md:grid-cols-2">
        {data.reviews.map((review, index) => (
          <article
            key={String(review.id ?? index)}
            className="flex min-h-[280px] flex-col justify-between bg-white p-8 md:p-10"
          >
            <div className="flex items-center justify-between">
              <div className="flex gap-1 text-[#C5A15C]">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    size={14}
                    fill={
                      i < Number(review.rating ?? 0)
                        ? "currentColor"
                        : "none"
                    }
                  />
                ))}
              </div>
              <Quote
                size={27}
                className="text-[#C5A15C]/30"
                strokeWidth={1}
              />
            </div>

            <p className="mt-8 text-lg leading-relaxed text-[#102B50]">
              {String(review.text ?? review.comment ?? "Review")}
            </p>

            <div className="mt-8 border-t border-[#102B50]/10 pt-5">
              <p className="text-xs font-bold uppercase tracking-wider text-[#102B50]">
                {String(review.authorName ?? review.author ?? "Google reviewer")}
              </p>
              <p className="mt-2 text-[10px] uppercase tracking-widest text-[#9AA2AD]">
                Google review
              </p>
            </div>
          </article>
        ))}
      </div>

      <div className="mt-5 flex flex-col justify-between gap-6 bg-[#102B50] p-8 text-white md:flex-row md:items-center">
        <div>
          <div className="flex gap-1 text-[#DFBF79]">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star key={i} size={14} fill="currentColor" />
            ))}
          </div>

          <p className="mt-3 text-3xl italic">
            {data.rating ?? "Google Reviews"}
          </p>

          <p className="mt-2 text-xs text-white/50">
            Based on {data.totalReviews ?? "available"} Google reviews
          </p>
        </div>

        {data.googleMapsUrl && (
          <a
            href={data.googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 border-b border-[#DFBF79]/50 pb-3 text-[10px] font-bold uppercase tracking-widest text-[#DFBF79] hover:text-white"
          >
            Read Google reviews
            <ExternalLink size={15} />
          </a>
        )}
      </div>
    </div>
  );
}
