import { site } from "@/lib/content";

export function OrganizationJsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@type": "TravelAgency",
    name: site.name,
    email: site.email,
    telephone: site.phone,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Jinja",
      addressCountry: "UG",
    },
    url: "https://jackfruitsafarisuganda.com/",
    logo: "https://jackfruitsafarisuganda.com/images/jackfruit-safaris-logo.png",
    image: "https://jackfruitsafarisuganda.com/images/jackfruit-safaris-logo.png",
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
