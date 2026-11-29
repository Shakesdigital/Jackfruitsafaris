import type { Metadata } from "next";
import Link from "next/link";
import { HeroSection } from "@/components/hero-section";
import { Section } from "@/components/section";
import { ReviewsGrid } from "@/components/reviews-carousel";
import { pageHeroFallbacks } from "@/lib/content";
import { getAllReviews } from "@/lib/reviews";
import { tripadvisorSummary } from "@/lib/tripadvisor-reviews";
import {
  getPageHero,
  getPublishedPageContentSections,
} from "@/lib/cms-data";
import {
  getPageSection,
  getSectionLink,
} from "@/lib/cms-page-content";

export const dynamic = "force-dynamic";

export default async function ReviewsPage() {
  const [reviews, hero, pageSections] = await Promise.all([
    getAllReviews(),
    getPageHero("/reviews"),
    getPublishedPageContentSections("/reviews"),
  ]);
  const fallback = pageHeroFallbacks["/reviews"];
  const gridSection = getPageSection(pageSections, "review_grid");
  const quoteCtaSection = getPageSection(pageSections, "quote_cta");

  return (
    <>
      <HeroSection
        title={hero?.title || fallback?.title || "Hear From Travelers"}
        subtitle={hero?.subtitle || fallback?.subtitle || "Who Explored Uganda With Jackfruit Safaris"}
        intro={hero?.intro || fallback?.intro || "Verified reviews from travellers who explored Uganda with Jackfruit Safaris, imported from our Tripadvisor listing."}
        backgroundImage={hero?.background_image || fallback?.backgroundImage}
        ctaPrimary={{
          label: hero?.cta_primary || "Plan My Safari",
          href: hero?.cta_primary_href || "/request-quote",
        }}
        ctaSecondary={{
          label: hero?.cta_secondary || "View Safari Packages",
          href: hero?.cta_secondary_href || "/safaris",
        }}
        ariaLabel="Guest reviews"
      />
      {/* Introduction section with right-side image */}
      <Section
        eyebrow={gridSection?.subtitle || "Guest reviews"}
        title={gridSection?.title || "Hear from travelers"}
        intro={
          <p className="max-w-2xl text-fluid-lg leading-fluid-relaxed text-[var(--brand-muted-text)]">
            {hero?.intro || fallback?.intro || "Verified reviews from travellers who explored Uganda with Jackfruit Safaris, imported from our Tripadvisor listing."}
          </p>
        }
        introImage={hero?.intro_image || fallback?.introImage}
      />

      {/* Review cards — separate row below the intro */}
      <Section className="pt-0">
        <ReviewsGrid
          reviews={reviews}
          sourceUrl={tripadvisorSummary.url}
          sourceLabel={tripadvisorSummary.source}
        />
        <Link href={getSectionLink(quoteCtaSection, "href", "/request-quote")} className="mt-8 btn-h-responsive inline-flex rounded-full bg-[var(--brand-primary)] px-6 py-3 text-fluid-sm font-black text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-accent)]">
          {quoteCtaSection?.title || "Plan your trip"}
        </Link>
      </Section>
    </>
  );
}