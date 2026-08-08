import Link from 'next/link';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer id="about" className="bg-ink text-white border-t border-white/10">
      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-16 grid sm:grid-cols-2 lg:grid-cols-4 gap-12">
        <div>
          <Link href="/" className="flex items-baseline gap-1 mb-4 group inline-block">
            <span className="font-serif text-xl font-semibold text-white group-hover:text-goldlight transition-colors">
              PrimeCore
            </span>
            <span className="text-goldlight text-xl font-bold">.</span>
            <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/50 ml-2">
              Medical Billing
            </span>
          </Link>
          <p className="text-white/60 text-sm leading-relaxed max-w-xs">
            A New York&ndash;based revenue cycle management partner built on certified coding, transparent reporting, and measurable collections growth. Expanding nationally.
          </p>
        </div>

        <div>
          <p className="font-mono text-xs uppercase tracking-wide text-goldlight mb-4 font-semibold">
            Navigation
          </p>
          <ul className="space-y-3 text-sm text-white/70">
            <li>
              <Link href="/about" className="hover:text-goldlight transition-colors">
                Our Approach &amp; Team
              </Link>
            </li>
            <li>
              <Link href="/services" className="hover:text-goldlight transition-colors">
                Full Services Breakdown
              </Link>
            </li>
            <li>
              <Link href="/results" className="hover:text-goldlight transition-colors">
                Results &amp; Performance Ledger
              </Link>
            </li>
            <li>
              <Link href="/contact" className="hover:text-goldlight transition-colors">
                Get a Free Revenue Analysis
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <p className="font-mono text-xs uppercase tracking-wide text-goldlight mb-4 font-semibold">
            Services
          </p>
          <ul className="space-y-3 text-sm text-white/70">
            <li>
              <Link href="/services#charge-entry" className="hover:text-goldlight transition-colors">
                Charge Entry &amp; Coding
              </Link>
            </li>
            <li>
              <Link href="/services#denial-management" className="hover:text-goldlight transition-colors">
                Denial Management &amp; Appeals
              </Link>
            </li>
            <li>
              <Link href="/services#reporting" className="hover:text-goldlight transition-colors">
                Reporting &amp; Financial Analytics
              </Link>
            </li>
            <li>
              <Link href="/services#patient-billing" className="hover:text-goldlight transition-colors">
                Patient Billing &amp; A/R Recovery
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <p className="font-mono text-xs uppercase tracking-wide text-goldlight mb-4 font-semibold">
            New York Headquarters
          </p>
          <ul className="space-y-3 text-sm text-white/70 font-mono">
            <li>100 Park Avenue, 16th Floor</li>
            <li>New York, NY 10017</li>
            <li className="pt-2">
              <a href="mailto:hello@primecorebilling.com" className="hover:text-goldlight underline">
                hello@primecorebilling.com
              </a>
            </li>
            <li>
              <a href="tel:+12125550199" className="hover:text-goldlight underline">
                (212) 555-0199
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 py-6 flex flex-col sm:flex-row justify-between items-center gap-3 text-xs text-white/40 font-mono">
          <p>&copy; {currentYear} PrimeCore Medical Billing LLC. All rights reserved.</p>
          <div className="flex gap-6">
            <Link href="/privacy" className="hover:text-goldlight transition-colors">
              Privacy Policy
            </Link>
            <Link href="/hipaa" className="hover:text-goldlight transition-colors">
              HIPAA Compliance Notice
            </Link>
            <Link href="/terms" className="hover:text-goldlight transition-colors">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
