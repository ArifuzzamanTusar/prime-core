import type { MetadataRoute } from 'next';
import { absolutePostImage, getPosts } from '@/lib/posts';
import { locations } from '@/content/locations';
import { servicePages } from '@/content/services';
import { specialties } from '@/content/specialties';
import { siteConfig } from '@/config';
import { pageImageUrl } from '@/lib/schema';

const contentUpdated = new Date('2026-11-30');
const legalUpdated = new Date('2026-08-01');

type ChangeFrequency = NonNullable<MetadataRoute.Sitemap[number]['changeFrequency']>;

type PageEntry = {
  path: string;
  lastModified: Date;
  changeFrequency: ChangeFrequency;
  priority: number;
  images?: string[];
};

function entry(page: PageEntry): MetadataRoute.Sitemap[number] {
  return {
    url: page.path === '/' ? siteConfig.url : `${siteConfig.url}${page.path}`,
    lastModified: page.lastModified,
    changeFrequency: page.changeFrequency,
    priority: page.priority,
    images: page.images ?? [pageImageUrl(page.path)],
  };
}

export default function sitemap(): MetadataRoute.Sitemap {
  const pages: PageEntry[] = [
    { path: '/', lastModified: contentUpdated, changeFrequency: 'weekly', priority: 1 },
    { path: '/services', lastModified: contentUpdated, changeFrequency: 'monthly', priority: 0.9 },
    ...servicePages.map((service) => ({
      path: service.path,
      lastModified: contentUpdated,
      changeFrequency: 'monthly' as const,
      priority: 0.8,
    })),
    { path: '/specialties', lastModified: contentUpdated, changeFrequency: 'monthly', priority: 0.8 },
    ...specialties.map((specialty) => ({
      path: specialty.path,
      lastModified: contentUpdated,
      changeFrequency: 'monthly' as const,
      priority: 0.8,
    })),
    { path: '/locations', lastModified: contentUpdated, changeFrequency: 'monthly', priority: 0.8 },
    ...locations.map((location) => ({
      path: location.path,
      lastModified: contentUpdated,
      changeFrequency: 'monthly' as const,
      priority: 0.8,
    })),
    { path: '/results', lastModified: contentUpdated, changeFrequency: 'weekly', priority: 0.9 },
    { path: '/why-primecore', lastModified: contentUpdated, changeFrequency: 'monthly', priority: 0.7 },
    { path: '/contact', lastModified: contentUpdated, changeFrequency: 'monthly', priority: 0.8 },
    { path: '/about', lastModified: contentUpdated, changeFrequency: 'monthly', priority: 0.6 },
    { path: '/faq', lastModified: contentUpdated, changeFrequency: 'monthly', priority: 0.6 },
    { path: '/resources', lastModified: contentUpdated, changeFrequency: 'monthly', priority: 0.6 },
    ...getPosts()
      .filter((post) => !post.draft)
      .map((post) => ({
        path: `/resources/${post.slug}`,
        lastModified: new Date(post.date.slice(0, 10)),
        changeFrequency: 'monthly' as const,
        priority: 0.5,
        images: post.image ? [absolutePostImage(post.image.src)] : undefined,
      })),
    { path: '/privacy', lastModified: legalUpdated, changeFrequency: 'yearly', priority: 0.2 },
    { path: '/terms', lastModified: legalUpdated, changeFrequency: 'yearly', priority: 0.2 },
    { path: '/hipaa', lastModified: contentUpdated, changeFrequency: 'yearly', priority: 0.2 },
  ];

  return pages.map(entry);
}
