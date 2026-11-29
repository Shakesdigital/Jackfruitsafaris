import { type ComponentPropsWithoutRef } from "react";

const accreditationLogos = [
  { src: "/images/tripadvisor-logo.png", alt: "Tripadvisor Travelers' Choice Award" },
  { src: "/images/uganda-safari-guides-association.png", alt: "Uganda Safari Guides Association" },
  { src: "/images/uganda-wildlife-authority-logo.png", alt: "Uganda Wildlife Authority" },
  { src: "/images/tourism-uganda.png", alt: "Tourism Uganda" },
  { src: "/images/association-of-uganda-tour-operators.png", alt: "Association of Uganda Tour Operators" },
  { src: "/images/friend-a-gorilla.png", alt: "Friend a Gorilla" },
];

export function AccreditationLogos() {
  return (
    <section className="bg-white py-10 sm:py-12">
      <div className="container-responsive">
        <p className="mb-6 text-center text-fluid-sm font-medium text-[var(--brand-muted-text)]">
          Trusted by leading Ugandan tourism bodies
        </p>
        <div className="flex flex-wrap items-center justify-center gap-6 sm:gap-8 md:gap-10">
          {accreditationLogos.map((logo) => (
            <img
              key={logo.alt}
              src={logo.src}
              alt={logo.alt}
              className="h-10 w-auto opacity-70 transition-opacity hover:opacity-100 sm:h-12 md:h-14"
              loading="lazy"
              decoding="async"
              sizes="(max-width: 640px) 96px, (max-width: 768px) 112px, 144px"
            />
          ))}
        </div>
      </div>
    </section>
  );
}
