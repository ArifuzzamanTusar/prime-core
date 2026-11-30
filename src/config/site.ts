import { bookComposite, resultsComparison } from '@/content/results';
import { locations } from '@/content/locations';
import { specialties } from '@/content/specialties';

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
    'PrimeCore codes, submits, and collects for New York practices from one office at 100 Park Avenue. The book is 96.8% clean claims and 28 days in A/R.',
  shortDescription:
    'New York medical billing from one office at 100 Park Avenue. Certified coding, a weekly ledger, and month-to-month terms. Expanding nationally.',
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
    cleanClaimRate: resultsComparison[0].primecore,
    cleanClaimRatePrecise: resultsComparison[0].primecore,
    averageDaysInAr: String(bookComposite.daysInAr),
    daysInArFormatted: `${bookComposite.daysInAr} days`,
    collectionsGrowth: '+12% to +18%',
    denialOverturnRate: resultsComparison[3].primecore,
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
      { label: 'Why PrimeCore', href: '/why-primecore' },
      { label: 'Results', href: '/results' },
      { label: 'Resources', href: '/resources' },
      { label: 'About', href: '/about' },
      { label: 'Contact', href: '/contact' },
    ] as NavItem[],
    specialties: [
      { label: 'All specialties', href: '/specialties' },
      ...specialties.map((specialty) => ({
        label: specialty.navLabel,
        href: specialty.path,
      })),
    ] as NavItem[],
    locations: [
      { label: 'All areas', href: '/locations' },
      ...locations.map((location) => ({
        label: location.navLabel,
        href: location.path,
      })),
    ] as NavItem[],
    footer: {
      main: [
        { label: 'Our Approach & Team', href: '/about' },
        { label: 'Full Services Breakdown', href: '/services' },
        { label: 'Why PrimeCore', href: '/why-primecore' },
        { label: 'Results & Performance Ledger', href: '/results' },
        { label: 'Resources', href: '/resources' },
        { label: 'Frequently Asked Questions', href: '/faq' },
        { label: 'Get a Free Revenue Analysis', href: '/contact' },
      ] as NavItem[],
      services: [
        { label: 'Charge Entry & Coding', href: '/services/charge-entry-coding' },
        { label: 'Denial Management & Appeals', href: '/services/denial-management' },
        { label: 'Payment Posting & Reconciliation', href: '/services/payment-posting' },
        { label: 'Reporting & Financial Analytics', href: '/services/reporting-analytics' },
        { label: 'Patient Billing & A/R Recovery', href: '/services/patient-billing-ar' },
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
          'Claims are scrubbed and submitted daily. The book first-pass clean claim rate is 96.8%.',
      },
      {
        name: 'Denial Management & Appeals',
        description:
          'Denials are triaged within 24 hours and appealed when the note supports the service.',
      },
      {
        name: 'Payment Posting & Reconciliation',
        description:
          'ERA and EOB payments posted and reconciled daily so the books match what was paid.',
      },
      {
        name: 'Patient Billing & A/R Recovery',
        description:
          'Plain-language statements, payment plans, and follow-up on balances past 60, 90, and 120 days.',
      },
      {
        name: 'Reporting & Financial Analytics',
        description:
          'A weekly performance ledger and a monthly review with the dedicated account lead.',
      },
    ] as ServiceOffer[],
  },
} as const;

export type SiteConfig = typeof siteConfig;
