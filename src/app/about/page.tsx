import type { Metadata } from 'next';
import Link from 'next/link';
import ScrollReveal from '@/components/ScrollReveal';
import TextAnimate from '@/components/TextAnimate';
import { MapPin, ArrowRight } from 'lucide-react';
import { siteConfig } from '@/config';
import { withPageOg } from '@/lib/og/metadata';

export const metadata: Metadata = withPageOg('about', {
  title: 'About Us & Medical Billing Approach',
  description:
    `Learn about ${siteConfig.name}, our ${siteConfig.company.headquarters} headquarters, team of AAPC certified coders, strict HIPAA compliance posture, and commitment to practice cash flow.`,
  alternates: {
    canonical: `${siteConfig.url}/about`,
  },
});

export default function AboutPage() {
  const values = [
    {
      title: 'AAPC Certified Expertise',
      desc: 'We never outsource core coding to low-cost uncertified call centers. Every chart is reviewed by certified coding specialists.',
    },
    {
      title: 'Radical Transparency',
      desc: 'We share the exact same performance metrics internally that we show our clients every Monday morning.',
    },
    {
      title: 'Month-to-Month Accountability',
      desc: 'We earn your loyalty every month through performance, never through restrictive multi-year contracts.',
    },
    {
      title: 'New York Focused Nuance',
      desc: 'Deep familiarity with NY Medicaid Managed Care, Workers Comp, No-Fault, and commercial payer guidelines.',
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
                Our Mission
              </p>
            </div>
            <TextAnimate
              text="Accountable Revenue Management for Medical Practices"
              className="font-serif text-4xl sm:text-5xl font-semibold tracking-tight text-white"
            />
            <p className="mt-4 text-white/70 text-lg max-w-2xl leading-relaxed">
              Founded in New York, {siteConfig.shortName} was built to replace opaque, distant billing vendors with a transparent, accountable revenue partner.
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* Main Content */}
      <section className="max-w-7xl mx-auto px-6 lg:px-10 py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center mb-20">
          <ScrollReveal blur={12}>
            <div>
              <span className="font-mono text-xs text-golddark dark:text-goldlight uppercase tracking-widest font-semibold block mb-2">
                Why We Are Different
              </span>
              <h2 className="font-serif text-3xl font-semibold text-ink dark:text-paper mb-4">
                We treat your practice&apos;s revenue as our own responsibility
              </h2>
              <p className="text-stone dark:text-stone/90 leading-relaxed mb-4">
                Traditional billing companies earn a fee for clearinghouse submissions, regardless of whether claims are collected or written off. At {siteConfig.shortName}, our entire workflow is engineered around net collections realized in your bank account.
              </p>
              <p className="text-stone dark:text-stone/90 leading-relaxed">
                Every denial is treated as an urgent task, triaged by AAPC certified coders, and aggressively appealed until full reimbursement is captured according to your contracted fee schedule.
              </p>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.2} blur={12}>
            <div className="bg-cream dark:bg-white/[0.04] p-8 rounded-md border hairline shadow-sm">
              <h3 className="font-serif text-xl font-semibold text-ink dark:text-paper mb-6 flex items-center gap-2">
                <MapPin className="w-5 h-5 text-golddark dark:text-goldlight" />
                <span>{siteConfig.company.headquarters} Headquarters</span>
              </h3>
              <div className="space-y-4 font-mono text-sm text-stone dark:text-stone/90">
                <p className="text-ink dark:text-paper font-semibold">
                  {siteConfig.contact.address.formatted}
                </p>
                <p>
                  Specialties Served: Orthopedics, Cardiology, Neurology, Pain Management, Internal Medicine, Surgery, Dermatology
                </p>
                <div className="pt-4 border-t hairline flex items-center gap-4 text-xs">
                  <span className="bg-gold/20 text-golddark dark:text-goldlight font-semibold px-2.5 py-1 rounded">
                    100% US Based
                  </span>
                  <span className="bg-ink dark:bg-white/10 text-goldlight dark:text-white font-semibold px-2.5 py-1 rounded">
                    HIPAA Compliant
                  </span>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>

        {/* Core Values */}
        <div className="grid sm:grid-cols-2 gap-8">
          {values.map((v, idx) => (
            <ScrollReveal key={idx} delay={idx * 0.1} blur={10}>
              <div className="bg-cream dark:bg-white/[0.03] border hairline p-8 rounded-md h-full">
                <div className="w-8 h-8 rounded-full bg-gold/20 text-golddark dark:text-goldlight flex items-center justify-center font-mono font-bold text-sm mb-4">
                  0{idx + 1}
                </div>
                <h3 className="font-serif text-xl font-semibold text-ink dark:text-paper mb-2">{v.title}</h3>
                <p className="text-stone dark:text-stone/90 text-sm leading-relaxed">{v.desc}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="bg-ink text-white py-16 text-center">
        <ScrollReveal blur={12}>
          <div className="max-w-3xl mx-auto px-6">
            <h2 className="font-serif text-3xl font-semibold mb-4">
              Partner with New York&apos;s Most Accountable RCM Team
            </h2>
            <p className="text-white/70 text-base mb-8">
              Experience what true revenue cycle transparency feels like with a free 90-day claim review.
            </p>
            <Link
              href="/contact"
              className="btn-gold btn-gold-lg inline-flex items-center gap-2 px-8 py-4 rounded-sm font-bold text-xs uppercase tracking-wider"
            >
              <span>Request Free Analysis</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </ScrollReveal>
      </section>
    </div>
  );
}
