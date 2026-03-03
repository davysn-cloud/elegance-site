import { useRef, type ReactNode } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';

export function SectionWrapper({ children, index }: { children: ReactNode, index: number }) {
  const targetRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: targetRef,
    offset: ["end end", "end start"]
  });

  const scale = useTransform(scrollYProgress, [0, 1], [1, 0.95]);
  const opacity = useTransform(scrollYProgress, [0, 1], [1, 0.5]);
  const y = useTransform(scrollYProgress, [0, 1], ["0vh", "4vh"]);
  const borderRadius = useTransform(scrollYProgress, [0, 1], ["0px", "24px"]);

  return (
    <motion.div 
      ref={targetRef}
      className="sticky bottom-0 w-full"
      style={{ zIndex: index }}
    >
      <motion.div 
        style={{ 
          scale, 
          opacity, 
          y, 
          borderRadius,
          transformOrigin: "center top" 
        }} 
        className="w-full h-full bg-[#f8f8f6] shadow-[0_-10px_40px_rgba(0,0,0,0.3)] overflow-hidden"
      >
        {children}
      </motion.div>
    </motion.div>
  );
}
