import type { Metadata } from 'next';
import ContactForm from '@/components/ContactForm';
import ScrollReveal from '@/components/ScrollReveal';
import TextAnimate from '@/components/TextAnimate';
import { MapPin, Mail, Phone, Clock, ShieldCheck } from 'lucide-react';
import { siteConfig } from '@/config';
import { withPageOg } from '@/lib/og/metadata';

export const metadata: Metadata = withPageOg('contact', {
  title: 'Contact Us & Free Revenue Analysis',
  description:
    `Request a free 90-day claims analysis from senior ${siteConfig.name} auditors. Discover uncollected practice revenue with zero obligation.`,
  alternates: {
    canonical: `${siteConfig.url}/contact`,
  },
});

export default function ContactPage() {
  return (
    <div className="bg-paper dark:bg-ink text-ink dark:text-paper min-h-screen">
      <section className="bg-ink text-white py-16 lg:py-24 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <ScrollReveal blur={14}>
            <div className="flex items-center gap-3 mb-4">
              <span className="rule-gold"></span>
              <p className="font-mono text-xs uppercase tracking-[0.25em] text-goldlight font-semibold">
                Contact &amp; Practice Analysis
              </p>
            </div>
            <TextAnimate
              text="Get Your Free Revenue Analysis"
              className="font-serif text-4xl sm:text-5xl font-semibold tracking-tight text-white"
            />
            <p className="mt-4 text-white/70 text-lg max-w-2xl leading-relaxed">
              Send us a request to review 90 days of your claims. A senior analyst will audit your billing and present a written recovery report.
            </p>
          </ScrollReveal>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-6 lg:px-10 py-20 grid lg:grid-cols-2 gap-16 items-start">
        <ScrollReveal blur={12}>
          <div>
            <h2 className="font-serif text-3xl font-semibold text-ink dark:text-paper mb-4">
              Let&apos;s talk about your practice&apos;s collections
            </h2>
            <p className="text-stone dark:text-stone/90 text-base leading-relaxed mb-8">
              Whether you are looking to replace an underperforming billing vendor or transition in-house billing to certified specialists, our team is ready to analyze your revenue cycle.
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
