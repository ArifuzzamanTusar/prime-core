import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import DataTable from '@/components/editorial/DataTable';
import FaqCards from '@/components/editorial/FaqCards';
import LinkCards from '@/components/editorial/LinkCards';
import PageCta from '@/components/editorial/PageCta';
import PageHero from '@/components/editorial/PageHero';
import SectionCards from '@/components/editorial/SectionCards';
import ScrollReveal from '@/components/ScrollReveal';
import { resultsComparison } from '@/content/results';
import { getSpecialty, specialties } from '@/content/specialties';
import { JsonLdScript } from '@/components/JsonLd';
import { siteConfig } from '@/config';
import { withPageOg } from '@/lib/og/metadata';
import { faqPage, pageGraph, serviceNode } from '@/lib/schema';

type PageProps = {
  params: Promise<{ slug: string }>;
};

export const dynamicParams = false;

export function generateStaticParams() {
  return specialties.map((specialty) => ({ slug: specialty.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const specialty = getSpecialty(slug);
  if (!specialty) return {};

  return withPageOg(specialty.slug, {
    title: specialty.metaTitle,
    description: specialty.description,
    keywords: [...specialty.keywords],
    alternates: {
      canonical: `${siteConfig.url}${specialty.path}`,
    },
  });
}

export default async function SpecialtyPage({ params }: PageProps) {
  const { slug } = await params;
  const specialty = getSpecialty(slug);
  if (!specialty) notFound();

  const related = specialties.filter((item) => item.slug !== specialty.slug);
  const jsonLd = pageGraph(
    specialty.path,
    { name: specialty.title, description: specialty.description },
    [
      serviceNode({
        path: specialty.path,
        name: specialty.title,
        description: specialty.description,
        serviceType: specialty.serviceType,
      }),
      faqPage(specialty.path, specialty.faqs),
    ],
    [
      { name: 'Home', path: '/' },
      { name: 'Specialties', path: '/specialties' },
      { name: specialty.shortName, path: specialty.path },
    ],
  );

  return (
    <div className="bg-paper dark:bg-ink text-ink dark:text-paper min-h-screen">
      <JsonLdScript data={jsonLd} />

      <PageHero
        eyebrow={specialty.eyebrow}
        title={specialty.title}
        summary={specialty.lead[0]}
        crumbs={[
          { label: 'Home', href: '/' },
          { label: 'Specialties', href: '/specialties' },
          { label: specialty.shortName },
        ]}
        secondaryHref="/services"
        secondaryLabel="Full revenue cycle services"
      />

      <section className="max-w-7xl mx-auto px-6 lg:px-10 py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-start mb-16">
          <ScrollReveal blur={12}>
            <div>
              <span className="font-mono text-xs text-golddark dark:text-goldlight uppercase tracking-widest font-semibold block mb-2">
                How the work is scoped
              </span>
              <div className="space-y-4 text-base leading-relaxed text-stone dark:text-stone/90">
                {specialty.lead.slice(1).map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
              <p className="mt-6 text-sm leading-relaxed text-stone dark:text-stone/90">
                See the{' '}
                <Link href="/services" className="text-golddark dark:text-goldlight underline">
                  full revenue cycle services
                </Link>
                , the{' '}
                <Link href="/results" className="text-golddark dark:text-goldlight underline">
                  trailing 90-day performance ledger
                </Link>
                , and the{' '}
                <Link href="/contact" className="text-golddark dark:text-goldlight underline">
                  free revenue analysis
                </Link>
                .
              </p>
            </div>
          </ScrollReveal>
          <ScrollReveal delay={0.15} blur={12}>
            <DataTable
              caption={specialty.tableCaption}
              columns={['Work', 'What the coder checks']}
              rows={specialty.table.map((row) => ({ label: row.work, detail: row.check }))}
            />
          </ScrollReveal>
        </div>

        <SectionCards sections={specialty.sections} />

        <div className="mt-16 grid lg:grid-cols-2 gap-12 items-start">
          <ScrollReveal blur={12}>
            <div>
              <h2 className="font-serif text-3xl font-semibold text-ink dark:text-paper mb-4">
                What results should {specialty.article} {specialty.practiceLabel} practice compare against?
              </h2>
              <p className="text-stone dark:text-stone/90 leading-relaxed">
                These figures are the trailing 90-day book composite for the whole PrimeCore book.
                They are not {specialty.article} {specialty.practiceLabel}-only rate. The same numbers
                are on the{' '}
                <Link href="/results" className="text-golddark dark:text-goldlight underline">
                  results ledger
                </Link>
                . A practice’s own weekly ledger is the figure that describes that practice.
              </p>
            </div>
          </ScrollReveal>
          <ScrollReveal delay={0.15} blur={12}>
            <DataTable
              caption={`Trailing 90-day book composite. Not ${specialty.article} ${specialty.practiceLabel}-only rate.`}
              columns={['Metric', 'Book composite']}
              emphasizeValue
              rows={resultsComparison.map((row) => ({ label: row.metric, detail: row.primecore }))}
            />
          </ScrollReveal>
        </div>

        <div className="mt-20">
          <span className="font-mono text-xs text-golddark dark:text-goldlight uppercase tracking-widest font-semibold block mb-6">
            Questions practices ask
          </span>
          <FaqCards items={specialty.faqs} />
        </div>

        <div className="mt-20">
          <h2 className="font-serif text-3xl font-semibold text-ink dark:text-paper mb-6">
            Other specialty billing pages
          </h2>
          <LinkCards
            links={[
              { href: '/services', label: 'Full revenue cycle services' },
              { href: '/results', label: 'Trailing 90-day book' },
              { href: '/locations', label: 'New York billing areas' },
              { href: '/specialties', label: 'All specialty billing pages' },
              ...related.map((item) => ({ href: item.path, label: item.navLabel })),
            ]}
          />
          <p className="mt-6 text-sm leading-relaxed text-stone dark:text-stone/90">
            The{' '}
            <Link href="/specialties" className="text-golddark dark:text-goldlight underline">
              specialties page
            </Link>{' '}
            lists these pages. The{' '}
            <Link href="/about" className="text-golddark dark:text-goldlight underline">
              about page
            </Link>{' '}
            also names Internal Medicine and Dermatology.
          </p>
        </div>
      </section>

      <PageCta
        title={`How does ${specialty.article} ${specialty.practiceLabel} practice start?`}
        body="Request a free 90-day claims analysis. A senior reviewer reads the trailing 90 days and sends a written report. There is no charge for the review. Practices that continue are usually submitting claims within 10 to 14 business days. The agreement is month to month."
      />
    </div>
  );
}
