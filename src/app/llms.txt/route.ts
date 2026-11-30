import { formatPostDate, getPosts } from '@/lib/posts';
import { resultsComparison } from '@/content/results';
import { locations } from '@/content/locations';
import { servicePages } from '@/content/services';
import { specialties } from '@/content/specialties';
import { siteConfig } from '@/config';

export const runtime = 'nodejs';

export function GET() {
  const lines = [
    `# ${siteConfig.name}`,
    '',
    siteConfig.description,
    '',
    '## Direct answers',
    '',
    'What is PrimeCore Medical Billing? PrimeCore Medical Billing codes, submits, and collects for New York physician practices from one office at 100 Park Avenue, 16th Floor, New York, NY 10017.',
    '',
    'What is the PrimeCore clean claim rate? The trailing 90-day book is 96.8% clean claims, 28 days in A/R, 98.2% net collection, and 89.4% appeal resolution. Those figures are the whole book, not one practice, specialty, or county.',
    '',
    'How long does PrimeCore take to submit the first claim? Most practices are submitting within 10 to 14 business days. The agreement is month to month.',
    '',
    'Does PrimeCore require a long contract? No. The agreement is month to month. The free review covers 90 days of claims, is written, and does not require a contract.',
    '',
    'Where does PrimeCore submit claims? Claims are scrubbed and submitted daily. That step is described on the homepage and the services page. It does not have its own URL.',
    '',
    `Website: ${siteConfig.url}`,
    `Legal name: ${siteConfig.legalName}`,
    `Headquarters: ${siteConfig.contact.address.formatted}`,
    `Email: ${siteConfig.contact.email}`,
    `Hours: ${siteConfig.contact.hours.display}`,
    `Founded: ${siteConfig.company.foundedYear}`,
    '',
    '## What PrimeCore does',
    '',
    'PrimeCore is a New York revenue cycle management partner for physician practices. Work is measured by net collections, not by claims merely submitted. Engagements are month to month. A free review covers the trailing 90 days of claims.',
    '',
    '## Trailing 90-day book composite',
    '',
    'These figures are the published book composite across active practices. They are not individual practice examples.',
    '',
    ...resultsComparison.flatMap((row) => [
      `- ${row.metric}: PrimeCore ${row.primecore}. Industry range ${row.industry}. ${row.benefit}.`,
    ]),
    '',
    '## Services',
    '',
    ...siteConfig.seo.serviceCatalog.map((service) => `- ${service.name}: ${service.description}`),
    '',
    '## Specialty billing in New York',
    '',
    `Index: ${siteConfig.url}/specialties`,
    '',
    'Pages: orthopedics, cardiology, neurology, pain management, and surgery. Internal Medicine and Dermatology are served and do not have a separate URL. The book composite is not a specialty rate.',
    '',
    ...specialties.map(
      (specialty) => `- ${specialty.title}: ${siteConfig.url}${specialty.path}`,
    ),
    '',
    '## Locations',
    '',
    `Index: ${siteConfig.url}/locations`,
    '',
    'One office: 100 Park Avenue, 16th Floor, New York, NY 10017. Long Island and Westchester practices are served from that office. There is no second office.',
    '',
    ...locations.map((location) => `- ${location.title}: ${siteConfig.url}${location.path}`),
    '',
    '## Resources',
    '',
    ...getPosts()
      .filter((post) => !post.draft)
      .map((post) => `- ${post.title} (${formatPostDate(post.date)}): ${siteConfig.url}${post.permalink}`),
    '',
    '## Pages',
    '',
    `- Home: ${siteConfig.url}`,
    `- Services: ${siteConfig.url}/services`,
    ...servicePages.map((service) => `- ${service.title}: ${siteConfig.url}${service.path}`),
    `- Why PrimeCore: ${siteConfig.url}/why-primecore`,
    `- Results: ${siteConfig.url}/results`,
    `- About: ${siteConfig.url}/about`,
    `- Questions: ${siteConfig.url}/faq`,
    `- Contact: ${siteConfig.url}/contact`,
  ];

  return new Response(lines.join('\n'), {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, max-age=86400',
    },
  });
}
