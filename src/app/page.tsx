import Link from "next/link";
import {
  ArrowRight,
  BadgeCheck,
  MapPin,
  MessageCircle,
  ShieldCheck,
  UserCircle2 as UserCircle,
} from "lucide-react";
import { CmsRichText } from "@/components/cms-rich-text";
import { HeroSection } from "@/components/hero-section";
import { SafariCard } from "@/components/safari-card";
import { Carousel } from "@/components/carousel";
import { AccreditationLogos } from "@/components/accreditation-logos";
import { Section } from "@/components/section";
import {
  experiences as hardcodedExperiences,
  iconMap,
  safaris as hardcodedSafaris,
  testimonials as hardcodedTestimonials,
  trustItems as hardcodedTrustItems,
  images,
  pageHeroFallbacks,
} from "@/lib/content";
import {
  getPublishedSafaris,
  getPublishedExperiences,
  getPublishedReviews,
  getPublishedTrustItems,
  getPublishedFeatures,
  getSiteSettings,
  getPublishedPageContentSections,
} from "@/lib/cms-data";
import {
  getPageSection,
  getSectionLink,
  getSectionStringList,
  getSectionText,
} from "@/lib/cms-page-content";
import { buildWhatsAppHref } from "@/lib/site-settings";
import type { PublicSiteSettings } from "@/lib/site-settings";

export const dynamic = "force-dynamic";

type SafariCardData = {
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
  comfort?: string;
  featured_image_url?: string;
  image?: string;
};

type ExperienceCardData = {
  slug: string;
  title: string;
  icon: string;
  image: string;
  featured_image_url?: string;
  summary: string;
  name?: string;
};

type Testimonial = {
  guest_name?: string;
  name?: string;
  trip_type?: string;
  trip?: string;
  quote: string;
  image_url?: string;
  avatar_url?: string;
};

// Helper to safely extract string values from settings or section objects
function getStringValue(
  source: Record<string, unknown> | null | undefined,
  key: string,
  fallback: string
): string {
  const value = source?.[key];
  if (typeof value === "string") return value;
  return fallback;
}

// Truncate a review quote into a brief preview
function truncateBrief(text: string | undefined, maxLen: number = 120): string {
  if (!text) return "";
  if (text.length <= maxLen) return text;
  return text.slice(0, maxLen).trimEnd() + "…";
}

export default async function Home() {
  // Fetch CMS data
  const [cmsSafaris, cmsExperiences, cmsTestimonials, trustItems, features, settings, pageSections] = await Promise.all([
    getPublishedSafaris(),
    getPublishedExperiences(),
    getPublishedReviews(),
    getPublishedTrustItems(),
    getPublishedFeatures(),
    getSiteSettings(),
    getPublishedPageContentSections("/"),
  ]);

  const trustBarSection = getPageSection(pageSections, "trust_bar");
  const whyUgandaSection = getPageSection(pageSections, "why_uganda");
  const featuredSafarisSection = getPageSection(pageSections, "featured_safaris");
  const experiencesSection = getPageSection(pageSections, "experiences");
  const reviewsSection = getPageSection(pageSections, "reviews");
  const quoteCtaSection = getPageSection(pageSections, "quote_cta");
  const quickNavSection = getPageSection(pageSections, "quick_nav");

  // Use hardcoded data as fallbacks when CMS returns empty
  const safaris: SafariCardData[] = cmsSafaris.length
    ? cmsSafaris.map((s: CMSSafari) => ({
        slug: s.slug,
        title: s.title,
        duration: s.duration || "",
        summary: s.summary || "",
        price: s.price_from
          ? `from USD ${s.price_from.toLocaleString()} per person`
          : "quoted",
        comfort: (s.comfort_levels || []).join(", ") || s.comfort || "Budget to luxury",
        image: s.featured_image_url || s.image || "",
      }))
    : hardcodedSafaris.map((s) => ({
        slug: s.slug,
        title: s.title,
        duration: s.duration,
        summary: s.summary,
        price: s.price,
        comfort: s.comfort,
        image: s.image,
      }));

  const experiences = cmsExperiences.length ? cmsExperiences : hardcodedExperiences.map(e => ({
    slug: e.slug, title: e.title, icon: e.icon, image: e.image, summary: e.summary,
  }));

  type Testimonial = {
  guest_name?: string;
  name?: string;
  trip_type?: string;
  trip?: string;
  quote: string;
  image_url?: string;
  avatar_url?: string;
};

  const testimonials = (cmsTestimonials.length ? cmsTestimonials : hardcodedTestimonials).map((t: Testimonial) => ({
    guest_name: t.guest_name || t.name || "",
    trip_type: t.trip_type || t.trip || "",
    quote: t.quote || "",
    image_url: t.image_url || t.avatar_url || "",
  }));

  const fallbackFeatures = getSectionStringList(whyUgandaSection, "fallback_features", [
    "Private, flexible trips",
    "Clear package inclusions",
    "Permit and lodge guidance",
    "Warm care from arrival to departure",
  ]);
  const featuresList = features.length ? features : hardcodedSafaris.slice(0, 4).map((s, i) => ({
    id: i.toString(), text: fallbackFeatures[i] || "",
  }));
  const fallbackTrustItems = getSectionStringList(trustBarSection, "fallback_items", [
    "2024 Tripadvisor Travelers' Choice Award",
    "Registered tour company based in Jinja, Uganda",
    "Private and custom safari planning",
    "WhatsApp support before and during your trip",
  ]);

  return (
    <>
      {/* Hero Section */}
      <HeroSection
        title={getStringValue(settings, "hero_title", pageHeroFallbacks["/"]?.title || "Explore Uganda")}
        subtitle={getStringValue(settings, "hero_subtitle_heading", pageHeroFallbacks["/"]?.subtitle || "With Local Safari Experts")}
        intro={getStringValue(settings, "hero_subtitle", pageHeroFallbacks["/"]?.intro || "Private Uganda safaris, gorilla trekking, Jinja adventures, cultural experiences, and reliable airport transfers planned by Jackfruit Safaris from Jinja.")}
        backgroundImage={getStringValue(settings, "hero_image", images.hero)}
        ctaPrimary={{
          label: getStringValue(settings, "cta_primary", "Plan My Safari"),
          href: getStringValue(settings, "cta_primary_href", "/request-quote"),
        }}
        ctaSecondary={{
          label: getStringValue(settings, "cta_secondary", "View Safari Packages"),
          href: getStringValue(settings, "cta_secondary_href", "/safaris"),
        }}
        ariaLabel="Jackfruit Safaris - Hero"
      />

      {/* Trust Bar */}
      <section className="border-y border-[var(--hairline)] bg-white py-8 sm:py-10">
        <div className="container-responsive grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {trustItems.length ? trustItems.map((item: { id?: string; text: string }) => (
            <div key={item.id || item.text} className="flex items-start gap-3 text-fluid-sm">
              <ShieldCheck className="mt-0.5 text-[var(--brand-secondary)]" size={18} aria-hidden="true" />
              <span className="font-medium leading-6 text-[var(--foreground)]">{item.text}</span>
            </div>
          )) : (
            fallbackTrustItems.map(item => (
              <div key={item} className="flex items-start gap-3 text-fluid-sm">
                <ShieldCheck className="mt-0.5 text-[var(--brand-secondary)]" size={18} aria-hidden="true" />
                <span className="font-medium leading-6 text-[var(--foreground)]">{item}</span>
              </div>
            ))
          )}
        </div>
      </section>

      {/* Why Uganda Section */}
      <Section
        eyebrow={getStringValue(whyUgandaSection, "subtitle", getStringValue(settings, "why_uganda_eyebrow", "Why Uganda"))}
        title={getStringValue(whyUgandaSection, "title", getStringValue(settings, "why_uganda_title", "One compact country, many safari worlds"))}
        intro={<CmsRichText html={getSectionText(whyUgandaSection, "intro", getStringValue(settings, "why_uganda_intro", "Uganda can take you from the River Nile to open savannah, roaring waterfalls, crater lakes, rainforest chimpanzees, and mountain gorillas in one carefully routed journey."))} />}
        introImage={getStringValue(settings, "hero_intro_image", pageHeroFallbacks["/"]?.introImage || "")}
      >
        {(() => {
          const whyUgandaBgImage = getSectionText(whyUgandaSection, "background_image", "");
          return (
            <div className="space-y-8">
              <CmsRichText
                className="text-fluid-lg leading-fluid-relaxed text-[var(--brand-muted-text)]"
                html={getSectionText(whyUgandaSection, "paragraph", getStringValue(settings, "why_uganda_paragraph", "Jackfruit Safaris helps you experience Uganda smoothly, with local guides who understand the roads, parks, permits, lodges, and small details that make a trip feel effortless."))}
              />
              {whyUgandaBgImage && (
                <div className="rounded-[var(--brand-radius)] overflow-hidden">
                  <img
                    src={whyUgandaBgImage}
                    alt="Uganda landscape — why travel with Jackfruit Safaris"
                    className="w-full h-auto object-cover"
                    loading="lazy"
                    decoding="async"
                    sizes="100vw"
                  />
                </div>
              )}
              <div className="grid gap-4 sm:grid-cols-2">
                {featuresList.map((item: { id?: string; text: string }) => (
                  <p key={item.id || item.text} className="flex items-center gap-3 font-medium">
                    <BadgeCheck className="text-[var(--brand-secondary)]" size={18} aria-hidden="true" />
                    {item.text}
                  </p>
                ))}
              </div>
            </div>
          );
        })()}
      </Section>

      {/* Featured Safaris Section */}
      <Section
        className="bg-[#eef3eb]"
        eyebrow={getStringValue(featuredSafarisSection, "subtitle", "Featured safaris")}
        title={getStringValue(featuredSafarisSection, "title", "Start with a proven Uganda route")}
        intro={<CmsRichText html={getSectionText(featuredSafarisSection, "intro", "Choose a ready itinerary or ask Jackfruit Safaris to adjust the route, dates, accommodation tier, and pace around your group.")} />}
      >
        <Carousel loop desktopCount={3}>
          {safaris.map((safari: SafariCardData) => (
            <SafariCard key={safari.slug} safari={safari} />
          ))}
        </Carousel>
      </Section>

      {/* Experiences Section */}
      <Section
        eyebrow={getStringValue(experiencesSection, "subtitle", "Experiences")}
        title={getStringValue(experiencesSection, "title", "The right trip for your travel style")}
        intro={<CmsRichText html={getSectionText(experiencesSection, "intro", "Jackfruit Safaris can combine wildlife, primates, Nile adventure, culture, and transport into a single smooth plan.")} />}
      >
        <Carousel mobileCount={1} tabletCount={2} desktopCount={3}>
          {experiences.map((experience: ExperienceCardData) => {
            const Icon = iconMap[experience.icon as keyof typeof iconMap];
            const IconComponent = Icon || BadgeCheck;
            return (
              <Link
                key={experience.slug}
                href={`/experiences/${experience.slug}`}
                className="group overflow-hidden rounded-[var(--brand-radius)] border border-[var(--hairline)] bg-white transition-shadow hover:shadow-card focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-accent)]"
              >
                <div
                  className="img-h-md bg-cover bg-center"
                  style={{ backgroundImage: `url(${experience.image || experience.featured_image_url})` }}
                  aria-hidden="true"
                />
                <div className="p-5 sm:p-6">
                  <IconComponent className="text-[var(--brand-secondary)]" size={22} aria-hidden="true" />
                  <h3 className="mt-3 text-fluid-xl leading-fluid-tight text-[var(--foreground)]">
                    {experience.name || experience.title}
                  </h3>
                  <p className="mt-2 text-fluid-sm leading-6 text-[var(--brand-muted-text)]">
                    {experience.summary}
                  </p>
                </div>
              </Link>
            );
          })}
        </Carousel>
      </Section>

      {/* Quick Navigation Links */}
      <Section
        className="bg-[#f8faf8]"
        eyebrow={getStringValue(quickNavSection, "subtitle", "Plan with confidence")}
        title={getStringValue(quickNavSection, "title", "Quick links")}
        intro={<CmsRichText html={getSectionText(quickNavSection, "intro", "Jump to the pieces you need fast — our most trusted routes, real traveler questions, and direct ways to reach us.")} />}
      >
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <Link
            href="/safaris"
            className="group flex items-center gap-4 rounded-[var(--brand-radius)] border border-[var(--hairline)] bg-white p-5 transition-shadow hover:shadow-card"
          >
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[var(--brand-button-radius)] bg-[var(--brand-secondary)]/10 text-[var(--brand-secondary)]">
              <MapPin size={22} aria-hidden="true" />
            </div>
            <div className="flex-1">
              <p className="text-fluid-sm font-medium text-[var(--foreground)]">
                Safari packages
              </p>
              <p className="text-fluid-xs text-[var(--brand-muted-text)]">
                Proven routes from 3 to 10 days
              </p>
            </div>
            <ArrowRight
              size={16}
              className="text-[var(--brand-muted-text)]"
              aria-hidden="true"
            />
          </Link>
          <Link
            href="/destinations"
            className="group flex items-center gap-4 rounded-[var(--brand-radius)] border border-[var(--hairline)] bg-white p-5 transition-shadow hover:shadow-card"
          >
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[var(--brand-button-radius)] bg-[var(--brand-primary)]/10 text-[var(--brand-primary)]">
              <BadgeCheck size={22} aria-hidden="true" />
            </div>
            <div className="flex-1">
              <p className="text-fluid-sm font-medium text-[var(--foreground)]">
                Destinations
              </p>
              <p className="text-fluid-xs text-[var(--brand-muted-text)]">
                Park guides, best times, and stays
              </p>
            </div>
            <ArrowRight
              size={16}
              className="text-[var(--brand-muted-text)]"
              aria-hidden="true"
            />
          </Link>
          <Link
            href="/experiences/gorilla-trekking"
            className="group flex items-center gap-4 rounded-[var(--brand-radius)] border border-[var(--hairline)] bg-white p-5 transition-shadow hover:shadow-card"
          >
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[var(--brand-button-radius)] bg-[var(--brand-accent)]/10 text-[var(--brand-accent)]">
              <BadgeCheck size={22} aria-hidden="true" />
            </div>
            <div className="flex-1">
              <p className="text-fluid-sm font-medium text-[var(--foreground)]">
                Experiences
              </p>
              <p className="text-fluid-xs text-[var(--brand-muted-text)]">
                Gorillas, Nile, culture, and more
              </p>
            </div>
            <ArrowRight
              size={16}
              className="text-[var(--brand-muted-text)]"
              aria-hidden="true"
            />
          </Link>
          <Link
            href="/request-quote"
            className="group flex items-center gap-4 rounded-[var(--brand-radius)] border border-[var(--hairline)] bg-white p-5 transition-shadow hover:shadow-card"
          >
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[var(--brand-button-radius)] bg-[var(--brand-secondary)]/10 text-[var(--brand-secondary)]">
              <MessageCircle size={22} aria-hidden="true" />
            </div>
            <div className="flex-1">
              <p className="text-fluid-sm font-medium text-[var(--foreground)]">
                Request a quote
              </p>
              <p className="text-fluid-xs text-[var(--brand-muted-text)]">
                Share dates and get a tailored plan
              </p>
            </div>
            <ArrowRight
              size={16}
              className="text-[var(--brand-muted-text)]"
              aria-hidden="true"
            />
          </Link>
        </div>
      </Section>

      {/* Reviews Section */}
      <Section
        eyebrow={getStringValue(reviewsSection, "subtitle", "Reviews and planning proof")}
        title={getStringValue(reviewsSection, "title", "Confidence before the first road mile")}
        intro={<CmsRichText html={getSectionText(reviewsSection, "intro", "The new inquiry flow puts trust, price guidance, route logic, and WhatsApp access close to every major booking decision.")} />}
      >
        <Carousel loop>
          {testimonials.map((review: Testimonial, index: number) => (
            <article key={review.guest_name || index} className="flex flex-col rounded-[var(--brand-radius)] border border-[var(--hairline)] bg-white p-6">
              <div className="flex items-start gap-3">
                {review.image_url ? (
                  <img
                    src={review.image_url}
                    alt={review.guest_name}
                    className="h-10 w-10 rounded-full object-cover"
                    loading="lazy"
                    decoding="async"
                    sizes="40px"
                  />
                ) : (
                  <UserCircle size={40} className="text-[var(--brand-muted-text)]" />
                )}
                <p className="text-fluid-sm font-medium text-[var(--brand-secondary)]">
                  {review.trip_type}
                </p>
              </div>
              <p className="mt-4 text-fluid-lg leading-8 text-[var(--foreground)]">
                &ldquo;{truncateBrief(review.quote)}&rdquo;
              </p>
              <p className="mt-4 text-fluid-sm font-medium text-[var(--brand-muted-text)]">
                {review.guest_name}
              </p>
              <Link
                href="/reviews"
                className="mt-auto inline-flex items-center gap-1 self-start text-fluid-sm font-medium text-[var(--brand-secondary)] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-accent)]"
              >
                Read more
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
            </article>
          ))}
        </Carousel>
      </Section>

      {/* CTA Section */}
      <Section>
        <div className="grid gap-8 rounded-[var(--brand-radius)] bg-[var(--brand-primary)] p-6 sm:p-8 lg:p-10 lg:grid-cols-[1fr_0.6fr] lg:items-center">
          <div>
            <p className="gold-rule flex items-center gap-2 text-fluid-sm font-medium text-[var(--brand-accent)]">
              <MapPin size={18} aria-hidden="true" />
              {getStringValue(quoteCtaSection, "subtitle", getStringValue(settings, "cta_eyebrow", "Ready to plan?"))}
            </p>
            <h2 className="mt-4 text-fluid-3xl leading-fluid-tight text-white">
              {getStringValue(quoteCtaSection, "title", getStringValue(settings, "cta_title", "Tell us your dates, group size, budget, and dream experiences."))}
            </h2>
            <CmsRichText
              className="mt-4 max-w-2xl text-fluid-lg leading-fluid-relaxed text-white/90"
              html={getSectionText(quoteCtaSection, "intro", getStringValue(settings, "cta_intro", "Jackfruit Safaris will recommend the best route and quote, with clear inclusions, exclusions, and items that need live checking."))}
            />
          </div>
          <div className="grid gap-3">
            <Link href={getSectionLink(quoteCtaSection, "primary_href", "/request-quote")} className="btn-h-responsive inline-flex items-center justify-center rounded-[var(--brand-button-radius)] bg-[var(--brand-accent)] px-6 text-fluid-sm font-medium text-[var(--foreground)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-accent)]">
              {getSectionText(quoteCtaSection, "primary_label", getStringValue(settings, "cta_button", "Request a Custom Quote"))}
            </Link>
            <a href={buildWhatsAppHref(settings)} className="btn-h-responsive inline-flex items-center justify-center gap-2 rounded-[var(--brand-button-radius)] border border-white/30 bg-transparent px-6 text-fluid-sm font-medium text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-accent)] hover:bg-white/10">
              <MessageCircle size={18} aria-hidden="true" />
              {getSectionText(quoteCtaSection, "secondary_label", "WhatsApp Jackfruit")}
            </a>
          </div>
        </div>
      </Section>

      {/* Accreditation Logos */}
      <AccreditationLogos />
    </>
  );
}