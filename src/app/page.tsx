import type { Metadata } from 'next';
import Link from 'next/link';
import LiveLedger from '@/components/LiveLedger';
import ContactForm from '@/components/ContactForm';
import Testimonials from '@/components/Testimonials';
import RevenueCalculator from '@/components/RevenueCalculator';
import HeroHeadline from '@/components/HeroHeadline';
import ScrollReveal from '@/components/ScrollReveal';
import TextAnimate from '@/components/TextAnimate';
import {
  Check,
  ArrowRight,
  ShieldCheck,
  FileCheck,
  RefreshCw,
  CreditCard,
  UserCheck,
  PieChart,
  MapPin,
  Mail,
  Phone,
  HelpCircle,
} from 'lucide-react';
import { siteConfig } from '@/config';

const homepageOgImage = {
  url: siteConfig.ogImage,
  width: 1734,
  height: 907,
  alt: "PrimeCore. Every dollar you've earned, collected.",
};

export const metadata: Metadata = {
  openGraph: {
    type: 'website',
    locale: siteConfig.locale,
    url: siteConfig.url,
    siteName: siteConfig.name,
    title: `${siteConfig.name} — ${siteConfig.tagline}`,
    description: siteConfig.shortDescription,
    images: [homepageOgImage],
  },
  twitter: {
    card: 'summary_large_image',
    title: `${siteConfig.name} — ${siteConfig.tagline}`,
    description: `Certified coders, transparent reporting, and a ${siteConfig.metrics.cleanClaimRate} clean claim rate for medical practices.`,
    images: [homepageOgImage.url],
  },
};

export default function HomePage() {
  const trustHighlights = [
    'HIPAA Compliant',
    'AAPC-Certified Coders',
    '95%+ Clean Claim Rate',
    'New York-Based Team',
    'No Long-Term Lock-In',
  ];

  const whyReasons = [
    {
      num: '01',
      title: 'Certified coders, not call-center staff',
      desc: 'Every claim is touched by an AAPC-certified coder who understands your specialty’s documentation and payer nuances.',
    },
    {
      num: '02',
      title: 'Full transparency, no black box',
      desc: 'You get a real-time dashboard and a weekly ledger — the same numbers we look at internally, not a curated summary.',
    },
    {
      num: '03',
      title: 'Denials worked, not written off',
      desc: 'Every denial is triaged, appealed, and tracked to resolution. We treat a denial as unfinished revenue, not a loss.',
    },
    {
      num: '04',
      title: 'A dedicated account lead',
      desc: 'One senior point of contact who knows your practice, not a rotating queue of anonymous support tickets.',
    },
    {
      num: '05',
      title: 'Month-to-month accountability',
      desc: 'We earn your business every month. No multi-year lock-in contracts designed to protect a vendor’s revenue over yours.',
    },
    {
      num: '06',
      title: 'Built for compliance from day one',
      desc: 'HIPAA-compliant infrastructure, documented audit trails, and coding practices built to withstand payer scrutiny.',
    },
  ];

  const servicesList = [
    {
      icon: FileCheck,
      title: 'Charge Entry & Coding',
      desc: 'Certified coders convert documentation into accurate, compliant claims — the first line of defense against denials.',
    },
    {
      icon: ArrowRight,
      title: 'Claims Submission',
      desc: 'Scrubbed, validated, and submitted daily. Errors are caught before they ever reach a payer clearinghouse.',
    },
    {
      icon: RefreshCw,
      title: 'Denial Management',
      desc: 'Root-cause analysis on every denial, with appeals filed and tracked until resolved — not written off.',
    },
    {
      icon: CreditCard,
      title: 'Payment Posting',
      desc: 'ERA/EOB payments posted and reconciled daily, so your financials reflect reality at all times.',
    },
    {
      icon: UserCheck,
      title: 'Patient Billing & A/R',
      desc: 'Clear statements and respectful follow-up that protects patient relationships while recovering balances.',
    },
    {
      icon: PieChart,
      title: 'Reporting & Analytics',
      desc: 'A live dashboard and weekly ledger covering every KPI that determines the financial health of your practice.',
    },
  ];

  const onboardingSteps = [
    {
      step: '1',
      title: 'Free Revenue Analysis',
      desc: 'We review your last 90 days of claims and identify exactly where revenue is being lost to denials and undercoding.',
    },
    {
      step: '2',
      title: 'Onboarding & Setup',
      desc: 'We integrate seamlessly with your EHR/PM system and assign your dedicated senior account lead and coding team.',
    },
    {
      step: '3',
      title: 'Active Billing Cycle',
      desc: 'Coding, submission, denial management, and posting run daily — while your staff stays focused on patient care.',
    },
    {
      step: '4',
      title: 'Weekly Ledger & Review',
      desc: 'You see every KPI weekly and meet with your account lead monthly to review performance and payer trends.',
    },
  ];

  const faqs = [
    {
      q: 'How fast can PrimeCore onboard our practice?',
      a: 'Most practices are fully onboarded and submitting claims through PrimeCore within 10 to 14 business days, with zero disruption to active cash flow.',
    },
    {
      q: 'Do you require a long-term contract lock-in?',
      a: 'No. We operate on month-to-month service agreements because we believe in earning your business every single month through measurable performance.',
    },
    {
      q: 'Which EHR and practice management systems do you support?',
      a: 'We integrate with all major systems including Epic, eClinicalWorks, Athenahealth, Kareo/Tebra, ModMed, AdvancedMD, NextGen, and Cerner.',
    },
    {
      q: 'What is included in the Free Revenue Analysis?',
      a: 'A senior certified auditor reviews a sample of your trailing 90-day claims, identifies unpaid claims, unfiled appeals, and undercoded procedures, and provides a line-item recovery report.',
    },
  ];

  return (
    <div className="bg-paper dark:bg-ink text-ink dark:text-paper min-h-screen">
      {/* ================= HERO SECTION ================= */}
      <section className="relative overflow-hidden border-b hairline">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 pt-12 pb-20 lg:pt-20 lg:pb-28 grid lg:grid-cols-2 gap-12 items-center">
          <ScrollReveal direction="up" blur={14} duration={0.7}>
            <div className="flex items-center gap-3 mb-6">
              <span className="rule-gold"></span>
              <p className="font-mono text-xs uppercase tracking-[0.25em] text-golddark dark:text-goldlight font-semibold">
                Revenue Cycle Management &mdash; New York
              </p>
            </div>

            <HeroHeadline />

            <p className="mt-6 text-lg text-stone dark:text-stone/90 max-w-lg leading-relaxed">
              PrimeCore is the revenue cycle partner for practices that refuse to leave money on the table. Certified coders, transparent reporting, and a 95%+ clean claim rate &mdash; not promises, a track record.
            </p>

            <div className="mt-8 flex flex-col sm:flex-row gap-4">
              <Link
                href="/contact"
                className="btn-gold btn-gold-lg inline-flex justify-center items-center gap-2 px-8 py-4.5 rounded-sm font-bold text-xs uppercase tracking-wider"
              >
                <span>Get a Free Revenue Analysis</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <a
                href="#how"
                className="btn-outline inline-flex justify-center items-center px-7 py-4.5 rounded-sm font-semibold text-xs tracking-wide uppercase"
              >
                See How It Works
              </a>
            </div>

            <p className="mt-5 text-xs text-stone dark:text-stone/80 font-mono tracking-wide flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-golddark dark:text-goldlight inline shrink-0" />
              <span>No commitment required. A senior analyst reviews your last 90 days of claims.</span>
            </p>

            <div className="mt-10 pt-8 border-t hairline flex flex-wrap gap-x-8 gap-y-3">
              <div className="flex items-center gap-2">
                <span className="w-5 h-5 rounded-full bg-ink dark:bg-paper flex items-center justify-center shrink-0">
                  <Check className="w-3 h-3 text-goldlight dark:text-ink" />
                </span>
                <span className="text-sm font-semibold text-ink dark:text-paper">95%+ Clean Claim Rate</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-5 h-5 rounded-full bg-ink dark:bg-paper flex items-center justify-center shrink-0">
                  <Check className="w-3 h-3 text-goldlight dark:text-ink" />
                </span>
                <span className="text-sm font-semibold text-ink dark:text-paper">HIPAA Compliant</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-5 h-5 rounded-full bg-ink dark:bg-paper flex items-center justify-center shrink-0">
                  <Check className="w-3 h-3 text-goldlight dark:text-ink" />
                </span>
                <span className="text-sm font-semibold text-ink dark:text-paper">NY&ndash;Focused Experts</span>
              </div>
            </div>
          </ScrollReveal>

          {/* Signature Live Performance Ledger */}
          <ScrollReveal direction="left" delay={0.2} blur={16} duration={0.8}>
            <LiveLedger />
          </ScrollReveal>
        </div>

        {/* TRUST BAR */}
        <div className="bg-ink dark:bg-white/[0.04]">
          <div className="max-w-7xl mx-auto px-6 lg:px-10 py-5 flex flex-wrap items-center justify-center lg:justify-between gap-x-8 gap-y-3">
            {trustHighlights.map((item, i) => (
              <div key={i} className="flex items-center gap-2 text-sm font-semibold text-white/90">
                <Check className="w-4 h-4 text-goldlight" />
                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= WHY PRIMECORE ================= */}
      <section id="why" className="max-w-7xl mx-auto px-6 lg:px-10 py-24 lg:py-32">
        <ScrollReveal blur={12}>
          <div className="max-w-2xl mb-16">
            <div className="flex items-center gap-3 mb-4">
              <span className="rule-gold"></span>
              <p className="font-mono text-xs uppercase tracking-[0.25em] text-golddark dark:text-goldlight font-semibold">
                Why PrimeCore
              </p>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold tracking-tight text-ink dark:text-paper">
              Billing companies are common. Accountable partners are not.
            </h2>
            <p className="mt-4 text-stone dark:text-stone/90 text-lg leading-relaxed">
              Most billing vendors optimize for volume. We optimize for your collections, and we show our work every step of the way.
            </p>
          </div>
        </ScrollReveal>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-14">
          {whyReasons.map((item, idx) => (
            <ScrollReveal key={item.num} delay={idx * 0.08} blur={10}>
              <div className="pt-5 border-t-2 border-gold/80 hover:border-golddark dark:hover:border-goldlight transition-colors">
                <p className="font-serif text-2xl text-golddark dark:text-goldlight font-semibold mb-3">{item.num}</p>
                <h3 className="font-serif text-xl font-semibold mb-2 text-ink dark:text-paper">{item.title}</h3>
                <p className="text-stone dark:text-stone/90 leading-relaxed text-[15px]">{item.desc}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>

        {/* Interactive Practice Revenue Recovery Calculator */}
        <ScrollReveal blur={16} delay={0.2}>
          <RevenueCalculator />
        </ScrollReveal>
      </section>

      {/* ================= SERVICES OVERVIEW ================= */}
      <section id="services" className="bg-cream dark:bg-white/[0.02] border-y hairline">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 py-24 lg:py-32">
          <ScrollReveal blur={12}>
            <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-16">
              <div className="max-w-xl">
                <div className="flex items-center gap-3 mb-4">
                  <span className="rule-gold"></span>
                  <p className="font-mono text-xs uppercase tracking-[0.25em] text-golddark dark:text-goldlight font-semibold">
                    Full-Service RCM
                  </p>
                </div>
                <h2 className="font-serif text-3xl sm:text-4xl font-semibold tracking-tight text-ink dark:text-paper">
                  One partner across the entire revenue cycle
                </h2>
              </div>
              <Link
                href="/services"
                className="text-sm font-semibold text-ink dark:text-paper border-b border-gold pb-0.5 hover:text-golddark dark:hover:text-goldlight transition-colors w-fit flex items-center gap-1"
              >
                <span>View full services breakdown</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </ScrollReveal>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {servicesList.map((service, index) => {
              const IconComp = service.icon;
              return (
                <ScrollReveal key={index} delay={index * 0.07} blur={10}>
                  <div className="card-lift bg-paper dark:bg-ink border hairline rounded-md p-8 flex flex-col justify-between h-full shadow-2xs">
                    <div>
                      <div className="w-11 h-11 rounded-sm bg-ink dark:bg-paper/10 flex items-center justify-center mb-6">
                        <IconComp className="w-5 h-5 text-goldlight" />
                      </div>
                      <h3 className="font-serif text-lg font-semibold mb-2 text-ink dark:text-paper">
                        {service.title}
                      </h3>
                      <p className="text-stone dark:text-stone/90 text-[15px] leading-relaxed mb-4">
                        {service.desc}
                      </p>
                    </div>
                    <Link
                      href="/services"
                      className="text-xs font-mono font-semibold text-golddark dark:text-goldlight uppercase tracking-wider hover:underline flex items-center gap-1 pt-2"
                    >
                      <span>Learn detail</span> &rarr;
                    </Link>
                  </div>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* ================= PERFORMANCE METRICS ================= */}
      <section id="results" className="bg-ink text-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 py-24 lg:py-32">
          <ScrollReveal blur={14}>
            <div className="max-w-2xl mb-16">
              <div className="flex items-center gap-3 mb-4">
                <span className="rule-gold"></span>
                <p className="font-mono text-xs uppercase tracking-[0.25em] text-goldlight font-semibold">
                  Results
                </p>
              </div>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold tracking-tight">
                Best-in-class, by the numbers
              </h2>
              <p className="mt-4 text-white/60 text-lg leading-relaxed">
                Industry benchmarks are easy to claim and rarely disclosed. Ours are visible to every client, every week.
              </p>
            </div>
          </ScrollReveal>

          <div className="grid sm:grid-cols-3 gap-10 lg:gap-16 border-t border-white/15 pt-14">
            <ScrollReveal delay={0.1} blur={12}>
              <p className="ledger-num font-mono text-6xl lg:text-7xl text-goldlight font-medium">
                96.8<span className="text-3xl align-top">%</span>
              </p>
              <p className="mt-4 text-sm uppercase tracking-wide text-white/70 font-semibold">
                Clean Claim Rate
              </p>
              <p className="mt-2 text-white/50 text-sm leading-relaxed">
                National specialty average sits closer to 75&ndash;85%.
              </p>
            </ScrollReveal>

            <ScrollReveal delay={0.2} blur={12}>
              <p className="ledger-num font-mono text-6xl lg:text-7xl text-goldlight font-medium">
                28
              </p>
              <p className="mt-4 text-sm uppercase tracking-wide text-white/70 font-semibold">
                Days in A/R
              </p>
              <p className="mt-2 text-white/50 text-sm leading-relaxed">
                Roughly half the national medical specialty average.
              </p>
            </ScrollReveal>

            <ScrollReveal delay={0.3} blur={12}>
              <p className="ledger-num font-mono text-6xl lg:text-7xl text-goldlight font-medium">
                98.2<span className="text-3xl align-top">%</span>
              </p>
              <p className="mt-4 text-sm uppercase tracking-wide text-white/70 font-semibold">
                Net Collection Rate
              </p>
              <p className="mt-2 text-white/50 text-sm leading-relaxed">
                Percent of allowable fee schedule revenue actually collected.
              </p>
            </ScrollReveal>
          </div>

          <div className="mt-14 pt-6 border-t border-white/10 flex items-center justify-between">
            <Link
              href="/results"
              className="inline-flex items-center gap-2 text-sm font-semibold text-goldlight border-b border-goldlight/60 pb-0.5 hover:text-white hover:border-white transition-colors"
            >
              <span>See the full performance breakdown &amp; case studies</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* ================= HOW IT WORKS ================= */}
      <section id="how" className="max-w-7xl mx-auto px-6 lg:px-10 py-24 lg:py-32">
        <ScrollReveal blur={12}>
          <div className="max-w-2xl mb-16">
            <div className="flex items-center gap-3 mb-4">
              <span className="rule-gold"></span>
              <p className="font-mono text-xs uppercase tracking-[0.25em] text-golddark dark:text-goldlight font-semibold">
                Process
              </p>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold tracking-tight text-ink dark:text-paper">
              Onboarding in four steps, not four months
            </h2>
            <p className="mt-3 text-stone dark:text-stone/90 text-base">
              A structured transition process designed to eliminate cash flow gaps.
            </p>
          </div>
        </ScrollReveal>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-12 relative">
          <div
            className="hidden lg:block absolute top-6 left-0 right-0 h-px bg-hair"
            aria-hidden="true"
          />

          {onboardingSteps.map((s, idx) => (
            <ScrollReveal key={s.step} delay={idx * 0.1} blur={10}>
              <div className="relative">
                <div className="w-12 h-12 rounded-full btn-gold flex items-center justify-center font-mono text-sm font-bold relative z-10 mb-6 shadow-md">
                  {s.step}
                </div>
                <h3 className="font-serif text-lg font-semibold mb-2 text-ink dark:text-paper">
                  {s.title}
                </h3>
                <p className="text-stone dark:text-stone/90 text-[15px] leading-relaxed">
                  {s.desc}
                </p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </section>

      {/* ================= TESTIMONIALS ================= */}
      <Testimonials />

      {/* ================= FAQ SECTION ================= */}
      <section className="max-w-7xl mx-auto px-6 lg:px-10 py-20 border-b hairline">
        <ScrollReveal blur={12}>
          <div className="max-w-2xl mb-12">
            <div className="flex items-center gap-3 mb-3">
              <span className="rule-gold"></span>
              <p className="font-mono text-xs uppercase tracking-[0.25em] text-golddark dark:text-goldlight font-semibold">
                Frequently Asked Questions
              </p>
            </div>
            <h2 className="font-serif text-3xl font-semibold tracking-tight text-ink dark:text-paper">
              Clear answers for practice leaders
            </h2>
          </div>
        </ScrollReveal>

        <div className="grid md:grid-cols-2 gap-8">
          {faqs.map((faq, idx) => (
            <ScrollReveal key={idx} delay={idx * 0.08} blur={8}>
              <div className="bg-cream dark:bg-white/[0.03] border hairline rounded-md p-6 h-full">
                <h3 className="font-serif text-lg font-semibold text-ink dark:text-paper mb-2 flex items-start gap-2">
                  <HelpCircle className="w-5 h-5 text-golddark dark:text-goldlight shrink-0 mt-0.5" />
                  <span>{faq.q}</span>
                </h3>
                <p className="text-stone dark:text-stone/90 text-sm leading-relaxed pl-7">{faq.a}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </section>

      {/* ================= FINAL CTA / CONTACT FORM ================= */}
      <section id="contact" className="bg-ink text-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 py-24 lg:py-32 grid lg:grid-cols-2 gap-16 items-start">
          <ScrollReveal blur={14}>
            <div>
              <div className="flex items-center gap-3 mb-5">
                <span className="rule-gold"></span>
                <p className="font-mono text-xs uppercase tracking-[0.25em] text-goldlight font-semibold">
                  Get Started
                </p>
              </div>

              <h2 className="font-serif text-3xl sm:text-4xl font-semibold tracking-tight leading-tight">
                See exactly what&apos;s<br />being left uncollected.
              </h2>

              <p className="mt-6 text-white/60 text-lg leading-relaxed max-w-md">
                A senior analyst reviews 90 days of your claims and returns a written breakdown &mdash; no cost, no obligation, and no generic sales pitch.
              </p>

              <div className="mt-10 space-y-5 font-mono text-sm text-white/70">
                <div className="flex items-center gap-3">
                  <MapPin className="w-4 h-4 text-goldlight shrink-0" />
                  <span>{siteConfig.contact.address.formatted}</span>
                </div>
                <div className="flex items-center gap-3">
                  <Mail className="w-4 h-4 text-goldlight shrink-0" />
                  <a href={`mailto:${siteConfig.contact.email}`} className="hover:text-goldlight underline">
                    {siteConfig.contact.email}
                  </a>
                </div>
                {siteConfig.contact.phone.enabled && (
                  <div className="flex items-center gap-3">
                    <Phone className="w-4 h-4 text-goldlight shrink-0" />
                    <a href={`tel:${siteConfig.contact.phone.value}`} className="hover:text-goldlight underline">
                      {siteConfig.contact.phone.display}
                    </a>
                  </div>
                )}
              </div>

              <div className="mt-12 p-6 bg-white/[0.03] border border-white/10 rounded-md max-w-md">
                <p className="text-xs font-mono uppercase tracking-widest text-goldlight font-semibold mb-2">
                  Guaranteed Privacy &amp; Security
                </p>
                <p className="text-xs text-white/50 leading-relaxed">
                  All claims sampling and practice data shared with {siteConfig.shortName} is protected under executed Business Associate Agreements (BAA) and 256-bit encrypted data standards.
                </p>
              </div>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.2} blur={14}>
            <ContactForm />
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
}
