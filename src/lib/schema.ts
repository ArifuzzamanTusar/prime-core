import { servicePages } from '@/content/services';
import { siteConfig } from '@/config';

export type JsonLdNode = Record<string, unknown>;

export type Crumb = {
  name: string;
  path: string;
};

type PageType = 'WebPage' | 'AboutPage' | 'ContactPage' | 'CollectionPage' | 'Blog';

const organizationId = `${siteConfig.url}/#organization`;
const websiteId = `${siteConfig.url}/#website`;

export function absoluteUrl(path = '/') {
  if (path === '/') return siteConfig.url;
  return `${siteConfig.url}${path}`;
}

export function pageImageUrl(path: string) {
  if (path === '/') return `${siteConfig.url}${siteConfig.ogImage}`;
  const slug = path.split('/').filter(Boolean).pop() ?? '';
  if (path.startsWith('/resources/')) {
    return `${siteConfig.url}/og/article/${slug}`;
  }
  return `${siteConfig.url}/og/${slug}`;
}

function nodeId(path: string, fragment: string) {
  return `${absoluteUrl(path)}#${fragment}`;
}

export function graph(...nodes: JsonLdNode[]) {
  return {
    '@context': 'https://schema.org',
    '@graph': nodes,
  };
}

const newYorkState = { '@type': 'State', name: 'New York' };

const openingHours = {
  '@type': 'OpeningHoursSpecification',
  dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
  opens: '08:00',
  closes: '18:00',
};

const address = {
  '@type': 'PostalAddress',
  streetAddress: siteConfig.contact.address.street,
  addressLocality: siteConfig.contact.address.city,
  addressRegion: siteConfig.contact.address.state,
  postalCode: siteConfig.contact.address.postalCode,
  addressCountry: siteConfig.contact.address.country,
};

export function locationArea(slug: string) {
  if (slug === 'new-york-city') return { '@type': 'City', name: 'New York' };
  if (slug === 'long-island') return { '@type': 'AdministrativeArea', name: 'Long Island' };
  if (slug === 'westchester') return { '@type': 'AdministrativeArea', name: 'Westchester County' };
  return newYorkState;
}

function offerCatalog() {
  return {
    '@type': 'OfferCatalog',
    name: 'Revenue Cycle Management Services',
    itemListElement: siteConfig.seo.serviceCatalog.map((service) => {
      const page = servicePages.find((item) => item.title === service.name);
      return {
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: service.name,
          description: service.description,
          ...(page
            ? {
                '@id': nodeId(page.path, 'service'),
                url: absoluteUrl(page.path),
              }
            : {}),
          provider: { '@id': organizationId },
          areaServed: newYorkState,
        },
      };
    }),
  };
}

export function siteGraph() {
  return graph(
    {
      '@type': 'WebSite',
      '@id': websiteId,
      url: siteConfig.url,
      name: siteConfig.name,
      description: siteConfig.description,
      inLanguage: 'en-US',
      publisher: { '@id': organizationId },
    },
    {
      '@type': ['LocalBusiness', 'ProfessionalService', 'Organization'],
      '@id': organizationId,
      name: siteConfig.name,
      legalName: siteConfig.legalName,
      alternateName: siteConfig.shortName,
      url: siteConfig.url,
      description: siteConfig.description,
      logo: {
        '@type': 'ImageObject',
        url: `${siteConfig.url}/favicon/android-chrome-512x512.png`,
        width: 512,
        height: 512,
      },
      image: {
        '@type': 'ImageObject',
        url: `${siteConfig.url}${siteConfig.ogImage}`,
        width: 1734,
        height: 907,
      },
      email: siteConfig.contact.email,
      foundingDate: String(siteConfig.company.foundedYear),
      address,
      geo: {
        '@type': 'GeoCoordinates',
        latitude: Number(siteConfig.contact.geo.latitude),
        longitude: Number(siteConfig.contact.geo.longitude),
      },
      openingHoursSpecification: openingHours,
      contactPoint: {
        '@type': 'ContactPoint',
        contactType: 'customer support',
        email: siteConfig.contact.email,
        areaServed: 'US',
        availableLanguage: 'English',
        hoursAvailable: openingHours,
      },
      areaServed: [
        newYorkState,
        { '@type': 'City', name: 'New York' },
        { '@type': 'AdministrativeArea', name: 'Long Island' },
        { '@type': 'AdministrativeArea', name: 'Westchester County' },
      ],
      ethicsPolicy: `${siteConfig.url}/hipaa`,
      publishingPrinciples: `${siteConfig.url}/results`,
      knowsAbout: [
        'Medical Billing',
        'Revenue Cycle Management',
        'AAPC Certified Coding',
        'Denial Management & Appeals',
        'Claims Scrubbing',
        'EHR & PM Integration',
        'Patient Billing and A/R Recovery',
        'Orthopedic Billing',
        'Cardiology Billing',
        'Neurology Billing',
        'Pain Management Billing',
        'Surgical Billing',
      ],
      hasOfferCatalog: offerCatalog(),
    },
  );
}

export function breadcrumbList(path: string, items: Crumb[]) {
  return {
    '@type': 'BreadcrumbList',
    '@id': nodeId(path, 'breadcrumb'),
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export function webPage(input: {
  path: string;
  name: string;
  description: string;
  type?: PageType;
}) {
  return {
    '@type': input.type ?? 'WebPage',
    '@id': nodeId(input.path, 'webpage'),
    url: absoluteUrl(input.path),
    name: input.name,
    description: input.description,
    inLanguage: 'en-US',
    isPartOf: { '@id': websiteId },
    about: { '@id': organizationId },
    publisher: { '@id': organizationId },
    primaryImageOfPage: {
      '@type': 'ImageObject',
      url: pageImageUrl(input.path),
    },
  };
}

export function pageGraph(
  path: string,
  page: { name: string; description: string; type?: PageType },
  extras: JsonLdNode[] = [],
  crumbs?: Crumb[],
) {
  const nodes: JsonLdNode[] = [webPage({ path, ...page })];
  if (crumbs && crumbs.length > 1) nodes.unshift(breadcrumbList(path, crumbs));
  return graph(...nodes, ...extras);
}

export function serviceNode(input: {
  path: string;
  name: string;
  description: string;
  serviceType?: string;
  areaServed?: JsonLdNode;
}) {
  return {
    '@type': 'Service',
    '@id': nodeId(input.path, 'service'),
    name: input.name,
    ...(input.serviceType ? { serviceType: input.serviceType } : {}),
    description: input.description,
    url: absoluteUrl(input.path),
    provider: { '@id': organizationId },
    areaServed: input.areaServed ?? newYorkState,
    mainEntityOfPage: { '@id': nodeId(input.path, 'webpage') },
  };
}

export function itemList(path: string, name: string, items: { name: string; path: string }[]) {
  return {
    '@type': 'ItemList',
    '@id': nodeId(path, 'list'),
    name,
    itemListOrder: 'https://schema.org/ItemListOrderAscending',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      url: absoluteUrl(item.path),
    })),
  };
}

export function faqPage(
  path: string,
  items: readonly { question: string; answer: string }[],
) {
  return {
    '@type': 'FAQPage',
    '@id': nodeId(path, 'faq'),
    url: absoluteUrl(path),
    isPartOf: { '@id': nodeId(path, 'webpage') },
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  };
}

export function blogPosting(article: {
  slug: string;
  title: string;
  description: string;
  publishedAt: string;
  category?: string;
  image?: string;
}) {
  const path = `/resources/${article.slug}`;
  return {
    '@type': 'BlogPosting',
    '@id': nodeId(path, 'article'),
    headline: article.title,
    description: article.description,
    datePublished: article.publishedAt,
    dateModified: article.publishedAt,
    inLanguage: 'en-US',
    ...(article.category ? { articleSection: article.category } : {}),
    url: absoluteUrl(path),
    mainEntityOfPage: { '@id': nodeId(path, 'webpage') },
    image: article.image ?? pageImageUrl(path),
    author: { '@id': organizationId },
    publisher: { '@id': organizationId },
    isPartOf: { '@id': nodeId('/resources', 'webpage') },
  };
}
