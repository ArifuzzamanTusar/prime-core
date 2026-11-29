import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getArticle, getArticles } from '@/content/articles';
import { articleMetadata } from '@/lib/og/metadata';

type PageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return getArticles().map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) return {};
  return articleMetadata(article);
}

export default async function ArticlePage({ params }: PageProps) {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) notFound();

  return (
    <div className="bg-paper dark:bg-ink text-ink dark:text-paper min-h-screen py-16">
      <article className="max-w-3xl mx-auto px-6">
        <Link
          href="/blog"
          className="font-mono text-xs uppercase tracking-[0.18em] text-golddark dark:text-goldlight hover:underline"
        >
          Resources
        </Link>
        <p className="mt-6 font-mono text-xs uppercase tracking-[0.18em] text-stone dark:text-stone/80">
          {article.category}
          <span> · {article.publishedLabel}</span>
        </p>
        <h1 className="mt-3 font-serif text-4xl sm:text-5xl font-semibold tracking-tight leading-[1.08]">
          {article.title}
        </h1>
        <p className="mt-6 text-lg text-stone dark:text-stone/90 leading-relaxed">{article.description}</p>
        <div className="mt-10 space-y-6 text-base leading-relaxed text-ink/90 dark:text-paper/90 border-t hairline pt-8">
          {article.paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </article>
    </div>
  );
}
