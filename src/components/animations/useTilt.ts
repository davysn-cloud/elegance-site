import { useMotionValue, useSpring, type MotionValue } from 'motion/react';
import { useCallback, type MouseEvent } from 'react';

interface UseTiltReturn {
  rotateX: MotionValue<number>;
  rotateY: MotionValue<number>;
  onMouseMove: (e: MouseEvent<HTMLElement>) => void;
  onMouseLeave: () => void;
  style: {
    rotateX: MotionValue<number>;
    rotateY: MotionValue<number>;
    transformPerspective: number;
  };
}

export function useTilt(maxDeg = 4): UseTiltReturn {
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const springConfig = { stiffness: 150, damping: 20 };
  const rotateX = useSpring(x, springConfig);
  const rotateY = useSpring(y, springConfig);

  const onMouseMove = useCallback(
    (e: MouseEvent<HTMLElement>) => {
      const rect = e.currentTarget.getBoundingClientRect();
      const px = (e.clientX - rect.left) / rect.width - 0.5;
      const py = (e.clientY - rect.top) / rect.height - 0.5;
      x.set(-py * maxDeg);
      y.set(px * maxDeg);
    },
    [x, y, maxDeg]
  );

  const onMouseLeave = useCallback(() => {
    x.set(0);
    y.set(0);
  }, [x, y]);

  return {
    rotateX,
    rotateY,
    onMouseMove,
    onMouseLeave,
    style: { rotateX, rotateY, transformPerspective: 800 },
  };
}
