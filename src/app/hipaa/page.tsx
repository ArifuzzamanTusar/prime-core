import type { Metadata } from 'next';
import ScrollReveal from '@/components/ScrollReveal';
import { JsonLdScript } from '@/components/JsonLd';
import { siteConfig } from '@/config';
import { withPageOg } from '@/lib/og/metadata';
import { pageGraph } from '@/lib/schema';

export const metadata: Metadata = withPageOg('hipaa', {
  title: 'HIPAA Notice for Practices',
  description:
    'HIPAA notice for PrimeCore Medical Billing. A Business Associate Agreement is signed before any chart is opened. Files use TLS in transit and AES-256 at rest.',
  alternates: {
    canonical: `${siteConfig.url}/hipaa`,
  },
});

export default function HIPAACompliancePage() {
  return (
    <>
      <JsonLdScript
        data={pageGraph('/hipaa', {
          name: 'HIPAA Compliance Notice',
          description:
            'HIPAA notice for PrimeCore Medical Billing. A Business Associate Agreement is signed before any chart is opened. Files use TLS in transit and AES-256 at rest.',
        })}
      />
    <div className="bg-paper dark:bg-ink text-ink dark:text-paper min-h-screen py-16">
      <div className="max-w-4xl mx-auto px-6">
        <ScrollReveal blur={12}>
          <h1 className="font-serif text-4xl font-semibold mb-4">HIPAA Compliance Notice</h1>
          <p className="text-stone dark:text-stone/80 text-sm font-mono mb-8">Standards &amp; Security Safeguards</p>
          
          <div className="space-y-6 text-stone dark:text-stone/90 text-base leading-relaxed">
            <p>
              HIPAA sets how charts and claims are handled at {siteConfig.name}.
            </p>
            
            <h2 className="font-serif text-2xl font-semibold text-ink dark:text-paper pt-4">Business Associate Agreements (BAA)</h2>
            <p>
              Before any protected health information is received, {siteConfig.shortName} signs a Business Associate Agreement with the practice. The agreement sets the handling rules.
            </p>
            
            <h2 className="font-serif text-2xl font-semibold text-ink dark:text-paper pt-4">Technical Safeguards</h2>
            <ul className="list-disc list-inside space-y-2 font-mono text-sm bg-cream dark:bg-white/[0.04] p-6 rounded border hairline">
              <li>End-to-end TLS 1.3 encryption in transit and AES-256 encryption at rest</li>
              <li>Role-based access control (RBAC) with multi-factor authentication (MFA)</li>
              <li>Continuous real-time audit logging of all chart views and claim edits</li>
              <li>SOC 2 Type II certified secure cloud data centers</li>
            </ul>
            
            <h2 className="font-serif text-2xl font-semibold text-ink dark:text-paper pt-4">Administrative &amp; Physical Controls</h2>
            <p>
              All PrimeCore billing staff and AAPC-certified coders undergo annual HIPAA training, background checks, and operate under mandatory non-disclosure and privacy protocols.
            </p>
          </div>
        </ScrollReveal>
      </div>
    </div>
    </>
  );
}
