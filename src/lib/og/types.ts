export const OG_SIZE = {
  width: 1200,
  height: 630,
} as const;

export type OgTemplate = 'editorial' | 'performance' | 'article';

export type OgTheme = 'cream' | 'dark';

export type OgMetric = {
  value: string;
  label: string;
};

export type OgContent = {
  template: OgTemplate;
  eyebrow: string;
  headline: string;
  highlightedHeadline?: string;
  description?: string;
  proofLine?: string;
  backgroundTheme?: OgTheme;
  metrics?: readonly OgMetric[];
  alt: string;
};

export type PageOg = OgContent & {
  slug: string;
  path: string;
};
