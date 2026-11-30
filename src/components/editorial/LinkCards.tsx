import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

export default function LinkCards({
  links,
}: {
  links: readonly { href: string; label: string }[];
}) {
  return (
    <div className="grid sm:grid-cols-2 gap-4">
      {links.map((link) => (
        <Link
          key={link.href}
          href={link.href}
          className="group bg-cream dark:bg-white/[0.03] border hairline rounded-md p-6 flex items-center justify-between gap-4 shadow-sm hover:border-gold transition-colors"
        >
          <span className="font-serif text-lg font-semibold text-ink dark:text-paper group-hover:text-golddark dark:group-hover:text-goldlight">
            {link.label}
          </span>
          <ArrowRight className="w-4 h-4 shrink-0 text-golddark dark:text-goldlight" />
        </Link>
      ))}
    </div>
  );
}
