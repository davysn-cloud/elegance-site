import { motion } from 'motion/react';

interface MarqueeProps {
  text: string;
  speed?: number;
  reverse?: boolean;
}

export function Marquee({ text, speed = 30, reverse = false }: MarqueeProps) {
  const repeated = Array(4).fill(text).join('');

  return (
    <div className="overflow-hidden py-6 md:py-10 select-none pointer-events-none">
      <motion.div
        className="whitespace-nowrap font-serif text-6xl md:text-8xl text-black/[0.04]"
        animate={{ x: reverse ? ['0%', '-50%'] : ['-50%', '0%'] }}
        transition={{
          x: {
            duration: speed,
            ease: 'linear',
            repeat: Infinity,
          },
        }}
      >
        <span>{repeated}</span>
        <span>{repeated}</span>
      </motion.div>
    </div>
  );
}
