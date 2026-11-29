import type { Metadata } from 'next';
import Link from 'next/link';
import { getArticles } from '@/content/articles';
import { siteConfig } from '@/config';
import { withPageOg } from '@/lib/og/metadata';

export const metadata: Metadata = withPageOg('blog', {
  title: 'Revenue Cycle Notes',
  description: `Short briefings from ${siteConfig.name} on coding, denials, and the figures published on the results ledger.`,
  alternates: {
    canonical: `${siteConfig.url}/blog`,
  },
});

export default function BlogIndexPage() {
  const posts = getArticles();

  return (
    <div className="bg-paper dark:bg-ink text-ink dark:text-paper min-h-screen py-16">
      <div className="max-w-3xl mx-auto px-6">
        <div className="flex items-center gap-3 mb-4">
          <span className="rule-gold"></span>
          <p className="font-mono text-xs uppercase tracking-[0.25em] text-golddark dark:text-goldlight font-semibold">
            Resources
          </p>
        </div>
        <h1 className="font-serif text-4xl sm:text-5xl font-semibold tracking-tight">
          Notes on the revenue cycle.
        </h1>
        <p className="mt-4 text-stone dark:text-stone/90 text-lg leading-relaxed max-w-2xl">
          Short briefings drawn from PrimeCore&apos;s services and the figures already published on the results ledger.
        </p>

        <div className="mt-12 border-t hairline">
          {posts.map((article) => (
            <Link
              key={article.slug}
              href={`/blog/${article.slug}`}
              className="group block border-b hairline py-8"
            >
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-golddark dark:text-goldlight">
                {article.category}
                <span className="text-stone/70 dark:text-stone/60"> · {article.publishedLabel}</span>
              </p>
              <h2 className="mt-3 font-serif text-2xl sm:text-3xl font-semibold tracking-tight group-hover:text-golddark dark:group-hover:text-goldlight transition-colors">
                {article.title}
              </h2>
              <p className="mt-3 text-stone dark:text-stone/90 leading-relaxed">{article.description}</p>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
