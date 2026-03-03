import { useRef, type ReactNode } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';

interface ScrollParagraphProps {
  children: ReactNode;
  className?: string;
}

export function ScrollParagraph({ children, className = '' }: ScrollParagraphProps) {
  const ref = useRef<HTMLParagraphElement>(null);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start 0.9', 'start 0.4'],
  });

  const opacity = useTransform(scrollYProgress, [0, 1], [0.15, 1]);

  return (
    <motion.p ref={ref} style={{ opacity }} className={className}>
      {children}
    </motion.p>
  );
}
