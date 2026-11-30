import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, MapPin } from 'lucide-react';
import FaqCards from '@/components/editorial/FaqCards';
import PageCta from '@/components/editorial/PageCta';
import PageHero from '@/components/editorial/PageHero';
import ScrollReveal from '@/components/ScrollReveal';
import { specialties } from '@/content/specialties';
import { JsonLdScript } from '@/components/JsonLd';
import { siteConfig } from '@/config';
import { withPageOg } from '@/lib/og/metadata';
import { faqPage, itemList, pageGraph } from '@/lib/schema';

const pagePath = '/specialties';

const specialtyDetails: Record<string, { focus: string; note: string }> = {
  'orthopedics-billing-new-york': {
    focus: 'Fracture care',
    note: 'Laterality, implants, and the global period. Injury visits can land on Workers Compensation or No-Fault.',
  },
  'cardiology-billing-new-york': {
    focus: 'Studies and procedures',
    note: 'Echo, stress testing, and intervention. Modifier 26 or TC when the practice reads a study it does not own.',
  },
  'neurology-billing-new-york': {
    focus: 'Tests and infusions',
    note: 'EEG, EMG, and buy-and-bill drugs, coded from the note and the authorization on file.',
  },
  'pain-management-billing-new-york': {
    focus: 'Injections',
    note: 'Level, laterality, and image guidance. A repeat injection is checked against the payer interval.',
  },
  'surgery-billing-new-york': {
    focus: 'Global period',
    note: 'The package, the assistant surgeon, and implants. Visits inside the package stay in the package.',
  },
};

const cardPlacement = [
  'xl:col-span-2',
  'xl:col-span-2',
  'xl:col-span-2',
  'xl:col-span-2 xl:col-start-2',
  'xl:col-span-2 xl:col-start-4',
];

export const metadata: Metadata = withPageOg('specialties', {
  title: 'New York Specialty Billing',
  description:
    'PrimeCore bills orthopedics, cardiology, neurology, pain management, and surgery from one office at 100 Park Avenue. The book rates are not a specialty rate.',
  keywords: [
    'orthopedic billing new york',
    'cardiology billing new york',
    'neurology billing new york',
    'pain management billing new york',
    'surgical billing new york',
  ],
  alternates: {
    canonical: `${siteConfig.url}${pagePath}`,
  },
});

const faqs = [
  {
    question: 'Does each specialty have its own clean claim rate?',
    answer:
      'No. The public figures are the trailing 90-day book: 96.8% clean claims, 28 days in A/R, 98.2% net collection, and 89.4% appeal resolution. A practice reads its own weekly ledger.',
  },
  {
    question: 'Are Internal Medicine and Dermatology billed?',
    answer:
      'Yes. Both are named on the about page. They do not have a page of their own. The pages here are the specialties with published claim checks.',
  },
  {
    question: 'Does a specialty practice have to change its EHR?',
    answer:
      'No. The team works in Epic, eClinicalWorks, Athenahealth, Kareo/Tebra, ModMed, AdvancedMD, NextGen, and Cerner. The list is the same for every specialty.',
  },
  {
    question: 'How long does a specialty practice take to go live?',
    answer:
      'Most practices are submitting claims within 10 to 14 business days. The free review covers the trailing 90 days and has no charge. The agreement is month to month.',
  },
] as const;

export default function SpecialtiesPage() {
  const jsonLd = pageGraph(
    pagePath,
    {
      name: 'Medical Billing Specialties in New York',
      description:
        'PrimeCore bills orthopedics, cardiology, neurology, pain management, and surgery from one office at 100 Park Avenue. The book rates are not a specialty rate.',
      type: 'CollectionPage',
    },
    [
      itemList(
        pagePath,
        'PrimeCore medical billing specialties',
        specialties.map((specialty) => ({ name: specialty.title, path: specialty.path })),
      ),
      faqPage(pagePath, faqs),
    ],
    [
      { name: 'Home', path: '/' },
      { name: 'Specialties', path: pagePath },
    ],
  );

  return (
    <div className="bg-paper dark:bg-ink text-ink dark:text-paper min-h-screen">
      <JsonLdScript data={jsonLd} />

      <PageHero
        eyebrow="Specialties"
        title="Medical billing specialties in New York"
        summary="PrimeCore bills orthopedics, cardiology, neurology, pain management, and surgery from one office, at 100 Park Avenue, 16th Floor, New York, NY 10017. Internal Medicine and Dermatology are served and do not have a page. The book rates, 96.8% clean claims, 28 days in A/R, and 98.2% net collection, are not a specialty rate."
        crumbs={[{ label: 'Home', href: '/' }, { label: 'Specialties' }]}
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
              Book
            </p>
            <p className="mt-2 text-ink dark:text-paper">
              96.8% clean claims. 28 days in A/R. 98.2% net collection.
            </p>
          </div>
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-golddark dark:text-goldlight">
              Coding
            </p>
            <p className="mt-2 text-ink dark:text-paper">
              An AAPC-certified coder assigned to the specialty. One team for every page below.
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
                Specialty pages
              </p>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold tracking-tight text-ink dark:text-paper">
              What changes on a specialty page?
            </h2>
            <p className="mt-4 text-stone dark:text-stone/90 text-lg leading-relaxed">
              PrimeCore bills orthopedics, cardiology, neurology, pain management, and surgery from
              one office. The note changes. The trailing 90-day book does not. It is 96.8% clean
              claims, 28 days in A/R, and 98.2% net collection.
            </p>
          </div>
        </ScrollReveal>

        <div className="grid md:grid-cols-2 xl:grid-cols-6 gap-5">
          {specialties.map((specialty, index) => {
            const detail = specialtyDetails[specialty.slug];
            return (
              <ScrollReveal
                key={specialty.slug}
                delay={index * 0.06}
                blur={10}
                className={`h-full ${cardPlacement[index]}`}
              >
                <Link
                  href={specialty.path}
                  className="card-lift group flex h-full flex-col rounded-md border hairline bg-paper p-8 shadow-sm dark:bg-white/[0.03]"
                >
                  <div className="flex justify-end">
                    <ArrowRight className="w-4 h-4 text-golddark transition-transform group-hover:translate-x-1 dark:text-goldlight" />
                  </div>
                  <h3 className="mt-6 font-serif text-3xl font-semibold text-ink dark:text-paper">
                    {specialty.shortName}
                  </h3>
                  <p className="mt-2 font-mono text-[11px] uppercase tracking-[0.18em] text-stone dark:text-stone/80">
                    {detail.focus}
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
              How do the pages differ?
            </h2>
            <p className="mt-3 text-stone dark:text-stone/90 leading-relaxed">
              The claim checks change. The published rate does not. Each name below opens that
              specialty page.
            </p>
          </div>
          <div className="overflow-x-auto rounded-md border hairline shadow-sm">
            <table className="w-full min-w-[640px] text-left border-collapse text-sm">
              <caption className="sr-only">
                Specialty billing pages. The trailing 90-day book is not a specialty rate.
              </caption>
              <thead>
                <tr className="border-b border-gold/40 bg-ink font-mono text-[11px] uppercase tracking-[0.16em] text-white dark:bg-white/[0.08]">
                  <th scope="col" className="px-6 py-4 font-semibold">
                    Specialty
                  </th>
                  <th scope="col" className="px-6 py-4 font-semibold text-goldlight">
                    Claim work
                  </th>
                  <th scope="col" className="px-6 py-4 font-semibold">
                    Rate
                  </th>
                </tr>
              </thead>
              <tbody>
                {specialties.map((specialty, index) => (
                  <tr
                    key={specialty.slug}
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
                        href={specialty.path}
                        className="hover:text-golddark dark:hover:text-goldlight"
                      >
                        {specialty.shortName}
                      </Link>
                    </th>
                    <td className="px-6 py-5 text-stone dark:text-stone/90 leading-relaxed">
                      {specialtyDetails[specialty.slug].focus}. {specialtyDetails[specialty.slug].note}
                    </td>
                    <td className="whitespace-nowrap px-6 py-5 text-ink dark:text-paper">
                      Book composite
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
              What do these pages share?
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-stone dark:text-stone/90">
              One Manhattan team and the{' '}
              <Link href="/services" className="text-golddark underline dark:text-goldlight">
                revenue cycle on the services page
              </Link>
              . The specialty changes the note the coder has to match. It does not change the
              office.
            </p>
          </section>
          <section className="rounded-md border hairline bg-cream p-8 dark:bg-white/[0.03]">
            <h2 className="font-serif text-2xl font-semibold text-ink dark:text-paper">
              Which specialties have no page?
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-stone dark:text-stone/90">
              Internal Medicine and Dermatology. Both are named on the{' '}
              <Link href="/about" className="text-golddark underline dark:text-goldlight">
                about page
              </Link>
              . They are billed from the same office and do not have a URL of their own.
            </p>
          </section>
          <section className="rounded-md border hairline bg-cream p-8 dark:bg-white/[0.03]">
            <h2 className="font-serif text-2xl font-semibold text-ink dark:text-paper">
              Do specialties publish their own rates?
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
        title="Which specialty should a practice start from?"
        body="Start with the specialty page that matches the practice, then request the free 90-day claims review. The review has no charge. Practices that continue are usually submitting claims within 10 to 14 business days, month to month, from the Manhattan office."
      />
    </div>
  );
}
