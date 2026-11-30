import type { Metadata } from 'next';
import { absolutePostImage, type Post } from '@/lib/posts';
import { siteConfig } from '@/config';
import { getPageOg, type PageOgSlug } from '@/lib/og/content';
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

export function postMetadata(post: Post): Metadata {
  const title = post.metaTitle ?? post.title;
  const documentTitle = `${title} | ${siteConfig.name}`;
  const image = post.image
    ? {
        url: absolutePostImage(post.image.src),
        alt: post.title,
        ...(post.image.width && post.image.height
          ? { width: post.image.width, height: post.image.height }
          : {}),
      }
    : absoluteOgImage(`/og/article/${post.slug}`, `${siteConfig.shortName}: ${post.title}`);

  return {
    title,
    description: post.description,
    alternates: {
      canonical: `${siteConfig.url}/resources/${post.slug}`,
    },
    openGraph: {
      type: 'article',
      locale: siteConfig.locale,
      url: `${siteConfig.url}/resources/${post.slug}`,
      siteName: siteConfig.name,
      title: documentTitle,
      description: post.description,
      publishedTime: post.date,
      images: [image],
    },
    twitter: {
      card: 'summary_large_image',
      title: documentTitle,
      description: post.description,
      images: [image.url],
    },
  };
}
