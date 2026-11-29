import { getArticle, type Article } from '@/content/articles';
import { resultsOgMetrics } from '@/content/results';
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
export const pageOg = {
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
  blog: {
    slug: 'blog',
    path: '/blog',
    template: 'editorial',
    backgroundTheme: 'cream',
    eyebrow: 'Resources',
    headline: 'Notes on the',
    highlightedHeadline: 'revenue cycle.',
    description: 'Short briefings drawn from PrimeCore’s services and published results.',
    proofLine: `${siteConfig.contact.address.city} · Revenue cycle management`,
    alt: cardAlt('Resources', 'Notes on the', 'revenue cycle.'),
  },
} as const satisfies Record<string, PageOg>;

export type PageOgSlug = keyof typeof pageOg;

export function getPageOg(slug: string): PageOg | undefined {
  if (!Object.prototype.hasOwnProperty.call(pageOg, slug)) return undefined;
  return pageOg[slug as PageOgSlug];
}

function splitTitle(title: string, highlightedHeadline: string) {
  const stem = highlightedHeadline.replace(/[.?!,;:]+$/g, '').trim();
  const escaped = stem.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const match = title.match(new RegExp(`^(.*?)\\s*${escaped}[.?!]*$`, 'i'));
  if (!match) return { headline: title, highlightedHeadline };

  const headline = match[1].trim().replace(/[,\s]+$/g, '');
  return {
    headline: headline || title,
    highlightedHeadline,
  };
}

export function articleToOg(article: Article): OgContent {
  const { headline, highlightedHeadline } = splitTitle(article.title, article.highlightedHeadline);

  return {
    template: 'article',
    backgroundTheme: 'cream',
    eyebrow: article.category,
    headline,
    highlightedHeadline,
    description: article.description,
    proofLine: article.publishedLabel,
    alt: `${siteConfig.shortName} — ${article.category}: ${article.title}`,
  };
}

export function getArticleOg(slug: string): OgContent | undefined {
  const article = getArticle(slug);
  if (!article) return undefined;
  return articleToOg(article);
}
