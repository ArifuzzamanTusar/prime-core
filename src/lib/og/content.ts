import { formatPostDate, getPost, postKicker } from '@/lib/posts';
import { resultsOgMetrics } from '@/content/results';
import { locations, type LocationSlug } from '@/content/locations';
import { servicePages, type ServiceSlug } from '@/content/services';
import { specialties, type SpecialtySlug } from '@/content/specialties';
import { siteConfig } from '@/config';
import type { OgContent, PageOg } from '@/lib/og/types';

const proofLine = `${siteConfig.metrics.cleanClaimRatePrecise} clean claims · ${siteConfig.metrics.averageDaysInAr} days in A/R · ${siteConfig.contact.address.city}`;

function cardAlt(eyebrow: string, headline: string, highlightedHeadline?: string) {
  const title = [headline, highlightedHeadline].filter(Boolean).join(' ');
  return `${siteConfig.shortName} — ${eyebrow}: ${title}`;
}

/**
 * Homepage is intentionally absent. It uses the static banner at
 * public/PrimeCore_Revenue_Growth_Banner.png.
 */
const staticPageOg = {
  services: {
    slug: 'services',
    path: '/services',
    template: 'editorial',
    backgroundTheme: 'cream',
    eyebrow: 'RCM Solutions',
    headline: 'End-to-end revenue cycle',
    highlightedHeadline: 'management.',
    description:
      'From documentation review to final payment posting, every link in the revenue chain.',
    proofLine,
    alt: cardAlt('RCM Solutions', 'End-to-end revenue cycle', 'management.'),
  },
  specialties: {
    slug: 'specialties',
    path: '/specialties',
    template: 'editorial',
    backgroundTheme: 'cream',
    eyebrow: 'Specialties',
    headline: 'Specialty billing',
    highlightedHeadline: 'from one office.',
    description:
      'Orthopedics, cardiology, neurology, pain management, and surgery, billed from 100 Park Avenue.',
    proofLine,
    alt: cardAlt('Specialties', 'Specialty billing', 'from one office.'),
  },
  locations: {
    slug: 'locations',
    path: '/locations',
    template: 'editorial',
    backgroundTheme: 'cream',
    eyebrow: 'Locations',
    headline: 'One New York office.',
    highlightedHeadline: 'No second office.',
    description:
      'New York, New York City, Long Island, and Westchester, billed from 100 Park Avenue.',
    proofLine: `${siteConfig.contact.address.formatted}`,
    alt: cardAlt('Locations', 'One New York office.', 'No second office.'),
  },
  'why-primecore': {
    slug: 'why-primecore',
    path: '/why-primecore',
    template: 'editorial',
    backgroundTheme: 'cream',
    eyebrow: 'Why PrimeCore',
    headline: 'Why practices choose',
    highlightedHeadline: 'PrimeCore.',
    description:
      'Certified coding, a Monday ledger, open denials, and month-to-month terms.',
    proofLine,
    alt: cardAlt('Why PrimeCore', 'Why practices choose', 'PrimeCore.'),
  },
  about: {
    slug: 'about',
    path: '/about',
    template: 'editorial',
    backgroundTheme: 'cream',
    eyebrow: 'Our Mission',
    headline: 'Accountable revenue management',
    highlightedHeadline: 'for medical practices.',
    description:
      'Founded in New York to replace opaque billing vendors with a transparent revenue partner.',
    proofLine: `${siteConfig.contact.address.city} · AAPC certified · HIPAA compliant`,
    alt: cardAlt('Our Mission', 'Accountable revenue management', 'for medical practices.'),
  },
  contact: {
    slug: 'contact',
    path: '/contact',
    template: 'editorial',
    backgroundTheme: 'cream',
    eyebrow: 'Contact & Practice Analysis',
    headline: 'Get your free',
    highlightedHeadline: 'revenue analysis.',
    description: 'A senior analyst reviews 90 days of claims and sends a written recovery report.',
    proofLine: 'No commitment · 90-day claims review',
    alt: cardAlt('Contact & Practice Analysis', 'Get your free', 'revenue analysis.'),
  },
  results: {
    slug: 'results',
    path: '/results',
    template: 'performance',
    backgroundTheme: 'dark',
    eyebrow: 'Measurable Performance',
    headline: 'Results you can verify',
    highlightedHeadline: 'every week.',
    description: 'Trailing 90-day composite figures from the published performance ledger.',
    proofLine: 'Audited against payer remittance',
    metrics: resultsOgMetrics,
    alt: cardAlt('Measurable Performance', 'Results you can verify', 'every week.'),
  },
  privacy: {
    slug: 'privacy',
    path: '/privacy',
    template: 'editorial',
    backgroundTheme: 'cream',
    eyebrow: 'Legal',
    headline: 'Privacy',
    highlightedHeadline: 'policy.',
    description: `How ${siteConfig.legalName} handles practice and visitor information.`,
    proofLine: siteConfig.legalName,
    alt: cardAlt('Legal', 'Privacy', 'policy.'),
  },
  hipaa: {
    slug: 'hipaa',
    path: '/hipaa',
    template: 'editorial',
    backgroundTheme: 'cream',
    eyebrow: 'Compliance',
    headline: 'HIPAA compliance',
    highlightedHeadline: 'notice.',
    description: `Security and HIPAA posture at ${siteConfig.name}.`,
    proofLine: siteConfig.legalName,
    alt: cardAlt('Compliance', 'HIPAA compliance', 'notice.'),
  },
  terms: {
    slug: 'terms',
    path: '/terms',
    template: 'editorial',
    backgroundTheme: 'cream',
    eyebrow: 'Legal',
    headline: 'Terms of',
    highlightedHeadline: 'service.',
    description: `Terms of service for ${siteConfig.legalName}.`,
    proofLine: siteConfig.legalName,
    alt: cardAlt('Legal', 'Terms of', 'service.'),
  },
  resources: {
    slug: 'resources',
    path: '/resources',
    template: 'editorial',
    backgroundTheme: 'cream',
    eyebrow: 'Resources',
    headline: 'The revenue cycle,',
    highlightedHeadline: 'by category.',
    description: 'Short briefings drawn from PrimeCore’s services and published results.',
    proofLine: `${siteConfig.contact.address.city} · Revenue cycle management`,
    alt: cardAlt('Resources', 'The revenue cycle,', 'by category.'),
  },
  faq: {
    slug: 'faq',
    path: '/faq',
    template: 'editorial',
    backgroundTheme: 'cream',
    eyebrow: 'Questions',
    headline: 'Questions that come',
    highlightedHeadline: 'after the homepage.',
    description:
      'The work, the start of an account, the agreement, and how to read the trailing 90-day book.',
    proofLine,
    alt: cardAlt('Questions', 'Questions that come', 'after the homepage.'),
  },
} as const satisfies Record<string, PageOg>;

function specialtyPageOg(specialty: (typeof specialties)[number]): PageOg {
  return {
    slug: specialty.slug,
    path: specialty.path,
    template: 'editorial',
    backgroundTheme: 'cream',
    eyebrow: specialty.og.eyebrow,
    headline: specialty.og.headline,
    highlightedHeadline: specialty.og.highlightedHeadline,
    description: specialty.description,
    proofLine,
    alt: cardAlt(
      specialty.og.eyebrow,
      specialty.og.headline,
      specialty.og.highlightedHeadline,
    ),
  };
}

function locationPageOg(location: (typeof locations)[number]): PageOg {
  return {
    slug: location.slug,
    path: location.path,
    template: 'editorial',
    backgroundTheme: 'cream',
    eyebrow: location.og.eyebrow,
    headline: location.og.headline,
    highlightedHeadline: location.og.highlightedHeadline,
    description: location.description,
    proofLine,
    alt: cardAlt(location.og.eyebrow, location.og.headline, location.og.highlightedHeadline),
  };
}

function servicePageOg(service: (typeof servicePages)[number]): PageOg {
  return {
    slug: service.slug,
    path: service.path,
    template: 'editorial',
    backgroundTheme: 'cream',
    eyebrow: service.og.eyebrow,
    headline: service.og.headline,
    highlightedHeadline: service.og.highlightedHeadline,
    description: service.description,
    proofLine,
    alt: cardAlt(service.og.eyebrow, service.og.headline, service.og.highlightedHeadline),
  };
}

export const pageOg: Record<string, PageOg> = {
  ...staticPageOg,
  ...Object.fromEntries(
    specialties.map((specialty) => [specialty.slug, specialtyPageOg(specialty)]),
  ),
  ...Object.fromEntries(locations.map((location) => [location.slug, locationPageOg(location)])),
  ...Object.fromEntries(servicePages.map((service) => [service.slug, servicePageOg(service)])),
};

export type PageOgSlug = keyof typeof staticPageOg | SpecialtySlug | LocationSlug | ServiceSlug;

export function getPageOg(slug: string): PageOg | undefined {
  return pageOg[slug];
}

export function getArticleOg(slug: string): OgContent | undefined {
  const post = getPost(slug);
  if (!post) return undefined;
  return {
    template: 'article',
    backgroundTheme: 'cream',
    eyebrow: postKicker(post) || formatPostDate(post.date),
    headline: post.title,
    description: post.description,
    proofLine: formatPostDate(post.date),
    alt: `${siteConfig.shortName}: ${post.title}`,
  };
}
