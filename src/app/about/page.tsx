import type { Metadata } from 'next';
import Link from 'next/link';
import ScrollReveal from '@/components/ScrollReveal';
import TextAnimate from '@/components/TextAnimate';
import { MapPin, ArrowRight } from 'lucide-react';
import { specialties } from '@/content/specialties';
import { JsonLdScript } from '@/components/JsonLd';
import { siteConfig } from '@/config';
import { withPageOg } from '@/lib/og/metadata';
import { pageGraph } from '@/lib/schema';

export const metadata: Metadata = withPageOg('about', {
  title: 'About the New York Office',
  description:
    'PrimeCore Medical Billing was founded in New York in 2024. The only office is 100 Park Avenue, 16th Floor. Coders are AAPC certified. Terms are month to month.',
  alternates: {
    canonical: `${siteConfig.url}/about`,
  },
});

export default function AboutPage() {
  const jsonLd = pageGraph('/about', {
    name: 'About Us & Medical Billing Approach',
    description:
      'PrimeCore Medical Billing was founded in New York in 2024. The only office is 100 Park Avenue, 16th Floor. Coders are AAPC certified. Terms are month to month.',
    type: 'AboutPage',
  });
  const values = [
    {
      title: 'Certified coding',
      desc: 'Core coding stays with an AAPC-certified coder assigned to the practice. It is not sent to an uncertified call center.',
    },
    {
      title: 'The same ledger',
      desc: 'The Monday report is the book the account lead uses. It is not rewritten for the meeting.',
    },
    {
      title: 'Month to month',
      desc: 'There is no multi-year lock-in. The practice can leave if the ledger does not justify the fee.',
    },
    {
      title: 'New York payers',
      desc: 'Commercial plans, NY Medicaid Managed Care, Workers Compensation, and No-Fault. Each has its own form and its own filing limit.',
    },
  ];

  return (
    <div className="bg-paper dark:bg-ink text-ink dark:text-paper min-h-screen">
      <JsonLdScript data={jsonLd} />
      {/* Hero Banner */}
      <section className="hero py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <ScrollReveal blur={14}>
            <div className="flex items-center gap-3 mb-4">
              <span className="rule-gold"></span>
              <p className="font-mono text-xs uppercase tracking-[0.25em] hero-gold font-semibold">
                The office
              </p>
            </div>
            <TextAnimate
              text="A New York billing office, not a clearinghouse"
              className="font-serif text-4xl sm:text-5xl font-semibold tracking-tight"
            />
            <p className="mt-4 hero-muted text-lg max-w-2xl leading-relaxed">
              PrimeCore Medical Billing was founded in New York in {siteConfig.company.foundedYear}. The only office is {siteConfig.contact.address.formatted}. Coders are AAPC certified.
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
                How the fee works
              </span>
              <h2 className="font-serif text-3xl font-semibold text-ink dark:text-paper mb-4">
                How is a PrimeCore account judged?
              </h2>
              <p className="text-stone dark:text-stone/90 leading-relaxed mb-4">
                PrimeCore reads an account on net collection: what the payer allowed, and what was paid. A denial that is written off is not treated as finished work.
              </p>
              <p className="text-stone dark:text-stone/90 leading-relaxed">
                Denials are triaged by the coder. An appeal goes out when the note supports the service. A write-off waits for medical director authorization.
              </p>
              <p className="text-stone dark:text-stone/90 leading-relaxed mt-4">
                <Link href="/why-primecore" className="text-golddark dark:text-goldlight underline">
                  Why practices choose PrimeCore
                </Link>{' '}
                sets the book figures next to the published ranges and the practice examples.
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
                  Specialties Served:{' '}
                  {specialties.map((specialty, index) => (
                    <span key={specialty.slug}>
                      {index > 0 ? ', ' : null}
                      <Link
                        href={specialty.path}
                        className="underline hover:text-golddark dark:hover:text-goldlight"
                      >
                        {specialty.shortName}
                      </Link>
                    </span>
                  ))}
                  , Internal Medicine, Dermatology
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
                <h3 className="font-serif text-xl font-semibold text-ink dark:text-paper mb-2">{v.title}</h3>
                <p className="text-stone dark:text-stone/90 text-sm leading-relaxed">{v.desc}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="band py-16 text-center">
        <ScrollReveal blur={12}>
          <div className="max-w-3xl mx-auto px-6">
            <h2 className="font-serif text-3xl font-semibold mb-4">
              How does a practice start with PrimeCore?
            </h2>
            <p className="text-white/70 text-base mb-8">
              Request the free 90-day claims review. A PrimeCore senior analyst sends a written report. There is no charge, and no contract is required to receive it.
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
