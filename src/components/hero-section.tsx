import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { ReactNode } from "react";

export type HeroSectionProps = {
  /** Eyebrow text above the title */
  eyebrow?: string;
  /** Main page title (h1) */
  title: string;
  /** Optional subtitle */
  subtitle?: string;
  /** Intro / body text */
  intro: string;
  /** Background image URL; when absent a solid warm background is used */
  backgroundImage?: string;
  /** Optional icon element for the eyebrow */
  icon?: ReactNode;
  /** Primary CTA */
  ctaPrimary?: { label: string; href: string };
  /** Secondary CTA */
  ctaSecondary?: { label: string; href: string };
  /** Optional aria-label for the section */
  ariaLabel?: string;
};

/**
 * Shared hero section component.
 *
 * Asymmetric layout: text on left, image fills right and bleeds past fold.
 * No gradient overlay — image carries the mood. Headline sits in calm space.
 */
export function HeroSection({
  eyebrow,
  title,
  subtitle,
  intro,
  backgroundImage,
  icon,
  ctaPrimary,
  ctaSecondary,
  ariaLabel,
}: HeroSectionProps) {
  const hasImage = Boolean(backgroundImage);

  return (
    <section
      className="relative hero-h-responsive bg-cover bg-center"
      style={hasImage ? { backgroundImage: `url(${backgroundImage})` } : { backgroundColor: "var(--background)" }}
      aria-label={ariaLabel}
    >
      {/* No gradient overlay — image breathes. A subtle vignette only at bottom for text readability. */}
      {hasImage && (
        <div
          className="absolute inset-0 bg-gradient-to-t from-[var(--background)]/60 via-transparent to-transparent"
          aria-hidden="true"
        />
      )}
      <div className="relative container-responsive flex min-h-[inherit] items-center py-12 sm:py-16 lg:py-20">
        <div className="max-w-2xl lg:max-w-xl">
          {eyebrow && (
            <p className="gold-rule text-fluid-sm font-medium text-[var(--brand-secondary)]">
              {icon}
              {eyebrow}
            </p>
          )}
          <h1 className="mt-4 text-fluid-5xl leading-fluid-tight sm:text-fluid-6xl lg:text-fluid-7xl text-[var(--foreground)]">
            {title}
          </h1>
          {subtitle && (
            <p className="mt-3 text-fluid-xl leading-fluid-snug text-[var(--brand-muted-text)]">
              {subtitle}
            </p>
          )}
          <p className="mt-5 max-w-xl text-fluid-lg leading-fluid-relaxed text-[var(--brand-muted-text)]">
            {intro}
          </p>

          {/* Dual CTAs — primary on accent, secondary as quiet outline */}
          {ctaPrimary && ctaSecondary && (
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:gap-4">
              <Link
                href={ctaPrimary.href}
                className="btn-h-responsive inline-flex items-center justify-center rounded-[var(--brand-button-radius)] bg-[var(--brand-accent)] px-6 py-3 text-fluid-sm font-medium text-[var(--foreground)] transition-colors hover:bg-[#d4952e] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-accent)]"
              >
                {ctaPrimary.label}
              </Link>
              <Link
                href={ctaSecondary.href}
                className="btn-h-responsive inline-flex items-center justify-center gap-2 rounded-[var(--brand-button-radius)] border border-[var(--hairline)] bg-transparent px-6 py-3 text-fluid-sm font-medium text-[var(--foreground)] transition-colors hover:bg-[var(--brand-surface)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-accent)]"
              >
                {ctaSecondary.label}
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
