'use client';

import { motion } from 'framer-motion';

export default function HeroHeadline() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.08, delayChildren: 0.1 },
    },
  };

  const wordVariants = {
    hidden: { opacity: 0, y: 20, filter: 'blur(8px)' },
    visible: {
      opacity: 1,
      y: 0,
      filter: 'blur(0px)',
      transition: {
        type: 'spring' as const,
        damping: 18,
        stiffness: 120,
      },
    },
  };

  return (
    <motion.h1
      variants={containerVariants}
      initial={false}
      animate="visible"
      className="font-serif text-4xl sm:text-5xl lg:text-[4rem] leading-[1.04] font-semibold text-ink dark:text-paper tracking-tight"
    >
      <motion.span initial={false} variants={wordVariants} className="inline-block mr-[0.25em]">
        Every
      </motion.span>
      <motion.span initial={false} variants={wordVariants} className="inline-block mr-[0.25em]">
        dollar
      </motion.span>
      <br className="hidden sm:block" />
      <motion.span initial={false} variants={wordVariants} className="inline-block mr-[0.25em]">
        you&apos;ve
      </motion.span>
      <motion.span initial={false} variants={wordVariants} className="inline-block mr-[0.25em]">
        earned,
      </motion.span>
      <motion.span
        initial={false}
        variants={wordVariants}
        className="inline-block italic font-medium text-golddark dark:text-goldlight"
      >
        collected.
      </motion.span>
    </motion.h1>
  );
}
