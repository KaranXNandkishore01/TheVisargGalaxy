import { motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion';
import { useEffect, useState } from 'react';

export function CustomCursor() {
  const shouldReduceMotion = useReducedMotion();
  const [enabled, setEnabled] = useState(false);
  const [isHoveringInteractive, setIsHoveringInteractive] = useState(false);

  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);

  const springX = useSpring(cursorX, { stiffness: 420, damping: 32, mass: 0.35 });
  const springY = useSpring(cursorY, { stiffness: 420, damping: 32, mass: 0.35 });

  useEffect(() => {
    if (shouldReduceMotion) return;
    const isFinePointer = window.matchMedia('(pointer: fine)').matches;
    if (!isFinePointer) return;

    setEnabled(true);

    const onMove = (e: MouseEvent) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
      const target = e.target as HTMLElement | null;
      const interactive = target?.closest('a, button, input, select, textarea, [role="button"]');
      setIsHoveringInteractive(Boolean(interactive));
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    return () => window.removeEventListener('mousemove', onMove);
  }, [cursorX, cursorY, shouldReduceMotion]);

  if (!enabled || shouldReduceMotion) return null;

  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-[90] hidden md:block"
      style={{
        x: springX,
        y: springY,
        translateX: '-50%',
        translateY: '-50%',
      }}
    >
      <motion.div
        animate={{
          width: isHoveringInteractive ? 40 : 18,
          height: isHoveringInteractive ? 40 : 18,
          borderColor: isHoveringInteractive ? 'rgba(6, 187, 217, 0.85)' : 'rgba(8, 123, 250, 0.55)',
          backgroundColor: isHoveringInteractive
            ? 'rgba(6, 187, 217, 0.08)'
            : 'rgba(8, 123, 250, 0.05)',
        }}
        transition={{ duration: 0.2 }}
        className="rounded-full border backdrop-blur-[1px]"
      />
    </motion.div>
  );
}
