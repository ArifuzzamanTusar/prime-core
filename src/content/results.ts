export const resultsComparison = [
  {
    metric: 'First-Pass Clean Claim Rate',
    industry: '75% - 85%',
    primecore: '96.8%',
    benefit: 'Claims paid on first submission without clearinghouse rejections',
  },
  {
    metric: 'Average Days in A/R',
    industry: '45 - 55 Days',
    primecore: '28 Days',
    benefit: 'Nearly double the cash flow speed to practice accounts',
  },
  {
    metric: 'Net Collection Rate',
    industry: '86% - 91%',
    primecore: '98.2%',
    benefit: 'Maximizes realization of contracted payer fee schedules',
  },
  {
    metric: 'Denial Appeal Resolution Rate',
    industry: '< 40%',
    primecore: '89.4%',
    benefit: 'Relentless appeal tracking turns rejections into revenue',
  },
] as const;

export const resultsOgMetrics = [
  { value: resultsComparison[0].primecore, label: 'Clean claim rate' },
  { value: resultsComparison[1].primecore, label: 'Average days in A/R' },
  { value: resultsComparison[2].primecore, label: 'Net collection' },
] as const;
