import type { Metadata } from "next";
import Link from "next/link";
import { Filter, SlidersHorizontal } from "lucide-react";
import { QuoteForm } from "@/components/quote-form";
import { CmsRichText } from "@/components/cms-rich-text";
import { HeroSection } from "@/components/hero-section";
import { SafariCard } from "@/components/safari-card";
import { Section } from "@/components/section";
import { safaris as hardcodedSafaris, pageHeroFallbacks, safariIntroFallback } from "@/lib/content";
import {
  getPublishedSafaris,
  getPageHero,
  getPublishedPageContentSections,
} from "@/lib/cms-data";
import {
  getPageSection,
  getSectionLink,
  getSectionStringList,
  getSectionText,
} from "@/lib/cms-page-content";

type Safari = {
  slug: string;
  title: string;
  duration: string;
  summary: string;
  price: string;
  comfort: string;
  image: string;
};

type CMSSafari = {
  slug: string;
  title: string;
  duration?: string;
  summary?: string;
  price_from?: number;
  comfort_levels?: string[];
  featured_image_url?: string;
  image?: string;
};

export const dynamic = "force-dynamic";

export default async function SafarisPage() {
  const [cmsSafaris, hero, pageSections] = await Promise.all([
    getPublishedSafaris(),
    getPageHero("/safaris"),
    getPublishedPageContentSections("/safaris"),
  ]);
  const fallback = pageHeroFallbacks["/safaris"];
  const filtersSection = getPageSection(pageSections, "filters");
  const safariIntroSection = getPageSection(pageSections, "safari_intro");
  const safariGridSection = getPageSection(pageSections, "safari_grid");
  const customPlanningSection = getPageSection(pageSections, "custom_planning");
  const quoteFormSection = getPageSection(pageSections, "quote_form");
  const filters = getSectionStringList(filtersSection, "filters", [
    "Duration: 1 day, 3 days, 4-7 days, 8-14 days, custom",
    "Interest: gorillas, wildlife, chimpanzees, culture, Nile adventure",
    "Comfort: budget, mid-range, luxury",
    "Start point: Entebbe, Kampala, Jinja",
  ]);

  // Use CMS data if available, otherwise fall back to hardcoded content
  let safaris: Safari[];

  if (cmsSafaris && cmsSafaris.length > 0) {
    safaris = cmsSafaris.map((s: CMSSafari) => {
      // Find matching hardcoded safari for fallback values
      const hardcoded = hardcodedSafaris.find(hs => hs.slug === s.slug);
      return {
        slug: s.slug,
        title: s.title,
        duration: s.duration || hardcoded?.duration || "",
        summary: s.summary || hardcoded?.summary || "",
        price: s.price_from
          ? `from USD ${s.price_from.toLocaleString()} per person`
          : hardcoded?.price || "quoted after dates and preferences",
        comfort: (s.comfort_levels || []).join(", ") || hardcoded?.comfort || "Budget to luxury",
        image: s.featured_image_url || s.image || hardcoded?.image || "",
      };
    });
  } else {
    // Use hardcoded safaris as fallback
    safaris = hardcodedSafaris.map((s) => ({
      slug: s.slug,
      title: s.title,
      duration: s.duration,
      summary: s.summary,
      price: s.price,
      comfort: s.comfort,
      image: s.image,
    }));
  }

  return (
    <>
      <HeroSection
        title={hero?.title || fallback?.title || "Choose Proven Route"}
        subtitle={hero?.subtitle || fallback?.subtitle || "Make It Yours"}
        intro={hero?.intro || fallback?.intro || "Whether you have three days or two weeks, Jackfruit Safaris can help you experience Uganda's landscapes and wildlife as budget, mid-range, or luxury private trips."}
        backgroundImage={hero?.background_image || fallback?.backgroundImage}
        ctaPrimary={{
          label: hero?.cta_primary || "Plan My Safari",
          href: hero?.cta_primary_href || "/request-quote",
        }}
        ctaSecondary={{
          label: hero?.cta_secondary || "View Safari Packages",
          href: hero?.cta_secondary_href || "/safaris",
        }}
        ariaLabel="Safari packages"
      />

      {safariIntroSection ? (
        <Section
          eyebrow={safariIntroSection?.subtitle || undefined}
          title={safariIntroSection?.title || undefined}
          introImage={hero?.intro_image || fallback?.introImage}
        >
          <CmsRichText
            className="text-fluid-lg leading-fluid-relaxed text-[var(--brand-muted-text)]"
            html={getSectionText(safariIntroSection, "intro", safariIntroFallback.intro)}
          />
          <CmsRichText
            className="mt-4 text-fluid-lg leading-fluid-relaxed text-[var(--brand-muted-text)]"
            html={getSectionText(safariIntroSection, "body", safariIntroFallback.body)}
          />
        </Section>
      ) : (
        <Section
          eyebrow={safariIntroFallback.subtitle}
          title={safariIntroFallback.title}
          introImage={hero?.intro_image || fallback?.introImage}
        >
          <CmsRichText
            className="text-fluid-lg leading-fluid-relaxed text-[var(--brand-muted-text)]"
            html={safariIntroFallback.intro}
          />
          <CmsRichText
            className="mt-4 text-fluid-lg leading-fluid-relaxed text-[var(--brand-muted-text)]"
            html={safariIntroFallback.body}
          />
        </Section>
      )}

      <Section>
        <div className="grid gap-8 lg:grid-cols-[1fr_340px]">
          <div>
            <div className="mb-6 flex flex-wrap gap-2 sm:gap-3">
              {filters.map((filter) => (
                <span
                  key={filter}
                  className="inline-flex items-center gap-2 rounded-[var(--brand-button-radius)] border border-[var(--hairline)] bg-white px-3 py-1.5 text-fluid-xs font-medium text-[var(--foreground)] sm:px-4 sm:py-2 sm:text-fluid-sm"
                >
                  <Filter size={15} aria-hidden="true" />
                  {filter}
                </span>
              ))}
            </div>
            {safariGridSection || pageSections.length === 0 ? (
              <div className="grid gap-6 md:grid-cols-2">
                {safaris.map((safari: Safari) => (
                  <SafariCard key={safari.slug} safari={safari} />
                ))}
              </div>
            ) : null}
          </div>
          <aside className="space-y-4">
            <div className="rounded-[var(--brand-radius)] border border-[var(--hairline)] bg-white p-5 sm:p-6">
              <p className="gold-rule flex items-center gap-2 text-fluid-sm font-medium text-[var(--brand-secondary)]">
                <SlidersHorizontal size={17} aria-hidden="true" />
                {customPlanningSection?.subtitle || "Custom planning"}
              </p>
              <h2 className="mt-3 text-fluid-2xl leading-fluid-tight text-[var(--foreground)]">
                {customPlanningSection?.title || "Need a different route?"}
              </h2>
              <CmsRichText
                className="mt-3 text-fluid-sm leading-7 text-[var(--brand-muted-text)]"
                html={getSectionText(customPlanningSection, "body", "Share your dates, pace, budget, lodge style, and must-do activities. Jackfruit Safaris will match the route to your time and comfort level.")}
              />
              <Link
                href={getSectionLink(customPlanningSection, "button_href", "/safaris/custom-uganda-safari")}
                className="mt-5 btn-h-responsive inline-flex rounded-[var(--brand-button-radius)] bg-[var(--brand-primary)] px-5 py-3 text-fluid-sm font-medium text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-accent)]"
              >
                {getSectionText(customPlanningSection, "button_label", "Build a custom safari")}
              </Link>
            </div>
            <QuoteForm
              sourcePage={getSectionText(quoteFormSection, "source_page", "safaris-index")}
              compact
            />
          </aside>
        </div>
      </Section>
    </>
  );
}