'use client';

import { motion, Variants } from 'framer-motion';

interface TextAnimateProps {
  text: string;
  className?: string;
  el?: keyof React.JSX.IntrinsicElements;
  delay?: number;
}

export default function TextAnimate({
  text,
  className = '',
  el: Wrapper = 'h1',
  delay = 0,
}: TextAnimateProps) {
  const words = text.split(' ');

  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: (i = 1) => ({
      opacity: 1,
      transition: { staggerChildren: 0.08, delayChildren: delay * i },
    }),
  };

  const childVariants: Variants = {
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
    hidden: {
      opacity: 0,
      y: 20,
      filter: 'blur(8px)',
    },
  };

  return (
    <Wrapper className={className}>
      <motion.span
        variants={containerVariants}
        initial={false}
        animate="visible"
        whileInView="visible"
        viewport={{ once: true }}
        className="inline-block"
      >
        {words.map((word, index) => (
          <motion.span
            key={index}
            initial={false}
            variants={childVariants}
            className="inline-block mr-[0.25em] whitespace-nowrap"
          >
            {word}
          </motion.span>
        ))}
      </motion.span>
    </Wrapper>
  );
}
