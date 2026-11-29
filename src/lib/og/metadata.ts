import type { Metadata } from 'next';
import type { Article } from '@/content/articles';
import { siteConfig } from '@/config';
import { articleToOg, getPageOg, type PageOgSlug } from '@/lib/og/content';
import { OG_SIZE } from '@/lib/og/types';

function absoluteOgImage(pathname: string, alt: string) {
  return {
    url: `${siteConfig.url}${pathname}`,
    width: OG_SIZE.width,
    height: OG_SIZE.height,
    alt,
  };
}

function asDescription(description: Metadata['description'], fallback?: string) {
  if (typeof description === 'string' && description.trim()) return description;
  return fallback ?? siteConfig.shortDescription;
}

export function withPageOg(slug: PageOgSlug, metadata: Metadata): Metadata {
  const page = getPageOg(slug);
  if (!page) return metadata;

  const title = typeof metadata.title === 'string' ? metadata.title : page.headline;
  const documentTitle = `${title} | ${siteConfig.name}`;
  const description = asDescription(metadata.description, page.description);
  const image = absoluteOgImage(`/og/${page.slug}`, page.alt);

  return {
    ...metadata,
    openGraph: {
      type: 'website',
      locale: siteConfig.locale,
      url: `${siteConfig.url}${page.path}`,
      siteName: siteConfig.name,
      title: documentTitle,
      description,
      images: [image],
    },
    twitter: {
      card: 'summary_large_image',
      title: documentTitle,
      description,
      images: [image.url],
    },
  };
}

export function articleMetadata(article: Article): Metadata {
  const card = articleToOg(article);
  const image = absoluteOgImage(`/og/article/${article.slug}`, card.alt);
  const documentTitle = `${article.title} | ${siteConfig.name}`;

  return {
    title: article.title,
    description: article.description,
    alternates: {
      canonical: `${siteConfig.url}/blog/${article.slug}`,
    },
    openGraph: {
      type: 'article',
      locale: siteConfig.locale,
      url: `${siteConfig.url}/blog/${article.slug}`,
      siteName: siteConfig.name,
      title: documentTitle,
      description: article.description,
      publishedTime: article.publishedAt,
      images: [image],
    },
    twitter: {
      card: 'summary_large_image',
      title: documentTitle,
      description: article.description,
      images: [image.url],
    },
  };
}
