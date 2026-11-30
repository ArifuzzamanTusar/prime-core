'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence, Variants } from 'framer-motion';
import { Menu, X, ArrowRight, ShieldCheck, ChevronDown } from 'lucide-react';
import ThemeToggle from '@/components/ThemeToggle';
import { siteConfig } from '@/config';

function linkActive(href: string, pathname: string) {
  if (pathname === href) return true;
  return href === '/resources' && pathname.startsWith('/resources/');
}

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 8);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
    if (window.location.hash) return;

    const root = document.documentElement;
    const previous = root.style.scrollBehavior;
    root.style.scrollBehavior = 'auto';
    window.scrollTo(0, 0);
    if (document.activeElement instanceof HTMLElement && document.activeElement.closest('#site-header')) {
      document.activeElement.blur();
    }

    const frame = window.requestAnimationFrame(() => {
      window.scrollTo(0, 0);
      root.style.scrollBehavior = previous;
    });
    return () => window.cancelAnimationFrame(frame);
  }, [pathname]);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [mobileMenuOpen]);

  const navItems = siteConfig.navigation.main;
  const serviceItems = [
    { label: 'All services', href: '/services' },
    ...siteConfig.navigation.footer.services,
  ];
  const specialtyItems = siteConfig.navigation.specialties;
  const locationItems = siteConfig.navigation.locations;
  const pageLinks = navItems.filter((item) => item.href !== '/services');
  const serviceActive = pathname === '/services' || pathname.startsWith('/services/');
  const specialtyActive = pathname === '/specialties' || pathname.startsWith('/specialties/');
  const locationActive = pathname === '/locations' || pathname.startsWith('/locations/');

  const menuContainerVariants: Variants = {
    closed: {
      opacity: 0,
      y: -12,
      transition: {
        staggerChildren: 0.03,
        staggerDirection: -1,
        when: 'afterChildren' as const,
        duration: 0.18,
      },
    },
    open: {
      opacity: 1,
      y: 0,
      transition: {
        staggerChildren: 0.05,
        delayChildren: 0.04,
        duration: 0.22,
        ease: [0.16, 1, 0.3, 1],
      },
    },
  };

  const menuItemVariants: Variants = {
    closed: {
      y: -20,
      opacity: 0,
      scale: 0.96,
      filter: 'blur(4px)',
      transition: { duration: 0.15 },
    },
    open: {
      y: 0,
      opacity: 1,
      scale: 1,
      filter: 'blur(0px)',
      transition: {
        type: 'spring' as const,
        stiffness: 320,
        damping: 24,
      },
    },
  };

  return (
    <header
      id="site-header"
      className={`fixed top-0 left-0 right-0 z-50 bg-paper/95 dark:bg-ink/95 backdrop-blur-md border-b hairline transition-all duration-300 ${
        isScrolled
          ? 'shadow-[0_4px_24px_-4px_rgba(10,10,10,0.08)] dark:shadow-[0_4px_24px_-4px_rgba(0,0,0,0.6)] border-gold/30'
          : ''
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center gap-4">
        <Link href="/" className="flex items-baseline gap-1 group shrink-0">
          <motion.span
            whileHover={{ scale: 1.02 }}
            className="font-serif text-2xl font-bold tracking-tight text-ink dark:text-paper group-hover:text-golddark transition-colors"
          >
            PrimeCore
          </motion.span>
          <span className="text-goldlight text-2xl leading-none font-bold">.</span>
          <span className="hidden 2xl:inline font-mono text-[10px] uppercase tracking-[0.2em] text-stone dark:text-stone/80 ml-2 pt-1 whitespace-nowrap">
            Medical Billing
          </span>
        </Link>

        <nav
          className="hidden xl:flex flex-1 items-center justify-end gap-x-3 2xl:gap-x-5 font-medium text-[13px] 2xl:text-sm text-ink dark:text-paper"
          aria-label="Main Navigation"
        >
          <DesktopMenu label="Services" items={serviceItems} active={serviceActive} pathname={pathname} />
          <DesktopMenu label="Specialties" items={specialtyItems} active={specialtyActive} pathname={pathname} />
          <DesktopMenu label="Areas" items={locationItems} active={locationActive} pathname={pathname} />
          {pageLinks.map((item) => (
            <DesktopLink key={item.href} item={item} active={linkActive(item.href, pathname)} />
          ))}
        </nav>

        <div className="flex items-center gap-2 shrink-0 ml-auto xl:ml-0">
          {/* Dark / Light Theme Toggle */}
          <ThemeToggle />

          <Link
            href={siteConfig.navigation.cta.href}
            className="hidden xl:inline-flex items-center gap-2 px-4 py-2.5 rounded-sm text-[11px] font-bold uppercase tracking-wider btn-gold shrink-0 whitespace-nowrap"
          >
            <span>{siteConfig.navigation.cta.label}</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>

          {/* Mobile menu toggle */}
          <motion.button
            whileTap={{ scale: 0.92 }}
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileMenuOpen}
            className="xl:hidden w-10 h-10 flex items-center justify-center rounded-sm text-ink dark:text-paper bg-cream dark:bg-white/10 border hairline shadow-xs hover:border-gold transition-colors"
          >
            <AnimatePresence mode="wait" initial={false}>
              {mobileMenuOpen ? (
                <motion.div
                  key="close"
                  initial={{ rotate: -90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: 90, opacity: 0 }}
                  transition={{ duration: 0.18 }}
                >
                  <X className="w-5 h-5 text-golddark dark:text-goldlight" />
                </motion.div>
              ) : (
                <motion.div
                  key="open"
                  initial={{ rotate: 90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: 90, opacity: 0 }}
                  transition={{ duration: 0.18 }}
                >
                  <Menu className="w-5 h-5" />
                </motion.div>
              )}
            </AnimatePresence>
          </motion.button>
        </div>
      </div>

      {/* Mobile Menu with Stagger Fall Animation */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            variants={menuContainerVariants}
            initial="closed"
            animate="open"
            exit="closed"
            className="xl:hidden flex h-[calc(100dvh-5rem)] flex-col bg-paper/98 dark:bg-ink/98 backdrop-blur-xl border-t hairline shadow-2xl"
          >
            <div className="flex min-h-0 flex-1 flex-col gap-1 overflow-y-auto px-4 py-3 font-medium [scrollbar-width:thin] [scrollbar-color:rgba(107,107,101,0.45)_transparent] [&::-webkit-scrollbar]:w-1 [&::-webkit-scrollbar-track]:bg-transparent [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-thumb]:bg-stone/40">
              <motion.div variants={menuItemVariants}>
                <MobileAccordion
                  label="Services"
                  items={serviceItems}
                  pathname={pathname}
                  onNavigate={() => setMobileMenuOpen(false)}
                />
              </motion.div>
              {pageLinks.map((item) => {
                const isActive = linkActive(item.href, pathname);
                return (
                  <motion.div key={item.label} variants={menuItemVariants}>
                    <Link
                      href={item.href}
                      onClick={() => setMobileMenuOpen(false)}
                      className={`${mobileRowClass} ${mobileRowState(isActive)}`}
                    >
                      <span className="tracking-tight">{item.label}</span>
                    </Link>
                  </motion.div>
                );
              })}
              <motion.div variants={menuItemVariants}>
                <MobileAccordion
                  label="Specialties"
                  items={specialtyItems}
                  pathname={pathname}
                  onNavigate={() => setMobileMenuOpen(false)}
                />
              </motion.div>
              <motion.div variants={menuItemVariants}>
                <MobileAccordion
                  label="Areas"
                  items={locationItems}
                  pathname={pathname}
                  onNavigate={() => setMobileMenuOpen(false)}
                />
              </motion.div>

              <motion.div variants={menuItemVariants} className="mt-auto shrink-0 pt-2">
                <Link
                  href={siteConfig.navigation.cta.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-sm text-[11px] font-bold uppercase tracking-wider btn-gold shadow-md"
                >
                  <span>{siteConfig.navigation.cta.label}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
                <div className="mt-2 flex items-center justify-center gap-2 text-[10px] font-mono text-stone dark:text-stone/80">
                  <ShieldCheck className="w-3.5 h-3.5 text-goldlight" />
                  <span>{siteConfig.certifications.slice(0, 2).join(' • ')}</span>
                </div>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

const mobileRowClass = 'text-sm py-2 px-3 rounded-md border-l-4 flex items-center';

function mobileRowState(active: boolean) {
  return active
    ? 'border-gold bg-gold/15 text-golddark dark:text-goldlight font-semibold'
    : 'border-stone/25 text-ink dark:border-white/15 dark:text-paper';
}

function DesktopLink({
  item,
  active,
}: {
  item: { label: string; href: string };
  active: boolean;
}) {
  return (
    <Link
      href={item.href}
      className={`relative whitespace-nowrap py-2 ${
        active
          ? 'text-golddark dark:text-goldlight font-semibold'
          : 'text-stone dark:text-stone/90 hover:text-ink dark:hover:text-paper'
      }`}
    >
      {item.label}
      {active && (
        <motion.span
          layoutId="activeNavIndicator"
          className="absolute bottom-0 left-0 right-0 h-0.5 bg-gold rounded-full"
          transition={{ type: 'spring', stiffness: 380, damping: 30 }}
        />
      )}
    </Link>
  );
}

function DesktopMenu({
  label,
  items,
  active,
  pathname,
}: {
  label: string;
  items: { label: string; href: string }[];
  active: boolean;
  pathname: string;
}) {
  const [open, setOpen] = useState(false);
  const closeTimer = useRef<number | null>(null);

  const show = () => {
    if (closeTimer.current) window.clearTimeout(closeTimer.current);
    setOpen(true);
  };

  const hide = () => {
    if (closeTimer.current) window.clearTimeout(closeTimer.current);
    closeTimer.current = window.setTimeout(() => setOpen(false), 140);
  };

  const close = () => {
    if (closeTimer.current) window.clearTimeout(closeTimer.current);
    closeTimer.current = null;
    setOpen(false);
  };

  useEffect(() => {
    close();
  }, [pathname]);

  useEffect(() => {
    return () => {
      if (closeTimer.current) window.clearTimeout(closeTimer.current);
    };
  }, []);

  return (
    <div
      className="relative"
      onMouseEnter={show}
      onMouseLeave={hide}
      onFocus={show}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) hide();
      }}
      onKeyDown={(event) => {
        if (event.key === 'Escape') setOpen(false);
      }}
    >
      <button
        type="button"
        className={`inline-flex items-center gap-1 whitespace-nowrap py-2 ${
          open || active
            ? 'text-golddark dark:text-goldlight font-semibold'
            : 'text-stone dark:text-stone/90 hover:text-ink dark:hover:text-paper'
        }`}
        aria-haspopup="true"
        aria-expanded={open}
      >
        {label}
        <motion.span
          aria-hidden
          animate={{ rotate: open ? 180 : 0 }}
          transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
          className="inline-flex"
        >
          <ChevronDown className="w-3.5 h-3.5" />
        </motion.span>
      </button>
      <div
        className={`absolute left-0 top-full z-50 pt-2 ${open ? '' : 'hidden'}`}
        aria-hidden={!open}
      >
        <ul className="w-max min-w-64 rounded-md border hairline bg-paper p-2 shadow-xl dark:bg-ink">
          {items.map((item) => {
            const isActive = pathname === item.href;
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  tabIndex={open ? 0 : -1}
                  onClick={close}
                  className={`block rounded-sm px-3 py-2.5 text-sm whitespace-nowrap ${
                    isActive
                      ? 'bg-gold/15 text-golddark dark:text-goldlight font-semibold'
                      : 'text-ink dark:text-paper hover:bg-cream dark:hover:bg-white/10 hover:text-golddark dark:hover:text-goldlight'
                  }`}
                >
                  {item.label}
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}

function MobileAccordion({
  label,
  items,
  pathname,
  onNavigate,
}: {
  label: string;
  items: { label: string; href: string }[];
  pathname: string;
  onNavigate: () => void;
}) {
  const sectionActive = items.some((item) => pathname === item.href);
  const [open, setOpen] = useState(sectionActive);

  return (
    <div>
      <button
        type="button"
        aria-expanded={open}
        onClick={() => setOpen((value) => !value)}
        className={`${mobileRowClass} w-full justify-between ${mobileRowState(sectionActive)}`}
      >
        <span className="tracking-tight">{label}</span>
        <motion.span
          aria-hidden
          animate={{ rotate: open ? 180 : 0 }}
          transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
          className="inline-flex"
        >
          <ChevronDown className="w-3.5 h-3.5 text-stone/70" />
        </motion.span>
      </button>
      <div className={open ? '' : 'hidden'}>
        <ul className="flex flex-col gap-1 pt-1">
          {items.map((item) => {
            const isActive = pathname === item.href;
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  tabIndex={open ? 0 : -1}
                  onClick={onNavigate}
                  className={`${mobileRowClass} ${mobileRowState(isActive)}`}
                >
                  <span>{item.label}</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}
