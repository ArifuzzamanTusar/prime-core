import type { Metadata } from 'next';
import LiveLedger from '@/components/LiveLedger';
import RevenueCalculator from '@/components/RevenueCalculator';
import Testimonials from '@/components/Testimonials';
import ScrollReveal from '@/components/ScrollReveal';
import TextAnimate from '@/components/TextAnimate';
import { CheckCircle } from 'lucide-react';
import { siteConfig } from '@/config';

export const metadata: Metadata = {
  title: 'Performance Results & Trailing 90-Day Ledger',
  description:
    `Review ${siteConfig.name} proven track record: ${siteConfig.metrics.cleanClaimRatePrecise} clean claim rate, ${siteConfig.metrics.daysInArFormatted} in A/R, and transparent collections growth.`,
  alternates: {
    canonical: `${siteConfig.url}/results`,
  },
};

export default function ResultsPage() {
  const comparisonData = [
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
  ];

  return (
    <div className="bg-paper dark:bg-ink text-ink dark:text-paper min-h-screen">
      {/* Hero Banner */}
      <section className="bg-ink text-white py-16 lg:py-24 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <ScrollReveal blur={14}>
            <div className="flex items-center gap-3 mb-4">
              <span className="rule-gold"></span>
              <p className="font-mono text-xs uppercase tracking-[0.25em] text-goldlight font-semibold">
                Measurable Performance
              </p>
            </div>
            <TextAnimate
              text="Results You Can Verify Every Week"
              className="font-serif text-4xl sm:text-5xl font-semibold tracking-tight text-white"
            />
            <p className="mt-4 text-white/70 text-lg max-w-2xl leading-relaxed">
              We don&apos;t ask for trust based on marketing claims. We prove our worth through live, transparent performance ledgers updated every single week.
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* Live Ledger Section */}
      <section className="max-w-7xl mx-auto px-6 lg:px-10 py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <ScrollReveal blur={12}>
            <div>
              <span className="font-mono text-xs text-golddark dark:text-goldlight uppercase tracking-widest font-semibold block mb-2">
                Book Composite
              </span>
              <h2 className="font-serif text-3xl font-semibold text-ink dark:text-paper mb-4">
                Real-Time Trailing 90-Day Metrics
              </h2>
              <p className="text-stone dark:text-stone/90 leading-relaxed mb-6">
                Our composite metrics reflect active medical practices across New York State in specialties ranging from Orthopedics and Neurology to Cardiology and Internal Medicine.
              </p>
              <div className="space-y-4 font-mono text-sm">
                <div className="flex items-center gap-3 p-3 bg-cream dark:bg-white/[0.04] rounded border hairline">
                  <CheckCircle className="w-5 h-5 text-golddark dark:text-goldlight shrink-0" />
                  <span>Audited weekly against payer remittance files (835/ERA)</span>
                </div>
                <div className="flex items-center gap-3 p-3 bg-cream dark:bg-white/[0.04] rounded border hairline">
                  <CheckCircle className="w-5 h-5 text-golddark dark:text-goldlight shrink-0" />
                  <span>Zero artificial write-offs or balance masking</span>
                </div>
              </div>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.2} blur={14}>
            <LiveLedger />
          </ScrollReveal>
        </div>

        {/* Benchmark Table */}
        <ScrollReveal blur={12} delay={0.1}>
          <div className="mt-20">
            <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-ink dark:text-paper mb-8 text-center">
              PrimeCore vs. Industry Average Benchmarks
            </h2>
            <div className="overflow-x-auto rounded-md border hairline shadow-sm">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-ink text-white font-mono text-xs uppercase tracking-wider">
                    <th className="p-4 border-b border-white/10">Key Metric</th>
                    <th className="p-4 border-b border-white/10">Industry Standard</th>
                    <th className="p-4 border-b border-white/10 text-goldlight font-bold">PrimeCore Average</th>
                    <th className="p-4 border-b border-white/10">Practice Impact</th>
                  </tr>
                </thead>
                <tbody className="divide-y hairline text-sm">
                  {comparisonData.map((row, idx) => (
                    <tr
                      key={idx}
                      className={
                        idx % 2 === 0
                          ? 'bg-paper dark:bg-ink'
                          : 'bg-cream dark:bg-white/[0.03]'
                      }
                    >
                      <td className="p-4 font-semibold text-ink dark:text-paper">{row.metric}</td>
                      <td className="p-4 text-stone dark:text-stone/90 font-mono">{row.industry}</td>
                      <td className="p-4 font-mono font-bold text-golddark dark:text-goldlight bg-gold/10">
                        {row.primecore}
                      </td>
                      <td className="p-4 text-stone dark:text-stone/90">{row.benefit}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </ScrollReveal>

        {/* Calculator */}
        <ScrollReveal blur={14} delay={0.2}>
          <RevenueCalculator />
        </ScrollReveal>
      </section>

      {/* Testimonials */}
      <Testimonials />
    </div>
  );
}
