import type { Metadata } from 'next';
import Link from 'next/link';
import ContactForm from '@/components/ContactForm';
import ScrollReveal from '@/components/ScrollReveal';
import TextAnimate from '@/components/TextAnimate';
import {
  FileCheck,
  RefreshCw,
  PieChart,
  UserCheck,
  CheckCircle2,
  ArrowRight,
} from 'lucide-react';

import { siteConfig } from '@/config';
import { withPageOg } from '@/lib/og/metadata';

export const metadata: Metadata = withPageOg('services', {
  title: 'Full-Service Revenue Cycle Management Services',
  description:
    `Explore ${siteConfig.name} services including AAPC certified coding, claims scrubbing, denial management, ERA payment posting, patient billing, and financial analytics.`,
  alternates: {
    canonical: `${siteConfig.url}/services`,
  },
});

export default function ServicesPage() {
  const detailedServices = [
    {
      id: 'charge-entry',
      title: 'Charge Entry & Certified Medical Coding',
      tagline: 'Precision coding built to maximize legitimate reimbursement',
      icon: FileCheck,
      features: [
        'AAPC & AHIMA certified specialty coders assigned to your practice',
        'CPT®, ICD-10-CM, HCPCS Level II, and modifier optimization',
        'Daily charge capture validation to eliminate unbilled patient encounters',
        'Continuous compliance audits matching clinical documentation to billing codes',
      ],
    },
    {
      id: 'denial-management',
      title: 'Denial Management & Appeals',
      tagline: 'Relentless pursuit of denied and unpaid claims',
      icon: RefreshCw,
      features: [
        'Root-cause triage within 24 hours of denial notification',
        'Custom level-1, level-2, and external review appeal drafting by senior coders',
        'Payer pattern analysis identifying systemic clearinghouse or payer errors',
        'Zero write-off policy without documented medical director authorization',
      ],
    },
    {
      id: 'reporting',
      title: 'Reporting & Financial Analytics',
      tagline: 'Complete financial visibility without the black box',
      icon: PieChart,
      features: [
        'Weekly Performance Ledger delivered directly to practice leaders',
        'Real-time EHR/PM integrated dashboard tracking key metrics',
        'Payer fee schedule benchmarking and contract compliance verification',
        'Monthly executive strategy meetings with your dedicated Account Lead',
      ],
    },
    {
      id: 'patient-billing',
      title: 'Patient Billing & A/R Recovery',
      tagline: 'Compassionate, clear statements that accelerate patient balances',
      icon: UserCheck,
      features: [
        'Patient-friendly statements formatted in plain language with digital payment portals',
        'Respectful patient call center staffed by trained revenue representatives',
        'Custom payment plan setups and automated balance notifications',
        'Aging A/R cleanup campaigns for balances over 60, 90, and 120 days',
      ],
    },
  ];

  return (
    <div className="bg-paper dark:bg-ink text-ink dark:text-paper min-h-screen">
      {/* Header Banner */}
      <section className="bg-ink text-white py-16 lg:py-24 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <ScrollReveal blur={14}>
            <div className="flex items-center gap-3 mb-4">
              <span className="rule-gold"></span>
              <p className="font-mono text-xs uppercase tracking-[0.25em] text-goldlight font-semibold">
                RCM Solutions
              </p>
            </div>
            <TextAnimate
              text="End-to-End Revenue Cycle Management"
              className="font-serif text-4xl sm:text-5xl font-semibold tracking-tight text-white"
            />
            <p className="mt-4 text-white/70 text-lg max-w-2xl leading-relaxed">
              From documentation review to final payment posting, PrimeCore manages every link in your revenue chain with relentless precision.
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* Services List */}
      <section className="max-w-7xl mx-auto px-6 lg:px-10 py-20">
        <div className="space-y-16">
          {detailedServices.map((service, idx) => {
            const IconComponent = service.icon;
            return (
              <ScrollReveal key={service.id} delay={idx * 0.1} blur={12}>
                <div
                  id={service.id}
                  className="bg-cream dark:bg-white/[0.03] border hairline rounded-md p-8 lg:p-12 scroll-mt-28 shadow-sm"
                >
                  <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 mb-8 pb-6 border-b hairline">
                    <div className="flex items-center gap-4">
                      <div className="w-14 h-14 rounded-sm bg-ink flex items-center justify-center shrink-0">
                        <IconComponent className="w-7 h-7 text-goldlight" />
                      </div>
                      <div>
                        <span className="font-mono text-xs text-golddark dark:text-goldlight uppercase tracking-widest font-semibold">
                          Service 0{idx + 1}
                        </span>
                        <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-ink dark:text-paper">
                          {service.title}
                        </h2>
                      </div>
                    </div>
                    <p className="text-stone dark:text-stone/90 font-medium text-sm lg:text-right max-w-xs">
                      {service.tagline}
                    </p>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4">
                    {service.features.map((feat, i) => (
                      <div
                        key={i}
                        className="bg-paper dark:bg-ink p-5 rounded border hairline flex items-start gap-3 shadow-2xs"
                      >
                        <CheckCircle2 className="w-5 h-5 text-golddark dark:text-goldlight shrink-0 mt-0.5" />
                        <span className="text-sm text-ink dark:text-paper font-medium leading-relaxed">
                          {feat}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </ScrollReveal>
            );
          })}
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-ink text-white py-20 border-t border-white/10">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 grid lg:grid-cols-2 gap-12 items-center">
          <ScrollReveal blur={12}>
            <div>
              <h2 className="font-serif text-3xl font-semibold mb-4">
                Ready to eliminate billing bottlenecks?
              </h2>
              <p className="text-white/70 text-base leading-relaxed mb-6">
                Request a free 90-day claim review and see how our full-service RCM solution can increase your collections.
              </p>
              <Link
                href="/contact"
                className="btn-gold btn-gold-lg inline-flex items-center gap-2 px-8 py-4 rounded-sm font-bold text-xs uppercase tracking-wider"
              >
                <span>Schedule Free Analysis</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.2} blur={12}>
            <ContactForm />
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
}
