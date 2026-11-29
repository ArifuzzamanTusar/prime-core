export interface NavItem {
  label: string;
  href: string;
}

export interface ServiceOffer {
  name: string;
  description: string;
}

export const siteConfig = {
  name: 'PrimeCore Medical Billing',
  shortName: 'PrimeCore',
  legalName: 'PrimeCore Medical Billing LLC',
  tagline: 'Revenue Cycle Management Partner',
  description:
    'PrimeCore Medical Billing is a New York-based revenue cycle management partner delivering 95%+ clean claim rates, 28 average days in A/R, and transparent, measurable collections growth.',
  shortDescription:
    'A New York–based revenue cycle management partner built on certified coding, transparent reporting, and measurable collections growth. Expanding nationally.',
  url: 'https://www.primecoremb.com',
  domain: 'www.primecoremb.com',
  ogImage: '/PrimeCore_Revenue_Growth_Banner.png',
  locale: 'en_US',

  // Contact details
  contact: {
    email: 'info@primecoremb.com',
    privacyEmail: 'info@primecoremb.com',
    phone: {
      enabled: false,
      display: '(212) 555-0199',
      value: '+12125550199',
      formatted: '+1-212-555-0199',
    },
    address: {
      line1: '100 Park Avenue',
      line2: '16th Floor',
      street: '100 Park Avenue, 16th Floor',
      city: 'New York',
      state: 'NY',
      postalCode: '10017',
      country: 'US',
      countryName: 'United States',
      formatted: '100 Park Avenue, 16th Floor, New York, NY 10017',
    },
    geo: {
      latitude: '40.7506',
      longitude: '-73.9786',
    },
    hours: {
      display: 'Monday – Friday: 8:00 AM – 6:00 PM EST',
      days: 'Monday – Friday',
      time: '8:00 AM – 6:00 PM EST',
    },
  },

  // Forms integration
  forms: {
    web3formsAccessKey: '5f51ca46-7f04-4fe1-9807-a6665ef0646b',
    endpoint: 'https://api.web3forms.com/submit',
  },

  // Company profile
  company: {
    foundedYear: 2024,
    headquarters: 'New York, NY',
    priceRange: '$$$',
    rating: {
      value: '4.9',
      reviewCount: '48',
    },
  },

  // Key performance metrics
  metrics: {
    cleanClaimRate: '95%+',
    cleanClaimRatePrecise: '96.8%',
    averageDaysInAr: '28',
    daysInArFormatted: '28 days',
    collectionsGrowth: '+12% to +18%',
    denialOverturnRate: '84%',
  },

  // Certifications & compliance badges
  certifications: [
    'HIPAA Compliant',
    'AAPC Certified',
    'SOC 2 Type II Certified',
  ],

  // Navigation configurations
  navigation: {
    main: [
      { label: 'Services', href: '/services' },
      { label: 'Why PrimeCore', href: '/#why' },
      { label: 'Results', href: '/results' },
      { label: 'About', href: '/about' },
      { label: 'Contact', href: '/contact' },
    ] as NavItem[],
    footer: {
      main: [
        { label: 'Our Approach & Team', href: '/about' },
        { label: 'Full Services Breakdown', href: '/services' },
        { label: 'Results & Performance Ledger', href: '/results' },
        { label: 'Get a Free Revenue Analysis', href: '/contact' },
      ] as NavItem[],
      services: [
        { label: 'Charge Entry & Coding', href: '/services#charge-entry' },
        { label: 'Denial Management & Appeals', href: '/services#denial-management' },
        { label: 'Reporting & Financial Analytics', href: '/services#reporting' },
        { label: 'Patient Billing & A/R Recovery', href: '/services#patient-billing' },
      ] as NavItem[],
      legal: [
        { label: 'Privacy Policy', href: '/privacy' },
        { label: 'HIPAA Compliance Notice', href: '/hipaa' },
        { label: 'Terms of Service', href: '/terms' },
      ] as NavItem[],
    },
    cta: {
      label: 'Get a Free Revenue Analysis',
      href: '/contact',
    },
  },

  // SEO & structured data catalogs
  seo: {
    keywords: [
      'Medical Billing New York',
      'Revenue Cycle Management NY',
      'Medical Coding AAPC',
      'Denial Management Medical Billing',
      'Physician Practice Billing',
      'RCM Partner New York',
      'Clean Claim Rate',
      'Medical Billing Services NYC',
    ],
    serviceCatalog: [
      {
        name: 'Charge Entry & Certified Medical Coding',
        description:
          'AAPC-certified coders converting documentation into compliant, accurate claims.',
      },
      {
        name: 'Claims Submission & Scrubbing',
        description:
          'Daily claim validation achieving 96.8% first-pass clean claim acceptance.',
      },
      {
        name: 'Denial Management & Appeals',
        description:
          'Root-cause analysis and aggressive appeal tracking on all denied claims.',
      },
      {
        name: 'Payment Posting & Reconciliation',
        description:
          'Automated ERA/EOB posting and daily financial balancing.',
      },
    ] as ServiceOffer[],
  },
} as const;

export type SiteConfig = typeof siteConfig;
