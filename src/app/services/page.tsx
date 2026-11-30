import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import ContactForm from '@/components/ContactForm';
import PageHero from '@/components/editorial/PageHero';
import ScrollReveal from '@/components/ScrollReveal';
import { specialties } from '@/content/specialties';
import { JsonLdScript } from '@/components/JsonLd';
import { siteConfig } from '@/config';
import { withPageOg } from '@/lib/og/metadata';
import { itemList, pageGraph } from '@/lib/schema';

export const metadata: Metadata = withPageOg('services', {
  title: 'New York Revenue Cycle Services',
  description:
    'PrimeCore runs charge entry, daily claim submission, denial appeals, payment posting, patient balances, and a weekly ledger for New York practices.',
  alternates: {
    canonical: `${siteConfig.url}/services`,
  },
});

const detailedServices = [
  {
    id: 'charge-entry',
    path: '/services/charge-entry-coding',
    shortName: 'Charge Entry',
    focus: 'Coding',
    title: 'Charge Entry & Certified Medical Coding',
    tagline: 'Codes come from the note. A missing side, level, or implant is sent back before the claim goes out.',
    features: [
      'AAPC & AHIMA certified specialty coders assigned to your practice',
      'CPT®, ICD-10-CM, HCPCS Level II, and modifier optimization',
      'Daily charge capture validation to eliminate unbilled patient encounters',
      'Continuous compliance audits matching clinical documentation to billing codes',
    ],
  },
  {
    id: 'denial-management',
    path: '/services/denial-management',
    shortName: 'Denials',
    focus: 'Appeals',
    title: 'Denial Management & Appeals',
    tagline: 'A denial stays open. It is appealed when the note supports it, or written off with authorization.',
    features: [
      'Root-cause triage within 24 hours of denial notification',
      'Custom level-1, level-2, and external review appeal drafting by senior coders',
      'Payer pattern analysis identifying systemic clearinghouse or payer errors',
      'Zero write-off policy without documented medical director authorization',
    ],
  },
  {
    id: 'payment-posting',
    path: '/services/payment-posting',
    shortName: 'Payment Posting',
    focus: 'Reconciliation',
    title: 'Payment Posting & Reconciliation',
    tagline: 'Posted daily, then checked against the amount the payer actually paid.',
    features: [
      'ERA and EOB payments posted daily',
      'Reconciliation so the books match what the payer paid',
      'Patient responsibility identified and handed to patient billing',
      'Weekly audit of the book against 835/ERA remittance files',
    ],
  },
  {
    id: 'reporting',
    path: '/services/reporting-analytics',
    shortName: 'Reporting',
    focus: 'The ledger',
    title: 'Reporting & Financial Analytics',
    tagline: 'The Monday ledger is the same set of numbers used to run the account.',
    features: [
      'Weekly Performance Ledger delivered directly to practice leaders',
      'Real-time EHR/PM integrated dashboard tracking key metrics',
      'Payer fee schedule benchmarking and contract compliance verification',
      'Monthly executive strategy meetings with your dedicated Account Lead',
    ],
  },
  {
    id: 'patient-billing',
    path: '/services/patient-billing-ar',
    shortName: 'Patient Billing',
    focus: 'A/R recovery',
    title: 'Patient Billing & A/R Recovery',
    tagline: 'The statement says what is owed. Balances past 60, 90, and 120 days are worked.',
    features: [
      'Patient-friendly statements formatted in plain language with digital payment portals',
      'Respectful patient call center staffed by trained revenue representatives',
      'Custom payment plan setups and automated balance notifications',
      'Aging A/R cleanup campaigns for balances over 60, 90, and 120 days',
    ],
  },
] as const;

const claimsNote =
  'Claims submission and scrubbing stays on this page and the homepage. Claims are scrubbed and submitted daily. The book first-pass clean claim rate on that work is 96.8%. It does not have a separate URL. Charge entry, the step before submission, is linked above.';

export default function ServicesPage() {
  const jsonLd = pageGraph(
    '/services',
    {
      name: 'Full-Service Revenue Cycle Management Services',
      description:
        'PrimeCore runs charge entry, daily claim submission, denial appeals, payment posting, patient balances, and a weekly ledger for New York practices.',
      type: 'CollectionPage',
    },
    [
      itemList(
        '/services',
        'PrimeCore revenue cycle services',
        detailedServices.map((service) => ({ name: service.title, path: service.path })),
      ),
    ],
    [
      { name: 'Home', path: '/' },
      { name: 'Services', path: '/services' },
    ],
  );

  return (
    <div className="bg-paper dark:bg-ink text-ink dark:text-paper min-h-screen">
      <JsonLdScript data={jsonLd} />

      <PageHero
        eyebrow="RCM Solutions"
        title="From the note to the deposit"
        summary="PrimeCore Medical Billing runs charge entry, daily claim submission, denial appeals, payment posting, patient balances, and a weekly ledger for New York practices. The trailing 90-day book is 96.8% clean claims, 28 days in A/R, and 98.2% net collection."
        crumbs={[{ label: 'Home', href: '/' }, { label: 'Services' }]}
        secondaryHref="/results"
        secondaryLabel="See the results ledger"
      />

      <section className="border-b hairline bg-cream dark:bg-white/[0.03]">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 py-10 grid sm:grid-cols-3 gap-8">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-golddark dark:text-goldlight">
              Pages
            </p>
            <p className="mt-2 text-ink dark:text-paper">
              Charge entry, denials, posting, reporting, and patient billing each have a page.
              Claims submission stays on this page.
            </p>
          </div>
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-golddark dark:text-goldlight">
              Clean claims
            </p>
            <p className="mt-2 text-ink dark:text-paper">
              96.8% first-pass on the trailing 90-day book. Claims are scrubbed and submitted daily.
            </p>
          </div>
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-golddark dark:text-goldlight">
              Office
            </p>
            <p className="mt-2 text-ink dark:text-paper">{siteConfig.contact.address.formatted}</p>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-6 lg:px-10 py-20">
        <ScrollReveal blur={12}>
          <div className="max-w-2xl mb-12">
            <div className="flex items-center gap-3 mb-4">
              <span className="rule-gold" />
              <p className="font-mono text-xs uppercase tracking-[0.25em] text-golddark dark:text-goldlight font-semibold">
                The work
              </p>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold tracking-tight text-ink dark:text-paper">
              Where does PrimeCore submit claims?
            </h2>
            <p className="mt-4 text-stone dark:text-stone/90 text-lg leading-relaxed">
              PrimeCore scrubs claims and submits them daily. That step stays on this page and the
              homepage. It does not have its own URL. The trailing 90-day book first-pass rate is
              96.8%.
            </p>
          </div>
        </ScrollReveal>

        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-5">
          {detailedServices.map((service, index) => (
            <ScrollReveal key={service.id} delay={index * 0.05} blur={10} className="h-full">
              <Link
                href={service.path}
                className="card-lift group flex h-full flex-col rounded-md border hairline bg-paper p-8 shadow-sm dark:bg-white/[0.03]"
              >
                <div className="flex justify-end">
                  <ArrowRight className="w-4 h-4 text-golddark transition-transform group-hover:translate-x-1 dark:text-goldlight" />
                </div>
                <h3 className="mt-6 font-serif text-3xl font-semibold text-ink dark:text-paper">
                  {service.shortName}
                </h3>
                <p className="mt-2 font-mono text-[11px] uppercase tracking-[0.18em] text-stone dark:text-stone/80">
                  {service.focus}
                </p>
                <p className="mt-4 text-[15px] leading-relaxed text-stone dark:text-stone/90">
                  {service.tagline}
                </p>
              </Link>
            </ScrollReveal>
          ))}
          <ScrollReveal delay={0.25} blur={10} className="h-full">
            <a
              href="#claims"
              className="card-lift group flex h-full flex-col rounded-md border hairline bg-paper p-8 shadow-sm dark:bg-white/[0.03]"
            >
              <div className="flex justify-end">
                <ArrowRight className="w-4 h-4 text-golddark transition-transform group-hover:translate-x-1 dark:text-goldlight" />
              </div>
              <h3 className="mt-6 font-serif text-3xl font-semibold text-ink dark:text-paper">
                Claims
              </h3>
              <p className="mt-2 font-mono text-[11px] uppercase tracking-[0.18em] text-stone dark:text-stone/80">
                This page
              </p>
              <p className="mt-4 text-[15px] leading-relaxed text-stone dark:text-stone/90">
                Scrubbed and submitted daily. The book first-pass clean claim rate is 96.8%. This
                step stays on this page.
              </p>
            </a>
          </ScrollReveal>
        </div>

        <div className="mt-20">
          <div className="max-w-2xl mb-8">
            <h2 className="font-serif text-3xl font-semibold text-ink dark:text-paper">
              What does each PrimeCore service include?
            </h2>
            <p className="mt-3 text-stone dark:text-stone/90 leading-relaxed">
              PrimeCore bills charge entry, denial appeals, payment posting, the weekly ledger, and
              patient balances on their own pages. Claims submission is the last row. It does not
              have its own URL.
            </p>
          </div>
          <div className="overflow-x-auto rounded-md border hairline shadow-sm">
            <table className="w-full min-w-[640px] text-left border-collapse text-sm">
              <caption className="sr-only">
                What each PrimeCore service includes. Claims submission stays on this page.
              </caption>
              <thead>
                <tr className="border-b border-gold/40 bg-ink font-mono text-[11px] uppercase tracking-[0.16em] text-white dark:bg-white/[0.08]">
                  <th scope="col" className="px-6 py-4 font-semibold">
                    Service
                  </th>
                  <th scope="col" className="px-6 py-4 font-semibold text-goldlight">
                    Included
                  </th>
                </tr>
              </thead>
              <tbody>
                {detailedServices.map((service, index) => (
                  <tr
                    key={service.id}
                    id={service.id}
                    className={`scroll-mt-28 ${
                      index % 2 === 0 ? 'bg-paper dark:bg-ink' : 'bg-cream dark:bg-white/[0.04]'
                    }`}
                  >
                    <th
                      scope="row"
                      className="whitespace-nowrap px-6 py-5 align-top font-serif text-lg font-semibold text-ink dark:text-paper"
                    >
                      <Link
                        href={service.path}
                        className="hover:text-golddark dark:hover:text-goldlight"
                      >
                        {service.shortName}
                      </Link>
                    </th>
                    <td className="px-6 py-5 text-stone dark:text-stone/90 leading-relaxed">
                      <ul className="space-y-1.5">
                        {service.features.map((feature) => (
                          <li key={feature}>{feature}</li>
                        ))}
                      </ul>
                    </td>
                  </tr>
                ))}
                <tr id="claims" className="scroll-mt-28 bg-cream dark:bg-white/[0.04]">
                  <th
                    scope="row"
                    className="whitespace-nowrap px-6 py-5 align-top font-serif text-lg font-semibold text-ink dark:text-paper"
                  >
                    Claims
                  </th>
                  <td className="px-6 py-5 text-stone dark:text-stone/90 leading-relaxed">
                    {claimsNote}
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <div className="mt-20">
          <div className="max-w-2xl mb-8">
            <h2 className="font-serif text-3xl font-semibold text-ink dark:text-paper">
              Which specialties does PrimeCore bill in New York?
            </h2>
            <p className="mt-3 text-stone dark:text-stone/90 leading-relaxed">
              PrimeCore bills orthopedics, cardiology, neurology, pain management, and surgery in
              New York. Internal Medicine and Dermatology are billed and do not have a page. The
              note changes. The cycle does not.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <Link
              href="/specialties"
              className="card-lift rounded-md border hairline bg-paper p-6 dark:bg-white/[0.03]"
            >
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-golddark dark:text-goldlight">
                Index
              </p>
              <p className="mt-3 font-serif text-2xl font-semibold text-ink dark:text-paper">
                All specialties
              </p>
            </Link>
            {specialties.map((specialty) => (
              <Link
                key={specialty.slug}
                href={specialty.path}
                className="card-lift rounded-md border hairline bg-paper p-6 dark:bg-white/[0.03]"
              >
                <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-stone dark:text-stone/80">
                  New York
                </p>
                <p className="mt-3 font-serif text-2xl font-semibold text-ink dark:text-paper">
                  {specialty.shortName}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t hairline">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 py-20 grid lg:grid-cols-2 gap-12 items-start">
          <ScrollReveal blur={12}>
            <h2 className="font-serif text-3xl font-semibold text-ink dark:text-paper mb-4">
              What does the PrimeCore free review cover?
            </h2>
            <p className="text-stone dark:text-stone/90 text-base leading-relaxed">
              A PrimeCore senior reviewer reads the last 90 days of unpaid claims, unfiled appeals,
              and undercoded procedures, then sends a written report. There is no charge, and no
              contract is required to receive it.
            </p>
          </ScrollReveal>
          <ScrollReveal delay={0.15} blur={12}>
            <ContactForm />
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
}
