import type { Metadata } from 'next';
import ScrollReveal from '@/components/ScrollReveal';
import { JsonLdScript } from '@/components/JsonLd';
import { siteConfig } from '@/config';
import { withPageOg } from '@/lib/og/metadata';
import { pageGraph } from '@/lib/schema';

export const metadata: Metadata = withPageOg('privacy', {
  title: 'Privacy Policy for Practices',
  description:
    'Privacy policy for PrimeCore Medical Billing LLC: how the firm handles practice and visitor information from the site and from a revenue analysis request.',
  alternates: {
    canonical: `${siteConfig.url}/privacy`,
  },
});

export default function PrivacyPage() {
  return (
    <div className="bg-paper dark:bg-ink text-ink dark:text-paper min-h-screen py-16">
      <JsonLdScript
        data={pageGraph('/privacy', {
          name: 'Privacy Policy',
          description:
            'Privacy policy for PrimeCore Medical Billing LLC: how the firm handles practice and visitor information from the site and from a revenue analysis request.',
        })}
      />
      <div className="max-w-4xl mx-auto px-6">
        <ScrollReveal blur={12}>
          <h1 className="font-serif text-4xl font-semibold mb-4">Privacy Policy</h1>
          <p className="text-stone dark:text-stone/80 text-sm font-mono mb-8">Last updated: August 2026</p>
          
          <div className="space-y-6 text-stone dark:text-stone/90 text-base leading-relaxed">
            <p>
              {siteConfig.legalName} (&ldquo;{siteConfig.shortName}&rdquo;, &ldquo;we&rdquo;, &ldquo;us&rdquo;) respects your privacy and is committed to protecting the personal and medical practice information you share with us.
            </p>
            
            <h2 className="font-serif text-2xl font-semibold text-ink dark:text-paper pt-4">1. Information We Collect</h2>
            <p>
              We collect information provided directly by medical practices and website visitors, including contact details, practice names, medical specialties, estimated billing volume, and audit sample requests.
            </p>
            
            <h2 className="font-serif text-2xl font-semibold text-ink dark:text-paper pt-4">2. Protected Health Information (PHI)</h2>
            <p>
              Any Protected Health Information (PHI) provided during the onboarding or billing cycle process is processed strictly in compliance with the Health Insurance Portability and Accountability Act of 1996 (HIPAA) and executed Business Associate Agreements (BAA).
            </p>
            
            <h2 className="font-serif text-2xl font-semibold text-ink dark:text-paper pt-4">3. Data Security &amp; Encryption</h2>
            <p>
              We enforce 256-bit SSL encryption across all web traffic, secure cloud storage with strict access controls, and regular vulnerability scanning to safeguard practice financial records.
            </p>
            
            <h2 className="font-serif text-2xl font-semibold text-ink dark:text-paper pt-4">4. Contact Information</h2>
            <p>
              If you have questions regarding this Privacy Policy, please contact us at {siteConfig.contact.privacyEmail} or at {siteConfig.contact.address.formatted}.
            </p>
          </div>
        </ScrollReveal>
      </div>
    </div>
  );
}
