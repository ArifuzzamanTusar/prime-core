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
import { JsonLdScript } from '@/components/JsonLd';
import { siteConfig } from '@/config';
import { bookComposite, resultsComparison } from '@/content/results';
import { faqPage, pageGraph } from '@/lib/schema';

const homepageOgImage = {
  url: siteConfig.ogImage,
  width: 1734,
  height: 907,
  alt: "PrimeCore. Every dollar you've earned, collected.",
};

export const metadata: Metadata = {
  title: {
    absolute: 'Medical Billing in New York | PrimeCore Medical Billing',
  },
  description: siteConfig.description,
  openGraph: {
    type: 'website',
    locale: siteConfig.locale,
    url: siteConfig.url,
    siteName: siteConfig.name,
    title: 'Medical Billing in New York | PrimeCore Medical Billing',
    description: siteConfig.description,
    images: [homepageOgImage],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Medical Billing in New York | PrimeCore Medical Billing',
    description: siteConfig.description,
    images: [homepageOgImage.url],
  },
};

export default function HomePage() {
  const trustHighlights = [
    'HIPAA compliant',
    'AAPC-certified coders',
    '96.8% clean claims, trailing 90 days',
    'One New York office',
    'Month to month',
  ];

  const whyReasons = [
    {
      title: 'A certified coder, not a call center',
      desc: 'An AAPC-certified coder assigned to the specialty reads the chart. Core coding is not sent to an uncertified queue.',
    },
    {
      title: 'The Monday ledger is the working book',
      desc: 'The weekly ledger shows clean claims, days in A/R, and what is still open. It is the same set of numbers used to run the account.',
    },
    {
      title: 'A denial stays open until it is worked',
      desc: 'Triage starts within 24 hours. An appeal goes out when the note supports the service. A write-off waits for medical director authorization.',
    },
    {
      title: 'One account lead',
      desc: 'The same person knows the payer mix and the open claims. The practice is not handed to a new ticket queue each month.',
    },
    {
      title: 'Month to month',
      desc: 'There is no multi-year lock-in. If the ledger does not justify the fee, the practice can leave.',
    },
    {
      title: 'A BAA before any chart is opened',
      desc: 'A Business Associate Agreement is signed before a claim sample is reviewed. Coding changes are written down so a payer audit has a trail.',
    },
  ];

  const servicesList = [
    {
      icon: FileCheck,
      title: 'Charge Entry & Coding',
      href: '/services/charge-entry-coding',
      desc: 'The coder works from the note. A missing side, level, or implant is sent back before the claim goes out.',
    },
    {
      icon: ArrowRight,
      title: 'Claims Submission',
      href: '/services',
      desc: 'Scrubbed and submitted daily. An edit that can be caught here does not go to the clearinghouse. This step has no separate page.',
    },
    {
      icon: RefreshCw,
      title: 'Denial Management',
      href: '/services/denial-management',
      desc: 'The reason code is read. An appeal is filed when the chart supports the service, and tracked until it is paid or authorized for write-off.',
    },
    {
      icon: CreditCard,
      title: 'Payment Posting',
      href: '/services/payment-posting',
      desc: 'ERA and EOB payments are posted daily and matched to what the payer actually paid.',
    },
    {
      icon: UserCheck,
      title: 'Patient Billing & A/R',
      href: '/services/patient-billing-ar',
      desc: 'The statement says what is owed and why. Follow-up covers balances past 60, 90, and 120 days.',
    },
    {
      icon: PieChart,
      title: 'Reporting & Analytics',
      href: '/services/reporting-analytics',
      desc: 'A weekly ledger and a dashboard in the practice system. The account lead reviews payer patterns once a month.',
    },
  ];

  const onboardingSteps = [
    {
      title: 'Free Revenue Analysis',
      desc: 'A senior reviewer reads the trailing 90 days: unpaid claims, unfiled appeals, and undercoded procedures. The report is written. There is no charge.',
    },
    {
      title: 'Onboarding & Setup',
      desc: 'The team works in the practice EHR: Epic, eClinicalWorks, Athenahealth, Kareo/Tebra, ModMed, AdvancedMD, NextGen, or Cerner. An account lead and a coder are assigned.',
    },
    {
      title: 'Active Billing Cycle',
      desc: 'Coding, submission, denials, and posting run on the practice schedule. Most practices are submitting claims within 10 to 14 business days.',
    },
    {
      title: 'Weekly Ledger & Review',
      desc: 'The ledger arrives weekly. The account lead meets monthly to go through open claims and payer patterns.',
    },
  ];

  const faqs = [
    {
      q: 'How fast can PrimeCore onboard our practice?',
      a: 'PrimeCore has most practices submitting claims within 10 to 14 business days. Claims already in process are not stopped for the switch.',
    },
    {
      q: 'Do you require a long-term contract lock-in?',
      a: 'No. A PrimeCore agreement is month to month. There is no multi-year term.',
    },
    {
      q: 'Which EHR and practice management systems do you support?',
      a: 'PrimeCore works in Epic, eClinicalWorks, Athenahealth, Kareo/Tebra, ModMed, AdvancedMD, NextGen, and Cerner. The practice does not change systems.',
    },
    {
      q: 'What is included in the Free Revenue Analysis?',
      a: 'A PrimeCore senior reviewer reads the trailing 90 days and lists unpaid claims, unfiled appeals, and undercoded procedures. The report is written. There is no charge, and no contract is required to receive it.',
    },
  ];

  return (
    <div className="bg-paper dark:bg-ink text-ink dark:text-paper min-h-screen">
      <JsonLdScript
        data={pageGraph(
          '/',
          {
            name: 'Medical Billing Services in New York',
            description: siteConfig.description,
          },
          [faqPage('/', faqs.map((item) => ({ question: item.q, answer: item.a })))],
        )}
      />
      {/* ================= HERO SECTION ================= */}
      <section className="relative overflow-hidden border-b hairline">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 pt-12 pb-20 lg:pt-20 lg:pb-28 grid lg:grid-cols-2 gap-12 items-center">
          <ScrollReveal direction="up" blur={14} duration={0.7}>
            <div className="flex items-center gap-3 mb-6">
              <span className="rule-gold"></span>
              <p className="font-mono text-xs uppercase tracking-[0.25em] text-golddark dark:text-goldlight font-semibold">
                Revenue cycle management, New York
              </p>
            </div>

            <HeroHeadline />

            <p className="mt-6 text-lg text-stone dark:text-stone/90 max-w-lg leading-relaxed">
              PrimeCore Medical Billing codes, submits, and collects for New York physician practices from one office at 100 Park Avenue, 16th Floor, New York, NY 10017. The trailing 90-day book is 96.8% clean claims, 28 days in A/R, 98.2% net collection, and 89.4% appeal resolution. Those figures describe the book, not one practice.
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
              <span>No charge. A senior analyst reviews the last 90 days of claims.</span>
            </p>

            <div className="mt-10 pt-8 border-t hairline flex flex-wrap gap-x-8 gap-y-3">
              <div className="flex items-center gap-2">
                <span className="w-5 h-5 rounded-full bg-ink dark:bg-paper flex items-center justify-center shrink-0">
                  <Check className="w-3 h-3 text-goldlight dark:text-ink" />
                </span>
                <span className="text-sm font-semibold text-ink dark:text-paper">96.8% clean claims</span>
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
                <span className="text-sm font-semibold text-ink dark:text-paper">One New York office</span>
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
              How does PrimeCore get paid on a claim?
            </h2>
            <p className="mt-4 text-stone dark:text-stone/90 text-lg leading-relaxed">
              PrimeCore keeps the account open until the allowable is collected or a medical director authorizes the write-off. A clearinghouse fee does not change if the claim is written off. The weekly ledger shows which claims are still open.
            </p>
            <Link
              href="/why-primecore"
              className="mt-6 inline-flex text-sm font-semibold text-ink dark:text-paper border-b border-gold pb-0.5 hover:text-golddark dark:hover:text-goldlight transition-colors"
            >
              Why practices choose PrimeCore
            </Link>
          </div>
        </ScrollReveal>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-14">
          {whyReasons.map((item, idx) => (
            <ScrollReveal key={item.title} delay={idx * 0.08} blur={10}>
              <div className="pt-5 border-t-2 border-gold/80 hover:border-golddark dark:hover:border-goldlight transition-colors">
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
                  The cycle
                </p>
              </div>
                <h2 className="font-serif text-3xl sm:text-4xl font-semibold tracking-tight text-ink dark:text-paper">
                  From the note to the deposit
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
                      href={service.href}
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
      <section id="results" className="band">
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
                What is the PrimeCore clean claim rate?
              </h2>
              <p className="mt-4 text-white/60 text-lg leading-relaxed">
                PrimeCore&apos;s trailing 90-day book is 96.8% clean claims, 28 days in A/R, 98.2% net collection, and 89.4% appeal resolution. The composite covers active practices. It is not a forecast for one group. The same numbers are on the weekly ledger.
              </p>
            </div>
          </ScrollReveal>

          <div className="grid sm:grid-cols-3 gap-10 lg:gap-16 border-t border-white/15 pt-14">
            <ScrollReveal delay={0.1} blur={12}>
              <p className="ledger-num font-mono text-6xl lg:text-7xl text-goldlight font-medium">
                {bookComposite.cleanClaimRate}
                <span className="text-3xl align-top">%</span>
              </p>
              <p className="mt-4 text-sm uppercase tracking-wide text-white/70 font-semibold">
                Clean Claim Rate
              </p>
              <p className="mt-2 text-white/50 text-sm leading-relaxed">
                Published specialty range: {resultsComparison[0].industry}.
              </p>
            </ScrollReveal>

            <ScrollReveal delay={0.2} blur={12}>
              <p className="ledger-num font-mono text-6xl lg:text-7xl text-goldlight font-medium">
                {bookComposite.daysInAr}
              </p>
              <p className="mt-4 text-sm uppercase tracking-wide text-white/70 font-semibold">
                Days in A/R
              </p>
              <p className="mt-2 text-white/50 text-sm leading-relaxed">
                Published range: 45 to 55 days.
              </p>
            </ScrollReveal>

            <ScrollReveal delay={0.3} blur={12}>
              <p className="ledger-num font-mono text-6xl lg:text-7xl text-goldlight font-medium">
                {bookComposite.netCollectionRate}
                <span className="text-3xl align-top">%</span>
              </p>
              <p className="mt-4 text-sm uppercase tracking-wide text-white/70 font-semibold">
                Net Collection Rate
              </p>
              <p className="mt-2 text-white/50 text-sm leading-relaxed">
                Percent of allowable fee schedule revenue actually collected.
              </p>
            </ScrollReveal>
          </div>

          <div className="mt-14 overflow-x-auto">
            <table className="w-full text-left border-collapse text-sm">
              <caption className="text-left font-mono text-xs uppercase tracking-[0.18em] text-goldlight mb-4">
                Trailing 90-day book composite, not a single practice
              </caption>
              <thead>
                <tr className="border-b border-white/15 font-mono text-xs uppercase tracking-wider text-white/70">
                  <th scope="col" className="py-3 pr-4 font-semibold">Metric</th>
                  <th scope="col" className="py-3 pr-4 font-semibold">Industry range</th>
                  <th scope="col" className="py-3 font-semibold text-goldlight">PrimeCore</th>
                </tr>
              </thead>
              <tbody>
                {resultsComparison.map((row) => (
                  <tr key={row.metric} className="border-b border-white/10">
                    <th scope="row" className="py-4 pr-4 font-semibold text-white">{row.metric}</th>
                    <td className="py-4 pr-4 font-mono text-white/70">{row.industry}</td>
                    <td className="py-4 font-mono font-semibold text-goldlight">{row.primecore}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-14 pt-6 border-t border-white/10 flex items-center justify-between">
            <Link
              href="/results"
              className="inline-flex items-center gap-2 text-sm font-semibold text-goldlight border-b border-goldlight/60 pb-0.5 hover:text-white hover:border-white transition-colors"
            >
              <span>Read the results ledger</span>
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
              How long does PrimeCore take to submit the first claim?
            </h2>
            <p className="mt-3 text-stone dark:text-stone/90 text-base">
              PrimeCore has most practices submitting within 10 to 14 business days. The agreement is month to month.
            </p>
          </div>
        </ScrollReveal>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-12">
          {onboardingSteps.map((s, idx) => (
            <ScrollReveal key={s.title} delay={idx * 0.1} blur={10}>
              <div className="relative border-t-2 border-gold/80 pt-5">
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
              Questions practice administrators ask
            </h2>
          </div>
        </ScrollReveal>

        <div className="grid md:grid-cols-2 gap-8">
          {faqs.map((faq, idx) => (
            <ScrollReveal key={idx} delay={idx * 0.08} blur={8}>
              <div className="bg-cream dark:bg-white/[0.03] border hairline rounded-md p-6 h-full">
                <h2 className="font-serif text-lg font-semibold text-ink dark:text-paper mb-2 flex items-start gap-2">
                  <HelpCircle className="w-5 h-5 text-golddark dark:text-goldlight shrink-0 mt-0.5" />
                  <span>{faq.q}</span>
                </h2>
                <p className="text-stone dark:text-stone/90 text-sm leading-relaxed pl-7">{faq.a}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>
        <p className="mt-10 text-stone dark:text-stone/90">
          <Link href="/faq" className="text-golddark underline dark:text-goldlight">
            Other questions
          </Link>
          , on the work, the agreement, and the ledger, are on their own page.
        </p>
      </section>

      {/* ================= FINAL CTA / CONTACT FORM ================= */}
      <section id="contact" className="band">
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
                What does the PrimeCore free review cover?
              </h2>

              <p className="mt-6 text-white/60 text-lg leading-relaxed max-w-md">
                A PrimeCore senior analyst reads the last 90 days of claims and sends a written report. There is no charge. No contract is required to receive it.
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
                  Before any chart is shared
                </p>
                <p className="text-xs text-white/50 leading-relaxed">
                  A Business Associate Agreement is signed before a claim sample is reviewed. Files are encrypted in transit and at rest.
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
