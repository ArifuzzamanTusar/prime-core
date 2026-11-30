import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import ScrollReveal from '@/components/ScrollReveal';
import TextAnimate from '@/components/TextAnimate';
import { siteConfig } from '@/config';

type Crumb = {
  label: string;
  href?: string;
};

export default function PageHero({
  eyebrow,
  title,
  summary,
  crumbs,
  secondaryHref,
  secondaryLabel,
}: {
  eyebrow?: string;
  title: string;
  summary: string;
  crumbs?: Crumb[];
  secondaryHref?: string;
  secondaryLabel?: string;
}) {
  return (
    <section className="hero py-16 lg:py-24">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <ScrollReveal blur={14}>
          {crumbs && crumbs.length > 0 ? (
            <nav aria-label="Breadcrumb" className="mb-8">
              <ol className="flex flex-wrap items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] hero-faint">
                {crumbs.map((crumb, index) => (
                  <li key={`${crumb.label}-${index}`} className="flex items-center gap-2">
                    {index > 0 ? <span aria-hidden="true">/</span> : null}
                    {crumb.href ? (
                      <Link href={crumb.href} className="hover:text-golddark dark:hover:text-goldlight">
                        {crumb.label}
                      </Link>
                    ) : (
                      <span className="hero-gold">{crumb.label}</span>
                    )}
                  </li>
                ))}
              </ol>
            </nav>
          ) : null}
          {eyebrow ? (
            <div className="flex items-center gap-3 mb-4">
              <span className="rule-gold" />
              <p className="font-mono text-xs uppercase tracking-[0.25em] hero-gold font-semibold">
                {eyebrow}
              </p>
            </div>
          ) : null}
          <TextAnimate
            text={title}
            className="font-serif text-4xl sm:text-5xl font-semibold tracking-tight max-w-4xl"
          />
          <p className="mt-4 hero-muted text-lg max-w-2xl leading-relaxed">{summary}</p>
          <div className="mt-8 flex flex-col sm:flex-row gap-3">
            <Link
              href={siteConfig.navigation.cta.href}
              className="btn-gold inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-sm font-bold text-xs uppercase tracking-wider"
            >
              <span>{siteConfig.navigation.cta.label}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            {secondaryHref && secondaryLabel ? (
              <Link
                href={secondaryHref}
                className="btn-outline inline-flex items-center justify-center px-6 py-3.5 rounded-sm text-xs font-bold uppercase tracking-wider"
              >
                {secondaryLabel}
              </Link>
            ) : null}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
