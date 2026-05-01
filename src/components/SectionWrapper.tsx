import { useRef, type ReactNode } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';

export function SectionWrapper({ children, index }: { children: ReactNode, index: number }) {
  const targetRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: targetRef,
    offset: ["end end", "end start"]
  });

  const scale = useTransform(scrollYProgress, [0, 1], [1, 0.97]);
  const opacity = useTransform(scrollYProgress, [0, 1], [1, 0.65]);
  const borderRadius = useTransform(scrollYProgress, [0, 1], ["0px", "20px"]);

  return (
    <motion.div
      ref={targetRef}
      className="sticky top-0 w-full"
      style={{ zIndex: index }}
    >
      <motion.div
        style={{
          scale,
          opacity,
          borderRadius,
          transformOrigin: "center top"
        }}
        className="w-full h-full overflow-hidden shadow-[0_4px_30px_rgba(0,0,0,0.08)]"
      >
        {children}
      </motion.div>
    </motion.div>
  );
}
