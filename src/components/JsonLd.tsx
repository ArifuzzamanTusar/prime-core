import { siteConfig } from '@/config';

export default function JsonLd() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    name: siteConfig.name,
    alternateName: `${siteConfig.shortName} ${siteConfig.tagline}`,
    url: siteConfig.url,
    logo: `${siteConfig.url}/favicon/android-chrome-512x512.png`,
    description: siteConfig.description,
    address: {
      '@type': 'PostalAddress',
      streetAddress: siteConfig.contact.address.street,
      addressLocality: siteConfig.contact.address.city,
      addressRegion: siteConfig.contact.address.state,
      postalCode: siteConfig.contact.address.postalCode,
      addressCountry: siteConfig.contact.address.country,
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: siteConfig.contact.geo.latitude,
      longitude: siteConfig.contact.geo.longitude,
    },
    ...(siteConfig.contact.phone.enabled
      ? { telephone: siteConfig.contact.phone.formatted }
      : {}),
    email: siteConfig.contact.email,
    priceRange: siteConfig.company.priceRange,
    areaServed: [
      {
        '@type': 'State',
        name: 'New York',
      },
      {
        '@type': 'Country',
        name: 'United States',
      },
    ],
    knowsAbout: [
      'Medical Billing',
      'Revenue Cycle Management',
      'AAPC Certified Coding',
      'Denial Management & Appeals',
      'Claims Scrubbing',
      'EHR & PM Integration',
      'Patient Billing and A/R Recovery',
    ],
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Revenue Cycle Management Services',
      itemListElement: siteConfig.seo.serviceCatalog.map((service) => ({
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: service.name,
          description: service.description,
        },
      })),
    },
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: siteConfig.company.rating.value,
      reviewCount: siteConfig.company.rating.reviewCount,
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}

