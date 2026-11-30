import type { Metadata } from 'next';
import Link from 'next/link';
import FaqCards from '@/components/editorial/FaqCards';
import LinkCards from '@/components/editorial/LinkCards';
import PageCta from '@/components/editorial/PageCta';
import PageHero from '@/components/editorial/PageHero';
import { JsonLdScript } from '@/components/JsonLd';
import { siteConfig } from '@/config';
import { withPageOg } from '@/lib/og/metadata';
import { faqPage, pageGraph } from '@/lib/schema';

const pagePath = '/faq';

export const metadata: Metadata = withPageOg('faq', {
  title: 'Billing Questions Answered',
  description:
    'What PrimeCore bills, what happens before the first claim, the month-to-month agreement, and how to read the 90-day book. Homepage questions are not repeated.',
  alternates: {
    canonical: `${siteConfig.url}${pagePath}`,
  },
});

const work = [
  {
    question: 'What work is on the account?',
    answer:
      'A PrimeCore account covers coding from the note, daily claim scrubbing and submission, denial follow-up, payment posting, patient statements, and a weekly ledger. Claims submission is described on the services page and the homepage. It does not have a separate URL.',
  },
  {
    question: 'Who codes the visit?',
    answer:
      'A PrimeCore AAPC-certified coder assigned to the specialty reads the chart. Core coding is not sent to an uncertified queue. A missing side, level, or implant is sent back before the claim goes out.',
  },
  {
    question: 'What happens to a denied claim?',
    answer:
      'PrimeCore starts triage within 24 hours. An appeal goes out when the note supports the service. A write-off waits for medical director authorization. The denial stays on the ledger until one of those two things happens.',
  },
  {
    question: 'Where is a payment posted, and who gets the statement?',
    answer:
      'ERA and EOB payments are posted daily and matched to what the payer paid. The patient statement says what is owed and why. Follow-up covers balances past 60, 90, and 120 days.',
  },
] as const;

const starting = [
  {
    question: 'What happens to claims the prior biller already sent?',
    answer:
      'They are not stopped for the switch. Open denials come with the account. A denial the prior company left unworked is still a claim, and it is triaged the same way as a new one.',
  },
  {
    question: 'What has to be in place before a chart is opened?',
    answer:
      'A signed Business Associate Agreement, and access to the EHR the practice already uses. If the practice wants the written review first, the reviewer reads a sample of the trailing 90 days. That report does not require a contract.',
  },
  {
    question: 'Does the practice have to change its EHR?',
    answer:
      'No. PrimeCore works inside the system the practice already has. The practice does not move charts to a new system to start.',
  },
] as const;

const agreement = [
  {
    question: 'What is the fee judged on?',
    answer:
      'PrimeCore judges the account on what was collected against the allowable, not on how many claims left the office. A clearinghouse fee does not change if the claim is later written off. The ledger is where that difference shows up.',
  },
  {
    question: 'Is a contract required to receive the written review?',
    answer:
      'No. A senior reviewer reads the trailing 90 days, lists unpaid claims, unfiled appeals, and undercoded procedures, and sends the report. There is no charge. Continuing after that report is a separate decision.',
  },
  {
    question: 'When is the Business Associate Agreement signed?',
    answer:
      'Before any chart is shared. The HIPAA notice covers encryption in transit and at rest, access control, and the audit trail on chart views and claim edits.',
  },
] as const;

const ledger = [
  {
    question: 'Are the published rates this practice\'s rates?',
    answer:
      'No. PrimeCore publishes 96.8% clean claims, 28 days in A/R, 98.2% net collection, and 89.4% appeal resolution as the trailing 90-day book. A practice reads its own weekly ledger for its own result.',
  },
  {
    question: 'What does the Monday ledger show?',
    answer:
      'Clean claims, days in A/R, and what is still open, including denials. It is the same set of numbers the account lead uses. The lead meets the practice monthly to go through payer patterns.',
  },
  {
    question: 'Do specialty or area pages publish a separate rate?',
    answer:
      'No. Orthopedics, cardiology, neurology, pain management, and surgery have pages because the note changes. New York, the city, Long Island, and Westchester have pages because the geography changes. The book does not. Internal Medicine and Dermatology are billed and do not have a page of their own.',
  },
  {
    question: 'How should the homepage examples be read?',
    answer:
      'They belong to those practices. A rate inside a quote is that group\'s result. It is not the trailing 90-day book on the results ledger.',
  },
  {
    question: 'How does a practice reach the office?',
    answer:
      'Use the form on the PrimeCore contact page, or email info@primecoremb.com. The only office is 100 Park Avenue, 16th Floor, New York, NY 10017. Hours are Monday through Friday, 8:00 AM to 6:00 PM EST.',
  },
] as const;

export default function FaqPage() {
  const jsonLd = pageGraph(
    pagePath,
    {
      name: 'Frequently Asked Questions',
      description:
        'What PrimeCore bills, what happens before the first claim, the month-to-month agreement, and how to read the 90-day book. Homepage questions are not repeated.',
    },
    [faqPage(pagePath, [...work, ...starting, ...agreement, ...ledger])],
    [
      { name: 'Home', path: '/' },
      { name: 'Questions', path: pagePath },
    ],
  );

  return (
    <div className="bg-paper dark:bg-ink text-ink dark:text-paper min-h-screen">
      <JsonLdScript data={jsonLd} />

      <PageHero
        eyebrow="Questions"
        title="Questions that come after the homepage"
        summary="PrimeCore Medical Billing codes, submits, and collects for New York practices from 100 Park Avenue. The trailing 90-day book is 96.8% clean claims, 28 days in A/R, 98.2% net collection, and 89.4% appeal resolution. The questions below cover the work, the agreement, and how to read those figures."
        crumbs={[{ label: 'Home', href: '/' }, { label: 'Questions' }]}
        secondaryHref="/results"
        secondaryLabel="See the results ledger"
      />

      <section className="max-w-7xl mx-auto px-6 lg:px-10 py-20">
        <div className="max-w-2xl mb-10">
          <h2 className="font-serif text-3xl font-semibold text-ink dark:text-paper">
            What does PrimeCore bill?
          </h2>
          <p className="mt-3 text-stone dark:text-stone/90 leading-relaxed">
            PrimeCore bills the cycle from the note to the deposit: coding, daily submission, denials, posting, patient balances, and a weekly ledger. Each step below is also on the{' '}
            <Link href="/services" className="text-golddark underline dark:text-goldlight">
              services page
            </Link>
            .
          </p>
        </div>
        <FaqCards items={work} />

        <div className="max-w-2xl mt-20 mb-10">
          <h2 className="font-serif text-3xl font-semibold text-ink dark:text-paper">
            What happens before the first PrimeCore claim?
          </h2>
          <p className="mt-3 text-stone dark:text-stone/90 leading-relaxed">
            PrimeCore does not stop claims already in process. PrimeCore does not open a chart
            before the Business Associate Agreement that covers that chart.
          </p>
        </div>
        <FaqCards items={starting} />

        <div className="max-w-2xl mt-20 mb-10">
          <h2 className="font-serif text-3xl font-semibold text-ink dark:text-paper">
            Does PrimeCore require a long contract?
          </h2>
          <p className="mt-3 text-stone dark:text-stone/90 leading-relaxed">
            No. A PrimeCore agreement is month to month. The questions here cover the review and
            the point at which a chart can be opened.
          </p>
        </div>
        <FaqCards items={agreement} />

        <div className="max-w-2xl mt-20 mb-10">
          <h2 className="font-serif text-3xl font-semibold text-ink dark:text-paper">
            How should a practice read the PrimeCore figures?
          </h2>
          <p className="mt-3 text-stone dark:text-stone/90 leading-relaxed">
            The PrimeCore figures are the trailing 90-day book: 96.8% clean claims, 28 days in A/R, 98.2% net collection, and 89.4% appeal resolution. They are not a specialty rate or a county rate. The book composite is on the{' '}
            <Link href="/results" className="text-golddark underline dark:text-goldlight">
              results ledger
            </Link>
            . A practice that wants its own file reviewed starts at{' '}
            <Link href="/contact" className="text-golddark underline dark:text-goldlight">
              the contact page
            </Link>
            .
          </p>
        </div>
        <FaqCards items={ledger} />

        <div className="mt-20">
          <h2 className="font-serif text-3xl font-semibold text-ink dark:text-paper mb-6">
            Where to read the longer version
          </h2>
          <LinkCards
            links={[
              { href: '/services', label: 'The revenue cycle' },
              { href: '/results', label: 'Trailing 90-day book' },
              { href: '/why-primecore', label: 'Why practices choose PrimeCore' },
              { href: '/hipaa', label: 'HIPAA compliance notice' },
              { href: '/specialties', label: 'Specialty billing pages' },
              { href: '/locations', label: 'Area pages' },
              { href: '/resources', label: 'Resources' },
            ]}
          />
        </div>
      </section>

      <PageCta
        title="The review covers the last 90 days."
        body="A senior reviewer reads the claims and sends a written report. There is no charge. No contract is required to receive it. Practices that continue are usually submitting claims within 10 to 14 business days, month to month."
      />
    </div>
  );
}
