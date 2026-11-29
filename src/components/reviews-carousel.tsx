"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, ExternalLink, Star, X } from "lucide-react";
import type { TripadvisorReview } from "@/lib/tripadvisor-reviews";
import { tripadvisorSummary } from "@/lib/tripadvisor-reviews";

type ReviewsProps = {
  reviews: TripadvisorReview[];
  sourceUrl: string;
  sourceLabel?: string;
};

function initials(name: string) {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("");
}

function Stars({ rating, size = 16 }: { rating: number; size?: number }) {
  return (
    <span className="inline-flex items-center gap-0.5" aria-label={`${rating} out of 5 stars`}>
      {Array.from({ length: 5 }).map((_, index) => (
        <Star
          key={index}
          size={size}
          aria-hidden="true"
          className={index < rating ? "text-[var(--brand-accent)]" : "text-[var(--hairline)]"}
          fill={index < rating ? "currentColor" : "none"}
        />
      ))}
    </span>
  );
}

function ReviewCard({
  review,
  onReadMore,
}: {
  review: TripadvisorReview;
  onReadMore: (review: TripadvisorReview) => void;
}) {
  return (
    <article className="flex h-full flex-col rounded-[var(--brand-radius)] border border-[var(--hairline)] bg-white p-5 shadow-[0_1px_2px_rgba(16,37,27,0.04)] sm:p-6">
      <div className="flex items-center justify-between gap-3">
        <span className="text-[0.7rem] font-medium uppercase tracking-[0.14em] text-[var(--brand-muted-text)]">
          {review.written ? `Written ${review.written}` : "Guest review"}
        </span>
        <Stars rating={review.rating} />
      </div>

      <h3 className="mt-3 line-clamp-2 text-fluid-base font-bold uppercase leading-snug tracking-[0.02em] text-[var(--foreground)]">
        {review.title || "Guest review"}
      </h3>

      <p className="mt-3 line-clamp-4 flex-1 text-fluid-sm leading-relaxed text-[var(--brand-muted-text)]">
        {review.body}
      </p>

      <div className="mt-5 flex items-center justify-between gap-3 border-t border-[var(--hairline)] pt-4">
        <div className="flex min-w-0 items-center gap-3">
          <span
            aria-hidden="true"
            className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-[var(--brand-primary)] text-fluid-xs font-bold text-white"
          >
            {initials(review.name)}
          </span>
          <span className="min-w-0">
            <span className="block truncate text-fluid-sm font-semibold text-[var(--foreground)]">
              {review.name}
            </span>
            <span className="block truncate text-fluid-xs text-[var(--brand-muted-text)]">
              {review.country || "Tripadvisor traveler"}
            </span>
          </span>
        </div>
        <button
          type="button"
          onClick={() => onReadMore(review)}
          className="flex-shrink-0 rounded-[var(--brand-button-radius)] border border-[var(--hairline)] px-3 py-2 text-fluid-xs font-semibold text-[var(--brand-secondary)] transition-colors hover:bg-[var(--brand-surface)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-accent)]"
        >
          Read more
        </button>
      </div>
    </article>
  );
}

function ReviewModal({
  review,
  sourceUrl,
  onClose,
}: {
  review: TripadvisorReview;
  sourceUrl: string;
  onClose: () => void;
}) {
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") onClose();
    }
    document.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-[rgba(16,37,27,0.55)] p-0 backdrop-blur-sm sm:items-center sm:p-6"
      role="presentation"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="review-modal-title"
        className="max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-t-[var(--brand-radius)] bg-white p-6 shadow-xl sm:rounded-[var(--brand-radius)] sm:p-8"
      >
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-3">
            <span
              aria-hidden="true"
              className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-full bg-[var(--brand-primary)] text-fluid-sm font-bold text-white"
            >
              {initials(review.name)}
            </span>
            <div>
              <p className="text-fluid-base font-bold text-[var(--foreground)]">{review.name}</p>
              <p className="text-fluid-xs text-[var(--brand-muted-text)]">
                {[review.country, review.written ? `Written ${review.written}` : null]
                  .filter(Boolean)
                  .join(" · ") || "Tripadvisor traveler"}
              </p>
            </div>
          </div>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label="Close review"
            className="rounded-full border border-[var(--hairline)] p-2 text-[var(--brand-muted-text)] transition-colors hover:bg-[var(--brand-surface)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-accent)]"
          >
            <X size={18} aria-hidden="true" />
          </button>
        </div>

        <div className="mt-5 flex flex-wrap items-center gap-3">
          <Stars rating={review.rating} size={18} />
          <span className="text-fluid-xs font-medium uppercase tracking-[0.14em] text-[var(--brand-muted-text)]">
            {review.visited || "Verified Tripadvisor review"}
          </span>
        </div>

        <h3
          id="review-modal-title"
          className="mt-4 text-fluid-xl font-bold uppercase leading-snug text-[var(--foreground)]"
        >
          {review.title || "Guest review"}
        </h3>

        <p className="mt-4 whitespace-pre-line text-fluid-base leading-relaxed text-[var(--foreground)]">
          {review.body}
        </p>

        <div className="mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--hairline)] pt-5">
          <span className="text-fluid-xs text-[var(--brand-muted-text)]">
            Posted on {review.written || "Tripadvisor"}
          </span>
          <a
            href={sourceUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-fluid-sm font-semibold text-[var(--brand-secondary)] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-accent)]"
          >
            View on Tripadvisor
            <ExternalLink size={14} aria-hidden="true" />
          </a>
        </div>
      </div>
    </div>
  );
}

export function ReviewsCarousel({ reviews, sourceUrl, sourceLabel = "Tripadvisor" }: ReviewsProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const [active, setActive] = useState<TripadvisorReview | null>(null);
  const [visibleCount, setVisibleCount] = useState(1);
  const [scrollState, setScrollState] = useState({ canLeft: false, canRight: false });

  useEffect(() => {
    function update() {
      const width = window.innerWidth;
      setVisibleCount(width >= 1024 ? 3 : width >= 640 ? 2 : 1);
    }
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  const updateScrollState = useCallback(() => {
    const container = containerRef.current;
    if (!container) return;
    setScrollState({
      canLeft: container.scrollLeft > 8,
      canRight: container.scrollLeft + container.offsetWidth < container.scrollWidth - 8,
    });
  }, []);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const frame = requestAnimationFrame(updateScrollState);
    const observer = new ResizeObserver(updateScrollState);
    observer.observe(container);

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
    };
  }, [updateScrollState, visibleCount]);

  function scrollByCards(direction: number) {
    const container = containerRef.current;
    if (!container) return;
    const cardStep = container.offsetWidth / visibleCount;
    container.scrollBy({ left: cardStep * direction, behavior: "smooth" });
  }

  const openReview = (review: TripadvisorReview) => {
    triggerRef.current = document.activeElement as HTMLButtonElement;
    setActive(review);
  };

  const closeReview = useCallback(() => {
    setActive(null);
    triggerRef.current?.focus();
  }, []);

  if (!reviews.length) return null;

  return (
    <div>
      <div className="mb-8 flex flex-col gap-4 border-b border-[var(--hairline)] pb-6 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-4">
          <p className="text-fluid-4xl font-black leading-none text-[var(--foreground)]">
            {tripadvisorSummary.rating.toFixed(1)}
          </p>
          <div>
            <Stars rating={5} size={18} />
            <p className="mt-1 text-fluid-sm font-semibold text-[var(--foreground)]">
              Excellent · {reviews.length} reviews on {sourceLabel}
            </p>
          </div>
        </div>
        <a
          href={sourceUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 self-start text-fluid-sm font-semibold text-[var(--brand-secondary)] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-accent)] sm:self-auto"
        >
          Read all reviews on {sourceLabel}
          <ExternalLink size={15} aria-hidden="true" />
        </a>
      </div>

      <div className="relative">
        <div
          ref={containerRef}
          onScroll={updateScrollState}
          className="carousel-container flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-smooth pb-2"
          style={{ scrollbarWidth: "none" }}
        >
          {reviews.map((review) => (
            <div
              key={review.id}
              className="w-full flex-shrink-0 snap-start sm:w-[calc((100%-1.25rem)/2)] lg:w-[calc((100%-2.5rem)/3)]"
            >
              <ReviewCard review={review} onReadMore={openReview} />
            </div>
          ))}
        </div>

        <button
          type="button"
          onClick={() => scrollByCards(-1)}
          disabled={!scrollState.canLeft}
          aria-label="Scroll reviews left"
          className="absolute left-0 top-1/2 hidden h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-[var(--hairline)] bg-white text-[var(--foreground)] shadow-md transition-colors hover:bg-[var(--brand-surface)] disabled:cursor-not-allowed disabled:opacity-40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-accent)] sm:flex"
        >
          <ArrowLeft size={18} aria-hidden="true" />
        </button>
        <button
          type="button"
          onClick={() => scrollByCards(1)}
          disabled={!scrollState.canRight}
          aria-label="Scroll reviews right"
          className="absolute right-0 top-1/2 hidden h-11 w-11 translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-[var(--hairline)] bg-white text-[var(--foreground)] shadow-md transition-colors hover:bg-[var(--brand-surface)] disabled:cursor-not-allowed disabled:opacity-40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-accent)] sm:flex"
        >
          <ArrowRight size={18} aria-hidden="true" />
        </button>
      </div>

      <p className="mt-4 text-center text-fluid-xs text-[var(--brand-muted-text)] sm:hidden">
        Swipe to see more reviews
      </p>

      {active && <ReviewModal review={active} sourceUrl={sourceUrl} onClose={closeReview} />}
    </div>
  );
}

export function ReviewsGrid({ reviews, sourceUrl, sourceLabel = "Tripadvisor" }: ReviewsProps) {
  const [active, setActive] = useState<TripadvisorReview | null>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);

  const closeReview = useCallback(() => {
    setActive(null);
    triggerRef.current?.focus();
  }, []);

  if (!reviews.length) return null;

  return (
    <div>
      <div className="mb-8 flex flex-col gap-4 border-b border-[var(--hairline)] pb-6 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-4">
          <p className="text-fluid-4xl font-black leading-none text-[var(--foreground)]">
            {tripadvisorSummary.rating.toFixed(1)}
          </p>
          <div>
            <Stars rating={5} size={18} />
            <p className="mt-1 text-fluid-sm font-semibold text-[var(--foreground)]">
              Excellent · {reviews.length} reviews on {sourceLabel}
            </p>
          </div>
        </div>
        <a
          href={sourceUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 self-start text-fluid-sm font-semibold text-[var(--brand-secondary)] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-accent)] sm:self-auto"
        >
          Read all reviews on {sourceLabel}
          <ExternalLink size={15} aria-hidden="true" />
        </a>
      </div>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {reviews.map((review) => (
          <ReviewCard
            key={review.id}
            review={review}
            onReadMore={(item) => {
              triggerRef.current = document.activeElement as HTMLButtonElement;
              setActive(item);
            }}
          />
        ))}
      </div>

      {active && <ReviewModal review={active} sourceUrl={sourceUrl} onClose={closeReview} />}
    </div>
  );
}