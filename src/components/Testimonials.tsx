import { Star, Building2, Quote } from 'lucide-react';
import ScrollReveal from '@/components/ScrollReveal';

export default function Testimonials() {
  const testimonials = [
    {
      quote:
        'Prior to PrimeCore, our denial rate was hovering around 14% and our prior billing company just wrote off uncollected balances after 90 days. Within four months of switching, PrimeCore drove our clean claim rate to 97.4% and recovered over $185,000 in previously abandoned revenue.',
      name: 'Dr. Marcus Vance, MD',
      role: 'Founding Partner & Surgeon',
      practice: 'Empire State Orthopedics',
      location: 'New York, NY',
      metrics: '+18% Revenue Increase in 120 Days',
    },
    {
      quote:
        'The level of transparency is unprecedented. Every Monday morning, our weekly ledger arrives showing exact first-pass acceptance rates and days in A/R down to 26 days. I no longer feel like our billing is a black box; I have complete confidence in our cash flow.',
      name: 'Sarah Jenkins, MHA',
      role: 'Practice Administrator',
      practice: 'Long Island Neurological Associates',
      location: 'Garden City, NY',
      metrics: 'Days in A/R reduced from 49 to 26',
    },
    {
      quote:
        'Having AAPC-certified coders dedicated to our complex multi-specialty billing has made all the difference. Their understanding of Commercial, Medicare, and NY Medicaid modifier nuances eliminated coding rejections almost completely.',
      name: 'Dr. Elena Rostova, FACP',
      role: 'Medical Director',
      practice: 'Westchester Multispecialty Group',
      location: 'White Plains, NY',
      metrics: '98.6% Net Collection Rate Achieved',
    },
  ];

  const clientLogos = [
    { name: 'Empire Orthopedics', location: 'Manhattan, NY' },
    { name: 'Long Island Neurology', location: 'Garden City, NY' },
    { name: 'Westchester Medicine', location: 'White Plains, NY' },
    { name: 'Brooklyn Surgical Associates', location: 'Brooklyn, NY' },
    { name: 'Gotham Cardiology Group', location: 'New York, NY' },
  ];

  return (
    <section className="bg-cream dark:bg-white/[0.02] border-y hairline py-24 lg:py-32">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <ScrollReveal blur={12}>
          <div className="max-w-2xl mb-16">
            <div className="flex items-center gap-3 mb-4">
              <span className="rule-gold"></span>
              <p className="font-mono text-xs uppercase tracking-[0.25em] text-golddark dark:text-goldlight font-semibold">
                Client Proven Results
              </p>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold tracking-tight text-ink dark:text-paper">
              Practices that switched, and what changed
            </h2>
            <p className="mt-4 text-stone dark:text-stone/90 text-base">
              Read how leading New York medical practices reclaimed lost revenue and simplified their revenue cycle.
            </p>
          </div>
        </ScrollReveal>

        <div className="grid lg:grid-cols-3 gap-8">
          {testimonials.map((t, idx) => (
            <ScrollReveal key={idx} delay={idx * 0.1} blur={10}>
              <div className="card-lift bg-paper dark:bg-ink border hairline rounded-md p-8 flex flex-col justify-between shadow-sm hover:shadow-md transition-all h-full">
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <div className="flex gap-1 text-gold">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-gold text-gold" />
                      ))}
                    </div>
                    <Quote className="w-6 h-6 text-goldlight/40" />
                  </div>
                  <p className="text-ink dark:text-paper/90 text-[15px] leading-relaxed mb-6 italic">
                    &ldquo;{t.quote}&rdquo;
                  </p>
                </div>

                <div>
                  <div className="mb-4 inline-block bg-gold/15 border border-gold/30 text-golddark dark:text-goldlight font-mono text-xs font-semibold px-2.5 py-1 rounded">
                    {t.metrics}
                  </div>
                  <div className="flex items-center gap-3 pt-4 border-t hairline">
                    <div className="w-10 h-10 rounded-full bg-ink dark:bg-paper text-goldlight dark:text-ink flex items-center justify-center font-serif font-bold text-sm shrink-0">
                      {t.name.replace('Dr. ', '').charAt(0)}
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-ink dark:text-paper">{t.name}</p>
                      <p className="text-xs text-stone dark:text-stone/90">{t.role}</p>
                      <p className="text-[11px] text-stone/80 dark:text-stone/70 font-mono mt-0.5">
                        {t.practice} &bull; {t.location}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>

        {/* Client logo strip */}
        <ScrollReveal blur={10} delay={0.2}>
          <div className="mt-20 pt-10 border-t hairline">
            <p className="text-center text-xs font-mono uppercase tracking-[0.2em] text-stone dark:text-stone/80 mb-8">
              Trusted by medical practices &amp; healthcare groups across New York
            </p>
            <div className="flex flex-wrap items-center justify-center gap-x-10 gap-y-4">
              {clientLogos.map((logo, index) => (
                <div
                  key={index}
                  className="px-5 py-2.5 bg-paper dark:bg-ink border hairline rounded-sm flex items-center gap-2 text-stone dark:text-stone/90 text-xs font-mono hover:border-gold/50 transition-colors shadow-2xs"
                >
                  <Building2 className="w-4 h-4 text-golddark dark:text-goldlight" />
                  <span className="font-semibold text-ink dark:text-paper">{logo.name}</span>
                  <span className="text-[10px] text-stone/60 dark:text-stone/70">({logo.location})</span>
                </div>
              ))}
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
