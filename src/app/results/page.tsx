import type { Metadata } from 'next';
import Link from 'next/link';
import LiveLedger from '@/components/LiveLedger';
import RevenueCalculator from '@/components/RevenueCalculator';
import Testimonials from '@/components/Testimonials';
import ScrollReveal from '@/components/ScrollReveal';
import TextAnimate from '@/components/TextAnimate';
import { CheckCircle } from 'lucide-react';
import { JsonLdScript } from '@/components/JsonLd';
import { siteConfig } from '@/config';
import { resultsComparison } from '@/content/results';
import { withPageOg } from '@/lib/og/metadata';
import { pageGraph } from '@/lib/schema';

export const metadata: Metadata = withPageOg('results', {
  title: 'Trailing 90-Day Book Results',
  description:
    'The PrimeCore trailing 90-day book is 96.8% clean claims, 28 days in A/R, 98.2% net collection, and 89.4% appeal resolution. Not one practice.',
  alternates: {
    canonical: `${siteConfig.url}/results`,
  },
});

export default function ResultsPage() {
  const comparisonData = resultsComparison;

  return (
    <div className="bg-paper dark:bg-ink text-ink dark:text-paper min-h-screen">
      <JsonLdScript
        data={pageGraph('/results', {
          name: 'Performance Results & Trailing 90-Day Ledger',
          description:
            'The PrimeCore trailing 90-day book is 96.8% clean claims, 28 days in A/R, 98.2% net collection, and 89.4% appeal resolution. Not one practice.',
        })}
      />
      {/* Hero Banner */}
      <section className="hero py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <ScrollReveal blur={14}>
            <div className="flex items-center gap-3 mb-4">
              <span className="rule-gold"></span>
              <p className="font-mono text-xs uppercase tracking-[0.25em] hero-gold font-semibold">
                The book
              </p>
            </div>
            <TextAnimate
              text="The trailing 90-day book"
              className="font-serif text-4xl sm:text-5xl font-semibold tracking-tight"
            />
            <p className="mt-4 hero-muted text-lg max-w-2xl leading-relaxed">
              PrimeCore Medical Billing&apos;s trailing 90-day book is 96.8% clean claims, 28 days in A/R, 98.2% net collection, and 89.4% appeal resolution. The composite covers active practices. A single practice reads its own weekly ledger.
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
                What does the PrimeCore book include?
              </h2>
              <p className="text-stone dark:text-stone/90 leading-relaxed mb-6">
                The PrimeCore book is the trailing 90 days of active New York practices, including orthopedics, neurology, cardiology, and internal medicine. It is checked weekly against 835/ERA remittance. A single practice reads its own weekly ledger.{' '}
                <Link href="/why-primecore" className="text-golddark dark:text-goldlight underline">
                  Why practices choose PrimeCore
                </Link>{' '}
                explains how the book differs from a single practice.
              </p>
              <div className="space-y-4 font-mono text-sm">
                <div className="flex items-center gap-3 p-3 bg-cream dark:bg-white/[0.04] rounded border hairline">
                  <CheckCircle className="w-5 h-5 text-golddark dark:text-goldlight shrink-0" />
                  <span>Audited weekly against payer remittance files (835/ERA)</span>
                </div>
                <div className="flex items-center gap-3 p-3 bg-cream dark:bg-white/[0.04] rounded border hairline">
                  <CheckCircle className="w-5 h-5 text-golddark dark:text-goldlight shrink-0" />
                  <span>Write-offs are not used to improve the rate</span>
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
              How does the PrimeCore book compare with the published ranges?
            </h2>
            <div className="overflow-x-auto rounded-md border hairline shadow-sm">
              <table className="w-full text-left border-collapse">
                <caption className="text-left font-mono text-xs uppercase tracking-[0.18em] text-golddark dark:text-goldlight mb-4">
                  Trailing 90-day book composite compared with the stated industry range
                </caption>
                <thead>
                  <tr className="bg-ink text-white font-mono text-xs uppercase tracking-wider">
                    <th scope="col" className="p-4 border-b border-white/10">Metric</th>
                    <th scope="col" className="p-4 border-b border-white/10">Published range</th>
                    <th scope="col" className="p-4 border-b border-white/10 text-goldlight font-bold">Book</th>
                    <th scope="col" className="p-4 border-b border-white/10">How to read it</th>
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
                      <th scope="row" className="p-4 font-semibold text-ink dark:text-paper">{row.metric}</th>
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
