import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import FaqCards from '@/components/editorial/FaqCards';
import LinkCards from '@/components/editorial/LinkCards';
import PageCta from '@/components/editorial/PageCta';
import PageHero from '@/components/editorial/PageHero';
import { MDXContent } from '@/components/content/mdx-content';
import { JsonLdScript } from '@/components/JsonLd';
import { postMetadata } from '@/lib/og/metadata';
import { absolutePostImage, formatPostDate, getPost, getPosts, postKicker, type Post } from '@/lib/posts';
import { blogPosting, faqPage, pageGraph } from '@/lib/schema';

type PageProps = {
  params: Promise<{ slug: string }>;
};

export const dynamicParams = false;

export function generateStaticParams() {
  return getPosts().map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return {};
  return postMetadata(post);
}

function VeliteNote({ post }: { post: Post }) {
  const path = post.permalink;
  const others = getPosts()
    .filter((item) => item.slug !== post.slug && !item.draft)
    .map((item) => ({ href: item.permalink, label: item.title }));
  const jsonLd = pageGraph(
    path,
    { name: post.title, description: post.description },
    [
      blogPosting({
        slug: post.slug,
        title: post.title,
        description: post.description,
        publishedAt: post.date.slice(0, 10),
        category: post.category,
        image: post.image ? absolutePostImage(post.image.src) : undefined,
      }),
      ...(post.faqs && post.faqs.length > 0 ? [faqPage(path, post.faqs)] : []),
    ],
    [
      { name: 'Home', path: '/' },
      { name: 'Resources', path: '/resources' },
      { name: post.category, path },
    ],
  );

  return (
    <div className="bg-paper dark:bg-ink text-ink dark:text-paper min-h-screen">
      <JsonLdScript data={jsonLd} />
      <PageHero
        eyebrow={postKicker(post) || undefined}
        title={post.title}
        summary={post.description}
        crumbs={[
          { label: 'Home', href: '/' },
          { label: 'Resources', href: '/resources' },
          { label: post.category },
        ]}
        secondaryHref="/results"
        secondaryLabel="Performance ledger"
      />

      <section className="max-w-3xl mx-auto px-6 lg:px-10 py-16 sm:py-20">
        <p className="font-mono text-xs uppercase tracking-[0.18em] text-golddark dark:text-goldlight">
          {formatPostDate(post.date)}
        </p>
        {post.image ? (
          <img
            src={post.image.src}
            alt={post.title}
            width={post.image.width}
            height={post.image.height}
            className="mt-8 w-full rounded-md border hairline"
          />
        ) : null}
        <MDXContent code={post.code} />
        {post.faqs && post.faqs.length > 0 ? (
          <div className="mt-20">
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-golddark dark:text-goldlight">
              Questions
            </p>
            <div className="mt-6">
              <FaqCards items={post.faqs} />
            </div>
          </div>
        ) : null}
        {others.length > 0 ? (
          <div className="mt-20">
            <h2 className="font-serif text-3xl font-semibold text-ink dark:text-paper mb-6">Related pages</h2>
            <LinkCards links={others} />
          </div>
        ) : null}
      </section>

      <PageCta
        title="Want the last 90 days reviewed?"
        body="The free revenue analysis covers the trailing 90 days of claims and comes back as a written report. There is no charge and no contract required to receive it."
      />
    </div>
  );
}

export default async function ResourceNotePage({ params }: PageProps) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();
  return <VeliteNote post={post} />;
}
