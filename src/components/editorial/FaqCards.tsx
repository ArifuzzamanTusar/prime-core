import ScrollReveal from '@/components/ScrollReveal';

export default function FaqCards({
  items,
}: {
  items: readonly { question: string; answer: string }[];
}) {
  return (
    <div className="grid sm:grid-cols-2 gap-6">
      {items.map((item, index) => (
        <ScrollReveal key={item.question} delay={index * 0.05} blur={8}>
          <section className="bg-cream dark:bg-white/[0.03] border hairline rounded-md p-8 h-full shadow-sm">
            <h2 className="font-serif text-xl font-semibold text-ink dark:text-paper">{item.question}</h2>
            <p className="mt-3 text-sm leading-relaxed text-ink/80 dark:text-paper/80">{item.answer}</p>
          </section>
        </ScrollReveal>
      ))}
    </div>
  );
}
