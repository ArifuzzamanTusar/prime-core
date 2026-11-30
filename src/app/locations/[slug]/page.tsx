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
import { getLocation, locations } from '@/content/locations';
import { JsonLdScript } from '@/components/JsonLd';
import { siteConfig } from '@/config';
import { withPageOg } from '@/lib/og/metadata';
import { faqPage, locationArea, pageGraph, serviceNode } from '@/lib/schema';

type PageProps = {
  params: Promise<{ slug: string }>;
};

export const dynamicParams = false;

export function generateStaticParams() {
  return locations.map((location) => ({ slug: location.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const location = getLocation(slug);
  if (!location) return {};

  return withPageOg(location.slug, {
    title: location.metaTitle,
    description: location.description,
    keywords: [...location.keywords],
    alternates: {
      canonical: `${siteConfig.url}${location.path}`,
    },
  });
}

export default async function LocationPage({ params }: PageProps) {
  const { slug } = await params;
  const location = getLocation(slug);
  if (!location) notFound();

  const relatedPlaces = locations.filter((item) => item.slug !== location.slug);
  const jsonLd = pageGraph(
    location.path,
    { name: location.title, description: location.description },
    [
      serviceNode({
        path: location.path,
        name: location.title,
        description: location.description,
        serviceType: location.serviceType,
        areaServed: locationArea(location.slug),
      }),
      faqPage(location.path, location.faqs),
    ],
    [
      { name: 'Home', path: '/' },
      { name: 'Locations', path: '/locations' },
      { name: location.shortName, path: location.path },
    ],
  );

  return (
    <div className="bg-paper dark:bg-ink text-ink dark:text-paper min-h-screen">
      <JsonLdScript data={jsonLd} />

      <PageHero
        eyebrow={location.eyebrow}
        title={location.title}
        summary={location.lead[0]}
        crumbs={[
          { label: 'Home', href: '/' },
          { label: 'Locations', href: '/locations' },
          { label: location.shortName },
        ]}
        secondaryHref="/services"
        secondaryLabel="Full revenue cycle services"
      />

      <section className="max-w-7xl mx-auto px-6 lg:px-10 py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-start mb-16">
          <ScrollReveal blur={12}>
            <div>
              <span className="font-mono text-xs text-golddark dark:text-goldlight uppercase tracking-widest font-semibold block mb-2">
                One office, this service area
              </span>
              <div className="space-y-4 text-base leading-relaxed text-stone dark:text-stone/90">
                {location.lead.slice(1).map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </div>
          </ScrollReveal>
          <ScrollReveal delay={0.15} blur={12}>
            <DataTable
              caption={location.tableCaption}
              columns={['Item', 'Fact']}
              rows={location.table.map((row) => ({ label: row.work, detail: row.check }))}
            />
          </ScrollReveal>
        </div>

        <SectionCards sections={location.sections} />

        <div className="mt-16 grid lg:grid-cols-2 gap-12 items-start">
          <ScrollReveal blur={12}>
            <div>
              <h2 className="font-serif text-3xl font-semibold text-ink dark:text-paper mb-4">
                Which results are published for {location.shortName}?
              </h2>
              <p className="text-stone dark:text-stone/90 leading-relaxed">
                These figures are the trailing 90-day book composite for the whole PrimeCore book.
                They are not a separate {location.shortName} rate and they are not a promise for one
                practice. The same numbers are on the{' '}
                <Link href="/results" className="text-golddark dark:text-goldlight underline">
                  results ledger
                </Link>
                .
              </p>
            </div>
          </ScrollReveal>
          <ScrollReveal delay={0.15} blur={12}>
            <DataTable
              caption={`Trailing 90-day book composite. Not a ${location.shortName} promise.`}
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
          <FaqCards items={location.faqs} />
        </div>

        <div className="mt-20">
          <h2 className="font-serif text-3xl font-semibold text-ink dark:text-paper mb-6">Related reading</h2>
          <LinkCards
            links={[
              { href: '/services', label: 'Full revenue cycle services' },
              { href: '/results', label: 'Trailing 90-day book' },
              { href: '/specialties', label: 'Specialty billing pages' },
              { href: '/locations', label: 'All New York billing areas' },
              ...location.related.map((item) => ({ href: item.href, label: item.label })),
              ...relatedPlaces.map((item) => ({ href: item.path, label: item.navLabel })),
            ]}
          />
        </div>
      </section>

      <PageCta
        title={`How does a ${location.shortName} practice start?`}
        body="Request a free 90-day claims analysis. There is no charge for the review. Practices that continue are usually submitting claims within 10 to 14 business days. The agreement is month to month."
      />
    </div>
  );
}
