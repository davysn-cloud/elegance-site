import { motion, useInView } from 'motion/react';
import { useRef, type ReactNode } from 'react';

interface AnimatedHeadingProps {
  subtitle: string;
  children: ReactNode;
  className?: string;
  subtitleClassName?: string;
  center?: boolean;
}

export function AnimatedHeading({
  subtitle,
  children,
  className = '',
  subtitleClassName = '',
  center = false,
}: AnimatedHeadingProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <div ref={ref} className={center ? 'text-center' : ''}>
      <motion.p
        initial={{ opacity: 0 }}
        animate={isInView ? { opacity: 1 } : {}}
        transition={{ duration: 0.6 }}
        className={`text-xs tracking-[0.2em] uppercase mb-4 text-[#b8956a] ${subtitleClassName}`}
      >
        {subtitle}
      </motion.p>
      <motion.h2
        initial={{ opacity: 0, y: 30, clipPath: 'inset(100% 0 0 0)' }}
        animate={
          isInView
            ? { opacity: 1, y: 0, clipPath: 'inset(0% 0 0 0)' }
            : {}
        }
        transition={{ duration: 0.8, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
        className={`font-serif text-4xl md:text-6xl ${className}`}
      >
        {children}
      </motion.h2>
    </div>
  );
}
