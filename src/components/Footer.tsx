import Link from 'next/link';
import { siteConfig } from '@/config';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer id="about" className="bg-ink text-white border-t border-white/10">
      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-16 grid sm:grid-cols-2 lg:grid-cols-3 gap-12">
        <div>
          <Link href="/" className="flex items-baseline gap-1 mb-4 group inline-block">
            <span className="font-serif text-xl font-semibold text-white group-hover:text-goldlight transition-colors">
              {siteConfig.shortName}
            </span>
            <span className="text-goldlight text-xl font-bold">.</span>
            <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/50 ml-2">
              Medical Billing
            </span>
          </Link>
          <p className="text-white/60 text-sm leading-relaxed max-w-xs">
            {siteConfig.shortDescription}
          </p>
        </div>

        <div>
          <p className="font-mono text-xs uppercase tracking-wide text-goldlight mb-4 font-semibold">
            Navigation
          </p>
          <ul className="space-y-3 text-sm text-white/70">
            {siteConfig.navigation.footer.main.map((item) => (
              <li key={item.label}>
                <Link href={item.href} className="hover:text-goldlight transition-colors">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="font-mono text-xs uppercase tracking-wide text-goldlight mb-4 font-semibold">
            Specialties
          </p>
          <ul className="space-y-3 text-sm text-white/70">
            {siteConfig.navigation.specialties.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="hover:text-goldlight transition-colors">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="font-mono text-xs uppercase tracking-wide text-goldlight mb-4 font-semibold">
            Areas
          </p>
          <ul className="space-y-3 text-sm text-white/70">
            {siteConfig.navigation.locations.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="hover:text-goldlight transition-colors">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="font-mono text-xs uppercase tracking-wide text-goldlight mb-4 font-semibold">
            Services
          </p>
          <ul className="space-y-3 text-sm text-white/70">
            {siteConfig.navigation.footer.services.map((item) => (
              <li key={item.label}>
                <Link href={item.href} className="hover:text-goldlight transition-colors">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="font-mono text-xs uppercase tracking-wide text-goldlight mb-4 font-semibold">
            {siteConfig.company.headquarters} Headquarters
          </p>
          <ul className="space-y-3 text-sm text-white/70 font-mono">
            <li>{siteConfig.contact.address.line1}, {siteConfig.contact.address.line2}</li>
            <li>{siteConfig.contact.address.city}, {siteConfig.contact.address.state} {siteConfig.contact.address.postalCode}</li>
            <li className="pt-2">
              <a href={`mailto:${siteConfig.contact.email}`} className="hover:text-goldlight underline">
                {siteConfig.contact.email}
              </a>
            </li>
            {siteConfig.contact.phone.enabled && (
              <li>
                <a href={`tel:${siteConfig.contact.phone.value}`} className="hover:text-goldlight underline">
                  {siteConfig.contact.phone.display}
                </a>
              </li>
            )}
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 py-6 flex flex-col sm:flex-row justify-between items-center gap-3 text-xs text-white/40 font-mono">
          <p>&copy; {currentYear} {siteConfig.legalName}. All rights reserved.</p>
          <div className="flex gap-6">
            {siteConfig.navigation.footer.legal.map((item) => (
              <Link key={item.label} href={item.href} className="hover:text-goldlight transition-colors">
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
