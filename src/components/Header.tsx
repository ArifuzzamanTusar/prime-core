'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence, Variants } from 'framer-motion';
import { Menu, X, ArrowRight, ShieldCheck, ChevronRight } from 'lucide-react';
import ThemeToggle from '@/components/ThemeToggle';

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 8) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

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

  const navItems = [
    { label: 'Services', href: '/services' },
    { label: 'Why PrimeCore', href: '/#why' },
    { label: 'Results', href: '/results' },
    { label: 'About', href: '/about' },
    { label: 'Contact', href: '/contact' },
  ];

  const menuContainerVariants: Variants = {
    closed: {
      opacity: 0,
      height: 0,
      transition: {
        staggerChildren: 0.04,
        staggerDirection: -1,
        when: 'afterChildren' as const,
        duration: 0.2,
      },
    },
    open: {
      opacity: 1,
      height: 'auto',
      transition: {
        staggerChildren: 0.06,
        delayChildren: 0.08,
        ease: 'easeOut' as const,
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
      <div className="max-w-7xl mx-auto px-6 lg:px-10 h-20 flex items-center justify-between">
        {/* Brand Logo */}
        <Link href="/" className="flex items-baseline gap-1 group shrink-0">
          <motion.span
            whileHover={{ scale: 1.02 }}
            className="font-serif text-2xl font-bold tracking-tight text-ink dark:text-paper group-hover:text-golddark transition-colors"
          >
            PrimeCore
          </motion.span>
          <span className="text-goldlight text-2xl leading-none font-bold">.</span>
          <span className="hidden sm:inline font-mono text-[10px] uppercase tracking-[0.2em] text-stone dark:text-stone/80 ml-2 pt-1">
            Medical Billing
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav
          className="hidden xl:flex items-center gap-8 font-medium text-sm text-ink dark:text-paper"
          aria-label="Main Navigation"
        >
          {navItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.label}
                href={item.href}
                className={`transition-colors relative py-1 ${
                  isActive
                    ? 'text-golddark dark:text-goldlight font-semibold'
                    : 'text-stone dark:text-stone/90 hover:text-ink dark:hover:text-paper'
                }`}
              >
                {item.label}
                {isActive && (
                  <motion.span
                    layoutId="activeNavIndicator"
                    className="absolute bottom-0 left-0 right-0 h-0.5 bg-gold rounded-full"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Header Right Actions */}
        <div className="flex items-center gap-3">
          {/* Dark / Light Theme Toggle */}
          <ThemeToggle />

          <Link
            href="/contact"
            className="hidden sm:inline-flex items-center gap-2 px-5 py-2.5 sm:px-6 sm:py-3 rounded-sm text-xs font-bold uppercase tracking-wider btn-gold shrink-0"
          >
            <span>Get a Free Revenue Analysis</span>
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
                  exit={{ rotate: -90, opacity: 0 }}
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
            className="xl:hidden overflow-hidden bg-paper/98 dark:bg-ink/98 backdrop-blur-xl border-t hairline shadow-2xl"
          >
            <div className="px-6 py-6 flex flex-col gap-2 font-medium max-h-[calc(100vh-80px)] overflow-y-auto">
              {navItems.map((item) => {
                const isActive = pathname === item.href;
                return (
                  <motion.div key={item.label} variants={menuItemVariants}>
                    <Link
                      href={item.href}
                      onClick={() => setMobileMenuOpen(false)}
                      className={`text-base py-3 px-4 rounded-md flex items-center justify-between transition-all ${
                        isActive
                          ? 'bg-gold/15 text-golddark dark:text-goldlight font-semibold border-l-4 border-gold'
                          : 'text-ink dark:text-paper hover:bg-cream dark:hover:bg-white/10'
                      }`}
                    >
                      <span className="tracking-tight">{item.label}</span>
                      <ChevronRight
                        className={`w-4 h-4 ${
                          isActive ? 'text-golddark dark:text-goldlight' : 'text-stone/60'
                        }`}
                      />
                    </Link>
                  </motion.div>
                );
              })}

              <motion.div variants={menuItemVariants} className="pt-4 border-t hairline mt-2">
                <Link
                  href="/contact"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center justify-center gap-2 px-5 py-3.5 rounded-sm text-xs font-bold uppercase tracking-wider btn-gold shadow-md"
                >
                  <span>Get a Free Revenue Analysis</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <div className="mt-4 flex items-center justify-center gap-2 text-[11px] font-mono text-stone dark:text-stone/80">
                  <ShieldCheck className="w-3.5 h-3.5 text-goldlight" />
                  <span>HIPAA Compliant &bull; AAPC Certified</span>
                </div>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
