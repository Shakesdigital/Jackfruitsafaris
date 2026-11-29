"use client";

import Link from "next/link";
import { Menu, X } from "lucide-react";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import {
  DEFAULT_MAIN_NAVIGATION,
  getMenuItemsByLocation,
  type NavItem,
} from "@/lib/navigation";
import type { PublicSiteSettings } from "@/lib/site-settings";

// Build navigation items via server, then render a client shell for the
// mobile drawer state so the header re-renders reliably on route changes.
export async function SiteHeader({ settings }: { settings?: PublicSiteSettings | null }) {
  let navigation: NavItem[] = [];

  try {
    navigation = await getMenuItemsByLocation("main");
  } catch (err) {
    console.error("SiteHeader navigation error:", err);
  }

  if (!navigation.length)
    navigation = DEFAULT_MAIN_NAVIGATION;

  return (
    <HeaderInner navigation={navigation} settings={settings} />
  );
}

function HeaderInner({
  navigation,
  settings,
}: {
  navigation: NavItem[];
  settings?: PublicSiteSettings | null;
}) {
  const businessName = settings?.business_name || "Jackfruit Safaris";
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();

  // Close on route change
  useEffect(() => {
    const id = setTimeout(() => setMenuOpen(false), 0);
    return () => clearTimeout(id);
  }, [pathname]);

  // Close on Escape
  useEffect(() => {
    function onKeydown(e: KeyboardEvent) {
      if (e.key === "Escape") setMenuOpen(false);
    }
    window.addEventListener("keydown", onKeydown);
    return () => window.removeEventListener("keydown", onKeydown);
  }, []);

  // Lock body scroll when menu is open
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [menuOpen]);

  return (
    <header className="sticky top-0 z-[50] border-b border-[var(--hairline)] bg-white/95 backdrop-blur-xl">
      <div className="container-responsive flex h-14 items-center justify-between sm:h-16">
        {/* Logo / Brand */}
        <Link
          href="/"
          className="flex items-center gap-3 sm:gap-4"
          aria-label={`${businessName} - Home`}
        >
          <img
            src="/images/jackfruit-safaris-logo-transparent.png"
            alt={`${businessName} logo`}
            className="h-10 w-auto object-contain sm:h-12"
            width="81"
            height="48"
            loading="eager"
            decoding="async"
          />
          <span className="leading-tight hidden sm:block">
            <span className="block text-fluid-sm font-medium text-[var(--foreground)]">
              {settings?.business_name || "Jackfruit"}
            </span>
            <span className="block text-fluid-xs font-medium text-[var(--brand-muted-text)]">
              Safaris
            </span>
          </span>
          <span className="block sm:hidden text-fluid-xs font-medium text-[var(--brand-muted-text)]">
            {businessName}
          </span>
        </Link>

        {/* Desktop navigation */}
        <nav className="hidden items-center gap-2 lg:flex" aria-label="Main navigation">
          {navigation.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`rounded-[var(--brand-button-radius)] px-4 py-2 text-fluid-sm font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-accent)] ${
                  isActive
                    ? "bg-[var(--brand-accent)] text-[var(--foreground)]"
                    : "text-[var(--foreground)] transition-colors hover:bg-[var(--brand-surface)]"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Desktop CTA */}
        <div className="hidden items-center gap-2 lg:flex">
          <Link
            href="/request-quote"
            className="btn-h-responsive rounded-[var(--brand-button-radius)] bg-[var(--brand-primary)] px-5 py-2 text-fluid-sm font-medium text-white transition-colors hover:bg-[#165342] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-accent)]"
          >
            Request Quote
          </Link>
        </div>

        {/* Mobile menu toggle */}
        <button
          type="button"
          onClick={() => setMenuOpen(true)}
          aria-label="Open menu"
          className="flex size-12 items-center justify-center rounded-[var(--brand-button-radius)] border border-[var(--hairline)] text-[var(--foreground)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-accent)] lg:hidden"
        >
          <Menu size={24} aria-hidden={!menuOpen} />
        </button>
      </div>

      {/* Mobile slide-over drawer */}
      {menuOpen && (
        <>
          {/* Semi-transparent backdrop */}
          <div
            className="fixed inset-0 z-[50] bg-black/50 backdrop-blur-sm"
            onClick={() => setMenuOpen(false)}
            aria-hidden="true"
          />

          {/* Drawer panel â€” slides in from the right */}
          <div
            className="fixed top-0 right-0 z-[51] h-screen w-full max-w-sm overflow-y-auto bg-white p-6 shadow-2xl"
            aria-label="Mobile menu"
          >
            {/* Close button */}
            <div className="flex justify-end">
              <button
                type="button"
                onClick={() => setMenuOpen(false)}
                aria-label="Close menu"
                className="flex size-10 items-center justify-center rounded-[var(--brand-button-radius)] border border-[var(--hairline)] text-[var(--foreground)] hover:bg-[var(--brand-surface)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-accent)]"
              >
                <X size={20} />
              </button>
            </div>

            {/* Navigation links */}
            <nav className="mt-6 flex flex-col gap-2" aria-label="Mobile navigation">
              {navigation.map((item) => {
                const isActive = pathname === item.href;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMenuOpen(false)}
                    className={`block rounded-[var(--brand-radius)] px-4 py-3 text-left text-fluid-base font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-accent)] ${
                      isActive
                        ? "bg-[var(--brand-accent)] text-[var(--foreground)]"
                        : "text-[var(--foreground)] hover:bg-[var(--brand-surface)]"
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </nav>

            {/* Request a Quote */}
            <Link
              href="/request-quote"
              onClick={() => setMenuOpen(false)}
              className="mt-4 block rounded-[var(--brand-radius)] bg-[var(--brand-primary)] px-4 py-3 text-center text-fluid-base font-medium text-white hover:bg-[#165342] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-accent)]"
            >
              Request a Quote
            </Link>
          </div>
        </>
      )}
    </header>
  );
}
