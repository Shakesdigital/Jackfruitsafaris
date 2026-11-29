import Link from "next/link";
import { ArrowRight, Clock, MapPin } from "lucide-react";

type Safari = {
  slug: string;
  title: string;
  duration: string;
  summary: string;
  price: string;
  comfort: string;
  image: string;
};

export function SafariCard({ safari }: { safari: Safari }) {
  return (
    <article className="overflow-hidden rounded-[var(--brand-radius)] border border-[var(--hairline)] bg-white transition-shadow hover:shadow-card">
      <div
        className="img-h-sm bg-cover bg-center sm:img-h-md"
        style={{ backgroundImage: `url(${safari.image})` }}
      />
      <div className="p-6">
        <div className="flex flex-wrap gap-3 text-fluid-xs font-medium text-[var(--brand-muted-text)]">
          <span className="inline-flex items-center gap-1.5">
            <Clock size={14} aria-hidden="true" />
            {safari.duration}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <MapPin size={14} aria-hidden="true" />
            {safari.comfort}
          </span>
        </div>
        <h3 className="mt-3 text-fluid-xl leading-fluid-tight text-[var(--foreground)]">
          {safari.title}
        </h3>
        <p className="mt-3 text-fluid-sm leading-7 text-[var(--brand-muted-text)]">{safari.summary}</p>
        <p className="mt-3 text-fluid-lg font-medium text-[var(--brand-primary)]">{safari.price}</p>
        <Link
          href={`/safaris/${safari.slug}`}
          title="View safari itinerary"
          className="mt-5 btn-h-responsive inline-flex items-center justify-center gap-2 rounded-[var(--brand-button-radius)] bg-[var(--brand-accent)] px-5 py-2.5 text-fluid-sm font-medium text-[var(--foreground)] transition-colors hover:bg-[#d4952e] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-accent)]"
        >
          View itinerary
          <ArrowRight size={16} aria-hidden="true" />
        </Link>
      </div>
    </article>
  );
}