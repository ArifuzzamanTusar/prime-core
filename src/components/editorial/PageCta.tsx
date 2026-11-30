import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import ScrollReveal from '@/components/ScrollReveal';
import { siteConfig } from '@/config';

export default function PageCta({
  title,
  body,
}: {
  title: string;
  body: string;
}) {
  return (
    <section className="band py-16 text-center">
      <ScrollReveal blur={12}>
        <div className="max-w-3xl mx-auto px-6">
          <h2 className="font-serif text-3xl font-semibold mb-4">{title}</h2>
          <p className="text-white/70 text-base mb-8 leading-relaxed">{body}</p>
          <Link
            href={siteConfig.navigation.cta.href}
            className="btn-gold btn-gold-lg inline-flex items-center gap-2 px-8 py-4 rounded-sm font-bold text-xs uppercase tracking-wider"
          >
            <span>{siteConfig.navigation.cta.label}</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </ScrollReveal>
    </section>
  );
}
