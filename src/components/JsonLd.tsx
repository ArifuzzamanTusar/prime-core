export default function JsonLd() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    name: 'PrimeCore Medical Billing',
    alternateName: 'PrimeCore Revenue Cycle Management',
    url: 'https://www.primecorebilling.com',
    logo: 'https://www.primecorebilling.com/icon.png',
    description:
      'PrimeCore Medical Billing is a premier New York-based revenue cycle management partner delivering 95%+ clean claim rates, 28 average days in A/R, and transparent collections growth for medical practices.',
    address: {
      '@type': 'PostalAddress',
      streetAddress: '100 Park Avenue, 16th Floor',
      addressLocality: 'New York',
      addressRegion: 'NY',
      postalCode: '10017',
      addressCountry: 'US',
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: '40.7506',
      longitude: '-73.9786',
    },
    telephone: '+1-212-555-0199',
    email: 'hello@primecorebilling.com',
    priceRange: '$$$',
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
      itemListElement: [
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Charge Entry & Certified Medical Coding',
            description:
              'AAPC-certified coders converting documentation into compliant, accurate claims.',
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Claims Submission & Scrubbing',
            description:
              'Daily claim validation achieving 96.8% first-pass clean claim acceptance.',
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Denial Management & Appeals',
            description:
              'Root-cause analysis and aggressive appeal tracking on all denied claims.',
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Payment Posting & Reconciliation',
            description:
              'Automated ERA/EOB posting and daily financial balancing.',
          },
        },
      ],
    },
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: '4.9',
      reviewCount: '48',
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}
