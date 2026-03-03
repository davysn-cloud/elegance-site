import { useRef, type RefObject } from 'react';
import { useScroll, useTransform, type MotionValue } from 'motion/react';

interface UseParallaxReturn {
  ref: RefObject<HTMLDivElement | null>;
  y: MotionValue<string>;
}

export function useParallax(speed = 0.15): UseParallaxReturn {
  const ref = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });

  const y = useTransform(scrollYProgress, [0, 1], [
    `${-speed * 100}%`,
    `${speed * 100}%`,
  ]);

  return { ref, y };
}
