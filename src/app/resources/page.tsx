import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import PageHero from '@/components/editorial/PageHero';
import { JsonLdScript } from '@/components/JsonLd';
import { siteConfig } from '@/config';
import { formatPostDate, getPosts, postKicker } from '@/lib/posts';
import { withPageOg } from '@/lib/og/metadata';
import { itemList, pageGraph } from '@/lib/schema';

export const metadata: Metadata = withPageOg('resources', {
  title: 'Revenue Cycle by Category',
  description:
    'Short briefings from PrimeCore Medical Billing on coding, New York denials, Medicaid managed care, Workers Compensation, and the figures on the results ledger.',
  alternates: {
    canonical: `${siteConfig.url}/resources`,
  },
});

export default function ResourcesPage() {
  const posts = getPosts();
  const jsonLd = pageGraph(
    '/resources',
    {
      name: 'Revenue cycle by category',
      description:
        'Short briefings from PrimeCore Medical Billing on coding, New York denials, Medicaid managed care, Workers Compensation, and the figures on the results ledger.',
      type: 'Blog',
    },
    [
      itemList(
        '/resources',
        'Revenue cycle by category',
        posts.map((post) => ({ name: post.title, path: post.permalink })),
      ),
    ],
  );

  return (
    <div className="bg-paper dark:bg-ink text-ink dark:text-paper min-h-screen">
      <JsonLdScript data={jsonLd} />
      <PageHero
        eyebrow="Resources"
        title="The revenue cycle, by category."
        summary="Short briefings drawn from PrimeCore's services and the figures already published on the results ledger."
        secondaryHref="/results"
        secondaryLabel="Performance ledger"
      />

      <section className="max-w-7xl mx-auto px-6 lg:px-10 py-20">
        <div className="grid md:grid-cols-2 gap-6">
          {posts.map((post) => {
            const kicker = postKicker(post)
            return (
            <Link
              key={post.slug}
              href={post.permalink}
              className="group bg-cream dark:bg-white/[0.03] border hairline rounded-md shadow-sm hover:border-gold transition-colors flex flex-col overflow-hidden"
            >
              {post.image ? (
                <img
                  src={post.image.src}
                  alt=""
                  width={post.image.width}
                  height={post.image.height}
                  className="aspect-[16/9] w-full object-cover"
                />
              ) : null}
              <div className="p-8 flex flex-col flex-1">
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-golddark dark:text-goldlight">
                {kicker ? (
                  <>
                    {kicker}
                    <span className="text-stone/70 dark:text-stone/60"> · {formatPostDate(post.date)}</span>
                  </>
                ) : (
                  formatPostDate(post.date)
                )}
              </p>
              <h2 className="mt-4 font-serif text-2xl font-semibold tracking-tight text-ink dark:text-paper group-hover:text-golddark dark:group-hover:text-goldlight">
                {post.title}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-stone dark:text-stone/90 flex-1">
                {post.description}
              </p>
              <span className="mt-6 inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-golddark dark:text-goldlight">
                Read the note
                <ArrowRight className="w-3.5 h-3.5" />
              </span>
              </div>
            </Link>
            )
          })}
        </div>
      </section>
    </div>
  );
}
