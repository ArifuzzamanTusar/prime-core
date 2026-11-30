/** Trailing 90-day book composite. Every public figure should read from here. */
export const bookComposite = {
  cleanClaimRate: 96.8,
  daysInAr: 28,
  netCollectionRate: 98.2,
  denialAppealResolutionRate: 89.4,
} as const;

export const resultsComparison = [
  {
    metric: 'First-Pass Clean Claim Rate',
    industry: '75% - 85%',
    primecore: `${bookComposite.cleanClaimRate}%`,
    benefit: 'Paid on the first submission, without a clearinghouse rejection.',
  },
  {
    metric: 'Average Days in A/R',
    industry: '45 - 55 Days',
    primecore: `${bookComposite.daysInAr} Days`,
    benefit: '28 days, against a published range of 45 to 55.',
  },
  {
    metric: 'Net Collection Rate',
    industry: '86% - 91%',
    primecore: `${bookComposite.netCollectionRate}%`,
    benefit: 'Share of the allowable that was collected. Published range: 86% to 91%.',
  },
  {
    metric: 'Denial Appeal Resolution Rate',
    industry: '< 40%',
    primecore: `${bookComposite.denialAppealResolutionRate}%`,
    benefit: 'Appeals resolved on the book. The published comparison is under 40%.',
  },
] as const;

export const resultsOgMetrics = [
  { value: resultsComparison[0].primecore, label: 'Clean claim rate' },
  { value: resultsComparison[1].primecore, label: 'Average days in A/R' },
  { value: resultsComparison[2].primecore, label: 'Net collection' },
] as const;
