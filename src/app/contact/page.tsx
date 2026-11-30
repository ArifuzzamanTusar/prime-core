import type { Metadata } from 'next';
import ContactForm from '@/components/ContactForm';
import ScrollReveal from '@/components/ScrollReveal';
import TextAnimate from '@/components/TextAnimate';
import { MapPin, Mail, Phone, Clock, ShieldCheck } from 'lucide-react';
import { JsonLdScript } from '@/components/JsonLd';
import { siteConfig } from '@/config';
import { withPageOg } from '@/lib/og/metadata';
import { pageGraph } from '@/lib/schema';

export const metadata: Metadata = withPageOg('contact', {
  title: 'Free 90-Day Claims Review',
  description:
    'Request a free review of 90 days of claims. A senior analyst at PrimeCore Medical Billing sends a written report. There is no charge and no contract required.',
  alternates: {
    canonical: `${siteConfig.url}/contact`,
  },
});

export default function ContactPage() {
  return (
    <div className="bg-paper dark:bg-ink text-ink dark:text-paper min-h-screen">
      <JsonLdScript
        data={pageGraph('/contact', {
          name: 'Contact Us & Free Revenue Analysis',
          description:
            'Request a free review of 90 days of claims. A senior analyst at PrimeCore Medical Billing sends a written report. There is no charge and no contract required.',
          type: 'ContactPage',
        })}
      />
      <section className="hero py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <ScrollReveal blur={14}>
            <div className="flex items-center gap-3 mb-4">
              <span className="rule-gold"></span>
              <p className="font-mono text-xs uppercase tracking-[0.25em] hero-gold font-semibold">
                Contact &amp; Practice Analysis
              </p>
            </div>
            <TextAnimate
              text="Request the 90-day claims review"
              className="font-serif text-4xl sm:text-5xl font-semibold tracking-tight"
            />
            <p className="mt-4 hero-muted text-lg max-w-2xl leading-relaxed">
              Send the request. A senior analyst reads 90 days of claims and sends a written report. There is no charge for the review.
            </p>
          </ScrollReveal>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-6 lg:px-10 py-20 grid lg:grid-cols-2 gap-16 items-start">
        <ScrollReveal blur={12}>
          <div>
            <h2 className="font-serif text-3xl font-semibold text-ink dark:text-paper mb-4">
              What the review covers
            </h2>
            <p className="text-stone dark:text-stone/90 text-base leading-relaxed mb-8">
              Unpaid claims, appeals that were never filed, and procedures coded below the note. The report is about that practice. It is not a template.
            </p>

            <div className="space-y-6 font-mono text-sm text-stone dark:text-stone/90 border-t hairline pt-8">
              <div className="flex items-start gap-4">
                <MapPin className="w-5 h-5 text-golddark dark:text-goldlight shrink-0 mt-1" />
                <div>
                  <strong className="text-ink dark:text-paper block font-sans">{siteConfig.company.headquarters} Office</strong>
                  {siteConfig.contact.address.formatted}
                </div>
              </div>
              <div className="flex items-start gap-4">
                <Mail className="w-5 h-5 text-golddark dark:text-goldlight shrink-0 mt-1" />
                <div>
                  <strong className="text-ink dark:text-paper block font-sans">Email Inquiry</strong>
                  <a href={`mailto:${siteConfig.contact.email}`} className="hover:text-golddark dark:hover:text-goldlight underline">
                    {siteConfig.contact.email}
                  </a>
                </div>
              </div>
              {siteConfig.contact.phone.enabled && (
                <div className="flex items-start gap-4">
                  <Phone className="w-5 h-5 text-golddark dark:text-goldlight shrink-0 mt-1" />
                  <div>
                    <strong className="text-ink dark:text-paper block font-sans">Phone Support</strong>
                    <a href={`tel:${siteConfig.contact.phone.value}`} className="hover:text-golddark dark:hover:text-goldlight underline">
                      {siteConfig.contact.phone.display}
                    </a>
                  </div>
                </div>
              )}
              <div className="flex items-start gap-4">
                <Clock className="w-5 h-5 text-golddark dark:text-goldlight shrink-0 mt-1" />
                <div>
                  <strong className="text-ink dark:text-paper block font-sans">Business Hours</strong>
                  {siteConfig.contact.hours.display}
                </div>
              </div>
            </div>

            <div className="mt-10 p-6 bg-cream dark:bg-white/[0.04] border hairline rounded-md flex items-start gap-3">
              <ShieldCheck className="w-6 h-6 text-golddark dark:text-goldlight shrink-0 mt-0.5" />
              <div className="text-xs text-stone dark:text-stone/90 leading-relaxed">
                <strong className="text-ink dark:text-paper block font-sans text-sm mb-1">HIPAA Security Standard</strong>
                All practice inquiries and data transfers are protected under strict Business Associate Agreements and end-to-end SSL encryption.
              </div>
            </div>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={0.2} blur={12}>
          <ContactForm />
        </ScrollReveal>
      </section>
    </div>
  );
}
