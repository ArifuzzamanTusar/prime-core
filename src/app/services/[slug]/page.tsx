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
import { getServicePage, servicePages } from '@/content/services';
import { JsonLdScript } from '@/components/JsonLd';
import { siteConfig } from '@/config';
import { withPageOg } from '@/lib/og/metadata';
import { faqPage, pageGraph, serviceNode } from '@/lib/schema';

type PageProps = {
  params: Promise<{ slug: string }>;
};

export const dynamicParams = false;

export function generateStaticParams() {
  return servicePages.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = getServicePage(slug);
  if (!service) return {};

  return withPageOg(service.slug, {
    title: service.metaTitle,
    description: service.description,
    keywords: [...service.keywords],
    alternates: {
      canonical: `${siteConfig.url}${service.path}`,
    },
  });
}

export default async function ServiceDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const service = getServicePage(slug);
  if (!service) notFound();

  const jsonLd = pageGraph(
    service.path,
    { name: service.title, description: service.description },
    [
      serviceNode({ path: service.path, name: service.title, description: service.description }),
      faqPage(service.path, service.faqs),
    ],
    [
      { name: 'Home', path: '/' },
      { name: 'Services', path: '/services' },
      { name: service.eyebrow, path: service.path },
    ],
  );

  return (
    <div className="bg-paper dark:bg-ink text-ink dark:text-paper min-h-screen">
      <JsonLdScript data={jsonLd} />

      <PageHero
        eyebrow={service.eyebrow}
        title={service.title}
        summary={service.summary}
        crumbs={[
          { label: 'Home', href: '/' },
          { label: 'Services', href: '/services' },
          { label: service.eyebrow },
        ]}
        secondaryHref="/services"
        secondaryLabel="All revenue cycle services"
      />

      <section className="max-w-7xl mx-auto px-6 lg:px-10 py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-start mb-16">
          <ScrollReveal blur={12}>
            <div className="space-y-4 text-base leading-relaxed text-stone dark:text-stone/90">
              {service.lead.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
              <p>
                See the{' '}
                <Link href="/services" className="text-golddark dark:text-goldlight underline">
                  revenue cycle overview
                </Link>
                , the{' '}
                <Link href="/results" className="text-golddark dark:text-goldlight underline">
                  trailing 90-day ledger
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
              caption={service.tableCaption}
              columns={['Step', 'What is checked']}
              rows={service.table.map((row) => ({ label: row.work, detail: row.check }))}
            />
          </ScrollReveal>
        </div>

        <SectionCards sections={service.sections} />

        <div className="mt-20">
          <span className="font-mono text-xs text-golddark dark:text-goldlight uppercase tracking-widest font-semibold block mb-6">
            Questions practices ask
          </span>
          <FaqCards items={service.faqs} />
        </div>

        <div className="mt-20">
          <h2 className="font-serif text-3xl font-semibold text-ink dark:text-paper mb-6">
            Related pages
          </h2>
          <LinkCards links={service.related} />
        </div>
      </section>

      <PageCta title={service.cta.title} body={service.cta.body} />
    </div>
  );
}
