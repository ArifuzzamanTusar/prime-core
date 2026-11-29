export type Article = {
  slug: string;
  category: string;
  title: string;
  highlightedHeadline: string;
  description: string;
  publishedAt: string;
  publishedLabel: string;
  paragraphs: string[];
};

export const articles: Article[] = [
  {
    slug: 'trailing-90-day-ledger',
    category: 'Performance',
    title: 'What a trailing 90-day ledger actually tells a practice',
    highlightedHeadline: 'a practice.',
    description:
      'The results page publishes PrimeCore’s composite clean-claim rate, days in A/R, and net collection for the trailing 90 days.',
    publishedAt: '2026-11-30',
    publishedLabel: 'November 30, 2026',
    paragraphs: [
      'The performance ledger is a trailing 90-day composite across active practices. It is the same book of business shown on the results page, not a projection for a single specialty.',
      'That page reports a 96.8% first-pass clean claim rate, 28 days in A/R, a 98.2% net collection rate, and an 89.4% denial appeal resolution rate. Those are the figures in the benchmark table.',
      'PrimeCore’s account of the ledger is that it is checked against payer remittance, and that denied claims stay in the workflow instead of being written off out of view.',
    ],
  },
  {
    slug: 'denials-are-unfinished-revenue',
    category: 'Denial Management',
    title: 'Denials are unfinished revenue, not write-offs',
    highlightedHeadline: 'not write-offs.',
    description:
      'Denied claims are triaged, appealed, and tracked to resolution. A denial is unfinished revenue, not a quiet loss.',
    publishedAt: '2026-11-30',
    publishedLabel: 'November 30, 2026',
    paragraphs: [
      'On the services page, denial management means root-cause triage, drafted appeals, and tracking until the claim is resolved. The same idea is on the homepage: a denial is unfinished revenue, not a loss.',
      'The weekly ledger is where that work is supposed to stay visible. Practice leaders see the same performance figures the account team uses, rather than a summary that hides open denials.',
      'Practices can start with a review of the last 90 days of claims. That review is the free revenue analysis described on the contact page, before any ongoing engagement.',
    ],
  },
];

export function getArticles() {
  return articles;
}

export function getArticle(slug: string) {
  return articles.find((article) => article.slug === slug);
}
