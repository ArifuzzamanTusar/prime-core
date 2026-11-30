import type { MetadataRoute } from 'next';
import { siteConfig } from '@/config';

const privatePaths = ['/api/private/', '/admin/'];

const searchBots = [
  '*',
  'Googlebot',
  'Bingbot',
  'OAI-SearchBot',
  'ChatGPT-User',
  'PerplexityBot',
  'Google-Extended',
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: searchBots.map((userAgent) => ({
      userAgent,
      allow: '/',
      disallow: privatePaths,
    })),
    sitemap: `${siteConfig.url}/sitemap.xml`,
  };
}
