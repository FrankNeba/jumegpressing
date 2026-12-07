import { faqs, services, site } from "@/lib/site";

function JsonLdScript({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

/** LocalBusiness / DryCleaningOrLaundry schema for local search visibility. */
export function LocalBusinessJsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@type": ["DryCleaningOrLaundry", "LocalBusiness"],
    name: site.name,
    description:
      "Trusted laundry, ironing, dry cleaning, wedding gowns, carpets, blinds, and pickup/delivery in Nkwen, Bamenda since 2009.",
    url: site.url,
    image: `${site.url}/images/flyer-2.jpg`,
    telephone: site.phone,
    email: site.emails[0],
    foundingDate: String(site.since),
    priceRange: "500 XAF+",
    currenciesAccepted: "XAF",
    paymentAccepted: "Cash, Mobile Money",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Ghana Street, Nkwen (opposite Vilen Pharmacy)",
      addressLocality: "Bamenda",
      addressRegion: "North West",
      addressCountry: "CM",
    },
    areaServed: site.areaServed.map((name) => ({
      "@type": "City",
      name,
    })),
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
        opens: "09:00",
        closes: "18:00",
      },
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Sunday"],
        opens: "12:00",
        closes: "18:00",
      },
    ],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Laundry & Dry Cleaning Services",
      itemListElement: services.map((s) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: s.title,
          description: s.text,
        },
      })),
    },
  };

  return <JsonLdScript data={data} />;
}

/** FAQPage schema for rich search snippets. */
export function FaqJsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: f.a,
      },
    })),
  };

  return <JsonLdScript data={data} />;
}

/** BreadcrumbList schema for independent section pages. */
export function BreadcrumbJsonLd({ name, path }: { name: string; path: string }) {
  const data = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: site.url,
      },
      {
        "@type": "ListItem",
        position: 2,
        name,
        item: `${site.url}${path}`,
      },
    ],
  };

  return <JsonLdScript data={data} />;
}
