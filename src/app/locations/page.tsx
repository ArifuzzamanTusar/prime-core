import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, MapPin } from 'lucide-react';
import FaqCards from '@/components/editorial/FaqCards';
import PageCta from '@/components/editorial/PageCta';
import PageHero from '@/components/editorial/PageHero';
import ScrollReveal from '@/components/ScrollReveal';
import { locations } from '@/content/locations';
import { JsonLdScript } from '@/components/JsonLd';
import { siteConfig } from '@/config';
import { withPageOg } from '@/lib/og/metadata';
import { faqPage, itemList, pageGraph } from '@/lib/schema';

const pagePath = '/locations';

const areaDetails: Record<string, { place: string; note: string }> = {
  'new-york': {
    place: 'New York State',
    note: 'Commercial plans, NY Medicaid Managed Care, Workers Compensation, and No-Fault.',
  },
  'new-york-city': {
    place: 'The boroughs',
    note: 'Manhattan, Brooklyn, Queens, the Bronx, and Staten Island. No borough office.',
  },
  'long-island': {
    place: 'Nassau and Suffolk',
    note: 'Both counties are billed from Manhattan. There is no Long Island office.',
  },
  westchester: {
    place: 'Westchester County',
    note: 'No office in White Plains, Yonkers, or New Rochelle.',
  },
};

export const metadata: Metadata = withPageOg('locations', {
  title: 'New York Billing Locations',
  description:
    'PrimeCore bills New York, New York City, Long Island, and Westchester from one office at 100 Park Avenue, 16th Floor. None of the area pages is a second office.',
  keywords: [
    'medical billing locations New York',
    'medical billing New York City',
    'medical billing Long Island',
    'medical billing Westchester',
  ],
  alternates: {
    canonical: `${siteConfig.url}${pagePath}`,
  },
});

const faqs = [
  {
    question: 'Is there more than one PrimeCore office?',
    answer:
      'No. The only office is 100 Park Avenue, 16th Floor, New York, NY 10017. New York City, Long Island, and Westchester are service areas, not extra offices.',
  },
  {
    question: 'Does a Long Island or Westchester practice have to visit Manhattan?',
    answer:
      'No. Daily billing is done in the practice EHR. The free 90-day review is a written report.',
  },
  {
    question: 'Does each area have its own clean claim rate?',
    answer:
      'No. The public figures are the trailing 90-day book: 96.8% clean claims, 28 days in A/R, 98.2% net collection, and 89.4% appeal resolution. A practice reads its own weekly ledger.',
  },
  {
    question: 'Which systems does the team use for these areas?',
    answer:
      'Epic, eClinicalWorks, Athenahealth, Kareo/Tebra, ModMed, AdvancedMD, NextGen, and Cerner. The list is the same for every area.',
  },
] as const;

export default function LocationsPage() {
  const jsonLd = pageGraph(
    pagePath,
    {
      name: 'Medical Billing Locations in New York',
      description:
        'PrimeCore bills New York, New York City, Long Island, and Westchester from one office at 100 Park Avenue, 16th Floor. None of the area pages is a second office.',
      type: 'CollectionPage',
    },
    [
      itemList(
        pagePath,
        'PrimeCore medical billing areas',
        locations.map((location) => ({ name: location.title, path: location.path })),
      ),
      faqPage(pagePath, faqs),
    ],
    [
      { name: 'Home', path: '/' },
      { name: 'Locations', path: pagePath },
    ],
  );

  return (
    <div className="bg-paper dark:bg-ink text-ink dark:text-paper min-h-screen">
      <JsonLdScript data={jsonLd} />

      <PageHero
        eyebrow="Locations"
        title="Medical billing locations in New York"
        summary="PrimeCore bills New York practices from one office, at 100 Park Avenue, 16th Floor, New York, NY 10017. The area pages cover the state, New York City, Long Island, and Westchester. None of them is a second office. The book rates, 96.8% clean claims, 28 days in A/R, and 98.2% net collection, are not a county rate."
        crumbs={[{ label: 'Home', href: '/' }, { label: 'Locations' }]}
        secondaryHref="/results"
        secondaryLabel="See the results ledger"
      />

      <section className="border-b hairline bg-cream dark:bg-white/[0.03]">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 py-10 grid sm:grid-cols-3 gap-8">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-golddark dark:text-goldlight">
              Office
            </p>
            <p className="mt-2 font-serif text-xl text-ink dark:text-paper flex items-start gap-2">
              <MapPin className="w-4 h-4 mt-1.5 shrink-0 text-golddark dark:text-goldlight" />
              <span>{siteConfig.contact.address.formatted}</span>
            </p>
          </div>
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-golddark dark:text-goldlight">
              Hours
            </p>
            <p className="mt-2 text-ink dark:text-paper">{siteConfig.contact.hours.display}</p>
          </div>
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-golddark dark:text-goldlight">
              Founded
            </p>
            <p className="mt-2 text-ink dark:text-paper">
              New York, {siteConfig.company.foundedYear}. One office for every area below.
            </p>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-6 lg:px-10 py-20">
        <ScrollReveal blur={12}>
          <div className="max-w-2xl mb-12">
            <div className="flex items-center gap-3 mb-4">
              <span className="rule-gold" />
              <p className="font-mono text-xs uppercase tracking-[0.25em] text-golddark dark:text-goldlight font-semibold">
                Service areas
              </p>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold tracking-tight text-ink dark:text-paper">
              What changes by area?
            </h2>
            <p className="mt-4 text-stone dark:text-stone/90 text-lg leading-relaxed">
              PrimeCore bills New York, New York City, Long Island, and Westchester from one office
              at 100 Park Avenue. The payer mix changes by area. The book rates do not. A practice
              keeps its own EHR.
            </p>
          </div>
        </ScrollReveal>

        <div className="grid md:grid-cols-2 gap-5">
          {locations.map((location, index) => {
            const detail = areaDetails[location.slug];
            return (
              <ScrollReveal key={location.slug} delay={index * 0.06} blur={10}>
                <Link
                  href={location.path}
                  className="card-lift group flex h-full flex-col rounded-md border hairline bg-paper p-8 shadow-sm dark:bg-white/[0.03]"
                >
                  <div className="flex justify-end">
                    <ArrowRight className="w-4 h-4 text-golddark transition-transform group-hover:translate-x-1 dark:text-goldlight" />
                  </div>
                  <h3 className="mt-6 font-serif text-3xl font-semibold text-ink dark:text-paper">
                    {location.shortName}
                  </h3>
                  <p className="mt-2 font-mono text-[11px] uppercase tracking-[0.18em] text-stone dark:text-stone/80">
                    {detail.place}
                  </p>
                  <p className="mt-4 text-[15px] leading-relaxed text-stone dark:text-stone/90">
                    {detail.note}
                  </p>
                </Link>
              </ScrollReveal>
            );
          })}
        </div>

        <div className="mt-20">
          <div className="max-w-2xl mb-8">
            <h2 className="font-serif text-3xl font-semibold text-ink dark:text-paper">
              How do the areas differ?
            </h2>
            <p className="mt-3 text-stone dark:text-stone/90 leading-relaxed">
              The geography changes. The office does not. Each name below opens that area page.
            </p>
          </div>
          <div className="overflow-x-auto rounded-md border hairline shadow-sm">
            <table className="w-full min-w-[640px] text-left border-collapse text-sm">
              <caption className="sr-only">
                New York billing areas served from 100 Park Avenue. There is no second office.
              </caption>
              <thead>
                <tr className="border-b border-gold/40 bg-ink font-mono text-[11px] uppercase tracking-[0.16em] text-white dark:bg-white/[0.08]">
                  <th scope="col" className="px-6 py-4 font-semibold">
                    Area
                  </th>
                  <th scope="col" className="px-6 py-4 font-semibold text-goldlight">
                    Geography
                  </th>
                  <th scope="col" className="px-6 py-4 font-semibold">
                    Office
                  </th>
                </tr>
              </thead>
              <tbody>
                {locations.map((location, index) => (
                  <tr
                    key={location.slug}
                    className={
                      index % 2 === 0
                        ? 'bg-paper dark:bg-ink'
                        : 'bg-cream dark:bg-white/[0.04]'
                    }
                  >
                    <th
                      scope="row"
                      className="whitespace-nowrap px-6 py-5 font-serif text-lg font-semibold text-ink dark:text-paper"
                    >
                      <Link
                        href={location.path}
                        className="hover:text-golddark dark:hover:text-goldlight"
                      >
                        {location.shortName}
                      </Link>
                    </th>
                    <td className="px-6 py-5 text-stone dark:text-stone/90 leading-relaxed">
                      {areaDetails[location.slug].place}. {areaDetails[location.slug].note}
                    </td>
                    <td className="whitespace-nowrap px-6 py-5 text-ink dark:text-paper">
                      Manhattan
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="mt-20 grid lg:grid-cols-3 gap-6">
          <section className="rounded-md border hairline bg-cream p-8 dark:bg-white/[0.03]">
            <h2 className="font-serif text-2xl font-semibold text-ink dark:text-paper">
              Where is the office?
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-stone dark:text-stone/90">
              {siteConfig.contact.address.formatted}. That is the headquarters on the{' '}
              <Link href="/about" className="text-golddark underline dark:text-goldlight">
                about page
              </Link>
              . PrimeCore does not open a storefront in each place it bills.
            </p>
          </section>
          <section className="rounded-md border hairline bg-cream p-8 dark:bg-white/[0.03]">
            <h2 className="font-serif text-2xl font-semibold text-ink dark:text-paper">
              Which payers show up?
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-stone dark:text-stone/90">
              Commercial plans, NY Medicaid Managed Care, and{' '}
              <Link
                href="/resources/workers-comp-no-fault-billing-new-york"
                className="text-golddark underline dark:text-goldlight"
              >
                Workers Compensation and No-Fault
              </Link>
              . The borough or the county does not change the form.
            </p>
          </section>
          <section className="rounded-md border hairline bg-cream p-8 dark:bg-white/[0.03]">
            <h2 className="font-serif text-2xl font-semibold text-ink dark:text-paper">
              Do areas publish their own rates?
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-stone dark:text-stone/90">
              No. 96.8% clean claims, 28 days in A/R, 98.2% net collection, and 89.4% appeal
              resolution are the trailing 90-day book on the{' '}
              <Link href="/results" className="text-golddark underline dark:text-goldlight">
                results ledger
              </Link>
              . A practice reads its own weekly ledger.
            </p>
          </section>
        </div>

        <div className="mt-20">
          <span className="font-mono text-xs text-golddark dark:text-goldlight uppercase tracking-widest font-semibold block mb-6">
            Questions practices ask
          </span>
          <FaqCards items={faqs} />
        </div>
      </section>

      <PageCta
        title="Which area should a practice start from?"
        body="Start with the area page that matches the practice, then request the free 90-day claims review. The review has no charge. Practices that continue are usually submitting claims within 10 to 14 business days, month to month, from the Manhattan office."
      />
    </div>
  );
}
