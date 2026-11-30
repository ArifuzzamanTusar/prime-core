import type { Metadata } from 'next';
import Link from 'next/link';
import FaqCards from '@/components/editorial/FaqCards';
import LinkCards from '@/components/editorial/LinkCards';
import PageCta from '@/components/editorial/PageCta';
import PageHero from '@/components/editorial/PageHero';
import SectionCards from '@/components/editorial/SectionCards';
import ScrollReveal from '@/components/ScrollReveal';
import { resultsComparison } from '@/content/results';
import { locations } from '@/content/locations';
import { specialties } from '@/content/specialties';
import { JsonLdScript } from '@/components/JsonLd';
import { siteConfig } from '@/config';
import { withPageOg } from '@/lib/og/metadata';
import { faqPage, pageGraph } from '@/lib/schema';

const pagePath = '/why-primecore';

export const metadata: Metadata = withPageOg('why-primecore', {
  title: 'Why Practices Choose PrimeCore',
  description:
    'Practices choose PrimeCore for 96.8% clean claims, 28 days in A/R, and 98.2% net collection on the 90-day book. Denials stay open on month-to-month terms.',
  keywords: [
    'why choose PrimeCore',
    'medical billing partner New York',
    'why switch medical billing company',
  ],
  alternates: {
    canonical: `${siteConfig.url}${pagePath}`,
  },
});

const reasons = [
  {
    id: 'coders',
    heading: 'Who codes each claim?',
    paragraphs: [
      'An AAPC-certified coder assigned to the specialty touches every claim. Core coding stays with that specialist. PrimeCore does not send the chart to an uncertified call center.',
      'The coder reads the note, the payer rule, and the specialty checks before the claim leaves. Orthopedics, cardiology, neurology, pain management, and surgery each have a page that lists those checks. Internal medicine and dermatology are on the about page.',
    ],
  },
  {
    id: 'ledger',
    heading: 'What is on the Monday ledger?',
    paragraphs: [
      'Every Monday the practice receives a performance ledger. A live view sits in the practice EHR or practice management system. The numbers on that ledger are the numbers the account team uses. There is no second set of figures.',
      'Long Island Neurological Associates in Garden City reports days in A/R at 26. The published example says that figure came down from 49. That is one practice. It is not the 28-day book composite on the results ledger.',
    ],
  },
  {
    id: 'denials',
    heading: 'What happens to a denied claim?',
    paragraphs: [
      'A denial stays open. The team triages the cause, files the appeal, and tracks it until the payer pays or the appeal is exhausted. The trailing 90-day book shows an 89.4% denial appeal resolution rate.',
      'Empire State Orthopedics in New York described a prior denial rate around 14%, with balances written off after 90 days. Within four months the practice reported a 97.4% clean claim rate and more than $185,000 recovered. That is one practice example, not the book composite. Denial management follows the same rule.',
    ],
  },
  {
    id: 'terms',
    heading: 'How long is the contract?',
    paragraphs: [
      'The agreement is month to month. PrimeCore does not use a multi-year lock-in. Most practices are submitting claims within 10 to 14 business days, without a break in active cash flow.',
      'Before any agreement, a senior reviewer reads a sample of the trailing 90 days. The review looks for unpaid claims, unfiled appeals, and undercoded procedures, then sends a written report. The review has no charge.',
    ],
  },
  {
    id: 'office',
    heading: 'Which office and which payers?',
    paragraphs: [
      `The only office is ${siteConfig.contact.address.formatted}. Hours are ${siteConfig.contact.hours.display}. Long Island and Westchester practices are billed from that office. There is no second office.`,
      'The coders work New York Medicaid Managed Care, Workers Compensation, No-Fault, Medicare, and commercial plans. Westchester Multispecialty Group in White Plains reported a 98.6% net collection rate after review of Commercial, Medicare, and NY Medicaid modifiers. That rate belongs to the group. The book composite net collection rate is 98.2%.',
    ],
  },
] as const;

const faqs = [
  {
    question: 'Are the book figures a promise for a new practice?',
    answer:
      'No. The 96.8% clean claim rate, 28 days in A/R, 98.2% net collection, and 89.4% appeal resolution describe the trailing 90-day book. A new practice depends on its documentation, payer mix, and the claims already on file. The weekly ledger is the figure for that practice.',
  },
  {
    question: 'Which systems can the team work in?',
    answer:
      'Epic, eClinicalWorks, Athenahealth, Kareo/Tebra, ModMed, AdvancedMD, NextGen, and Cerner. The account team works inside the system the practice already uses.',
  },
  {
    question: 'What does the free review cover?',
    answer:
      'A senior reviewer reads a sample of the trailing 90 days, including unpaid claims, unfiled appeals, and undercoded procedures, and sends a written report. There is no charge and no obligation to continue.',
  },
  {
    question: 'Is the work limited to New York?',
    answer:
      'New York practices are the primary book, and the only office is in Manhattan. The company description also says the firm is expanding nationally. Practices on Long Island and in Westchester use the Park Avenue team. PrimeCore does not open a storefront in each city it bills.',
  },
  {
    question: 'How is protected health information handled?',
    answer:
      'A Business Associate Agreement is signed before any protected health information is received. The HIPAA notice states TLS 1.3 in transit, AES-256 at rest, role-based access with multi-factor authentication, audit logs of chart views and claim edits, and SOC 2 Type II certified cloud data centers.',
  },
] as const;

export default function WhyPrimeCorePage() {
  const jsonLd = pageGraph(
    pagePath,
    {
      name: 'Why Practices Choose PrimeCore',
      description:
        'Practices choose PrimeCore for 96.8% clean claims, 28 days in A/R, and 98.2% net collection on the 90-day book. Denials stay open on month-to-month terms.',
    },
    [faqPage(pagePath, faqs)],
    [
      { name: 'Home', path: '/' },
      { name: 'Why PrimeCore', path: pagePath },
    ],
  );

  return (
    <div className="bg-paper dark:bg-ink text-ink dark:text-paper min-h-screen">
      <JsonLdScript data={jsonLd} />

      <PageHero
        eyebrow="Why PrimeCore"
        title="Why practices choose PrimeCore"
        summary="Practices choose PrimeCore because the trailing 90-day book shows a 96.8% clean claim rate, 28 days in A/R, and a 98.2% net collection rate. An AAPC-certified coder touches each claim. Denials stay open until they are resolved. The agreement is month to month."
        crumbs={[{ label: 'Home', href: '/' }, { label: 'Why PrimeCore' }]}
        secondaryHref="/results"
        secondaryLabel="See the results ledger"
      />

      <section className="max-w-7xl mx-auto px-6 lg:px-10 py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-start mb-20">
          <ScrollReveal blur={12}>
            <div className="space-y-4 text-base leading-relaxed text-stone dark:text-stone/90">
              <p>
                PrimeCore&apos;s trailing 90-day book is 96.8% clean claims, 28 days in A/R, 98.2%
                net collection, and 89.4% denial appeal resolution. Those rates describe the whole
                book of active practices. They do not describe a single group. Each practice
                receives its own weekly ledger, and that ledger is the figure that belongs to the
                practice.
              </p>
              <p>
                The results page states the book is audited weekly against payer remittance files
                (835/ERA), with no artificial write-offs. The table puts the book next to the
                ranges already printed on that page.
              </p>
              <p>
                Read the{' '}
                <Link href="/results" className="text-golddark dark:text-goldlight underline">
                  trailing 90-day performance ledger
                </Link>
                , the{' '}
                <Link href="/services" className="text-golddark dark:text-goldlight underline">
                  full revenue cycle services
                </Link>
                , and the{' '}
                <Link href="/about" className="text-golddark dark:text-goldlight underline">
                  New York team
                </Link>
                .
              </p>
            </div>
          </ScrollReveal>
          <ScrollReveal delay={0.15} blur={12}>
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-golddark dark:text-goldlight mb-4">
                Trailing 90-day book composite
              </p>
              <div className="overflow-x-auto rounded-md border hairline shadow-sm">
                <table className="w-full text-left border-collapse text-sm">
                  <caption className="sr-only">
                    Trailing 90-day book composite compared with the ranges published on the results
                    ledger. The book figures are not a single practice.
                  </caption>
                  <thead>
                    <tr className="bg-ink text-white font-mono text-xs uppercase tracking-wider">
                      <th scope="col" className="p-4">
                        Metric
                      </th>
                      <th scope="col" className="p-4">
                        Published range
                      </th>
                      <th scope="col" className="p-4 text-goldlight">
                        PrimeCore book
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {resultsComparison.map((row, index) => (
                      <tr
                        key={row.metric}
                        className={
                          index % 2 === 0
                            ? 'bg-paper dark:bg-ink'
                            : 'bg-cream dark:bg-white/[0.03]'
                        }
                      >
                        <th
                          scope="row"
                          className="p-4 align-top font-semibold text-ink dark:text-paper"
                        >
                          {row.metric}
                        </th>
                        <td className="p-4 align-top text-stone dark:text-stone/90">
                          {row.industry}
                        </td>
                        <td className="p-4 align-top font-mono font-semibold text-golddark dark:text-goldlight">
                          {row.primecore}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </ScrollReveal>
        </div>

        <SectionCards sections={reasons} />

        <div className="mt-16">
          <ScrollReveal blur={12}>
            <h2 className="font-serif text-3xl font-semibold text-ink dark:text-paper mb-4">
              How do practice examples differ from the book?
            </h2>
            <p className="max-w-3xl text-stone dark:text-stone/90 leading-relaxed mb-8">
              The published examples sit on the homepage. Each one names a practice and a change
              after the switch. None of them is the trailing 90-day composite.
            </p>
          </ScrollReveal>
          <div className="overflow-x-auto rounded-md border hairline shadow-sm">
            <table className="w-full text-left border-collapse text-sm">
              <caption className="sr-only">
                Individual practice examples. These are not the trailing 90-day book composite.
              </caption>
              <thead>
                <tr className="bg-ink text-white font-mono text-xs uppercase tracking-wider">
                  <th scope="col" className="p-4">
                    Practice
                  </th>
                  <th scope="col" className="p-4">
                    Published example
                  </th>
                  <th scope="col" className="p-4 text-goldlight">
                    Not the book rate
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr className="bg-paper dark:bg-ink">
                  <th scope="row" className="p-4 align-top font-semibold text-ink dark:text-paper">
                    Empire State Orthopedics, New York, NY
                  </th>
                  <td className="p-4 align-top text-stone dark:text-stone/90">
                    Denial rate around 14% before the switch. Clean claim rate 97.4% within four
                    months. More than $185,000 recovered. Revenue up 18% in 120 days.
                  </td>
                  <td className="p-4 align-top text-stone dark:text-stone/90">
                    Book clean claim rate is 96.8%.
                  </td>
                </tr>
                <tr className="bg-cream dark:bg-white/[0.03]">
                  <th scope="row" className="p-4 align-top font-semibold text-ink dark:text-paper">
                    Long Island Neurological Associates, Garden City, NY
                  </th>
                  <td className="p-4 align-top text-stone dark:text-stone/90">
                    Days in A/R reported at 26, down from 49. A weekly ledger arrives each Monday.
                  </td>
                  <td className="p-4 align-top text-stone dark:text-stone/90">
                    Book days in A/R is 28.
                  </td>
                </tr>
                <tr className="bg-paper dark:bg-ink">
                  <th scope="row" className="p-4 align-top font-semibold text-ink dark:text-paper">
                    Westchester Multispecialty Group, White Plains, NY
                  </th>
                  <td className="p-4 align-top text-stone dark:text-stone/90">
                    98.6% net collection after coder review of Commercial, Medicare, and NY
                    Medicaid modifiers.
                  </td>
                  <td className="p-4 align-top text-stone dark:text-stone/90">
                    Book net collection is 98.2%.
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <div className="mt-20">
          <span className="font-mono text-xs text-golddark dark:text-goldlight uppercase tracking-widest font-semibold block mb-6">
            Questions practices ask
          </span>
          <FaqCards items={faqs} />
        </div>

        <div className="mt-20">
          <h2 className="font-serif text-3xl font-semibold text-ink dark:text-paper mb-6">
            Where to read the work in detail
          </h2>
          <LinkCards
            links={[
              { href: '/services', label: 'Full revenue cycle services' },
              { href: '/results', label: 'Trailing 90-day performance ledger' },
              { href: '/about', label: 'New York team and specialties served' },
              { href: '/resources', label: 'Resources' },
              ...specialties.map((specialty) => ({
                href: specialty.path,
                label: specialty.navLabel,
              })),
              ...locations.map((location) => ({
                href: location.path,
                label: location.navLabel,
              })),
            ]}
          />
        </div>
      </section>

      <PageCta
        title="What does a free review show?"
        body="A senior reviewer reads a sample of the trailing 90 days and sends a written report. There is no charge. Practices that continue are usually submitting claims within 10 to 14 business days. The agreement is month to month."
      />
    </div>
  );
}
