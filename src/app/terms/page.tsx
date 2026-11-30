import type { Metadata } from 'next';
import ScrollReveal from '@/components/ScrollReveal';
import { JsonLdScript } from '@/components/JsonLd';
import { siteConfig } from '@/config';
import { withPageOg } from '@/lib/og/metadata';
import { pageGraph } from '@/lib/schema';

export const metadata: Metadata = withPageOg('terms', {
  title: 'Terms of Service for Clients',
  description:
    'Terms of service for PrimeCore Medical Billing LLC. The agreement covers the revenue cycle work, month-to-month terms, and how a practice starts or leaves.',
  alternates: {
    canonical: `${siteConfig.url}/terms`,
  },
});

export default function TermsPage() {
  return (
    <div className="bg-paper dark:bg-ink text-ink dark:text-paper min-h-screen py-16">
      <JsonLdScript
        data={pageGraph('/terms', {
          name: 'Terms of Service',
          description:
            'Terms of service for PrimeCore Medical Billing LLC. The agreement covers the revenue cycle work, month-to-month terms, and how a practice starts or leaves.',
        })}
      />
      <div className="max-w-4xl mx-auto px-6">
        <ScrollReveal blur={12}>
          <h1 className="font-serif text-4xl font-semibold mb-4">Terms of Service</h1>
          <p className="text-stone dark:text-stone/80 text-sm font-mono mb-8">Effective Date: August 2026</p>
          
          <div className="space-y-6 text-stone dark:text-stone/90 text-base leading-relaxed">
            <p>
              These Terms of Service govern your use of the {siteConfig.legalName} (&ldquo;{siteConfig.shortName}&rdquo;) website and services.
            </p>
            
            <h2 className="font-serif text-2xl font-semibold text-ink dark:text-paper pt-4">1. Revenue Cycle Management Services</h2>
            <p>
              Services provided by {siteConfig.shortName} are governed by individual Master Service Agreements (MSA) and Business Associate Agreements (BAA) executed between {siteConfig.shortName} and the participating medical practice or group.
            </p>
            
            <h2 className="font-serif text-2xl font-semibold text-ink dark:text-paper pt-4">2. Intellectual Property</h2>
            <p>
              All content, logos, proprietary performance ledgers, and calculators on this site are the intellectual property of {siteConfig.legalName}.
            </p>
            
            <h2 className="font-serif text-2xl font-semibold text-ink dark:text-paper pt-4">3. Disclaimer</h2>
            <p>
              Performance metrics and estimated revenue recovery calculations displayed on this website represent historical client benchmarks and interactive estimates. Individual practice recovery results depend on specialty documentation, payer mix, and historical claim quality.
            </p>
          </div>
        </ScrollReveal>
      </div>
    </div>
  );
}
