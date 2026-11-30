import ScrollReveal from '@/components/ScrollReveal';

export default function SectionCards({
  sections,
}: {
  sections: readonly { id?: string; heading: string; paragraphs: readonly string[] }[];
}) {
  return (
    <div className="space-y-8">
      {sections.map((section, index) => (
        <ScrollReveal key={section.heading} delay={index * 0.06} blur={10}>
          <section
            id={section.id}
            className="bg-cream dark:bg-white/[0.03] border hairline rounded-md p-8 lg:p-10 shadow-sm scroll-mt-28"
          >
            <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-ink dark:text-paper">
              {section.heading}
            </h2>
            <div className="mt-4 space-y-4 text-base leading-relaxed text-stone dark:text-stone/90">
              {section.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </section>
        </ScrollReveal>
      ))}
    </div>
  );
}
