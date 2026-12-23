import { motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';

export function CustomCursor() {
  const shouldReduceMotion = useReducedMotion();
  const [enabled, setEnabled] = useState(false);
  const [isHoveringInteractive, setIsHoveringInteractive] = useState(false);
  const lastHoverRef = useRef(false);

  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);

  const springX = useSpring(cursorX, { stiffness: 460, damping: 40, mass: 0.3 });
  const springY = useSpring(cursorY, { stiffness: 460, damping: 40, mass: 0.3 });

  useEffect(() => {
    if (shouldReduceMotion) return;
    const isFinePointer = window.matchMedia('(pointer: fine)').matches;
    if (!isFinePointer) return;

    setEnabled(true);

    const onMove = (e: MouseEvent) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
      const target = e.target as HTMLElement | null;
      const hovering = Boolean(
        target?.closest('a, button, input, select, textarea, [role="button"]')
      );
      if (hovering !== lastHoverRef.current) {
        lastHoverRef.current = hovering;
        setIsHoveringInteractive(hovering);
      }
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
          scale: isHoveringInteractive ? 2.1 : 1,
          borderColor: isHoveringInteractive ? 'rgba(6, 187, 217, 0.85)' : 'rgba(8, 123, 250, 0.55)',
          backgroundColor: isHoveringInteractive
            ? 'rgba(6, 187, 217, 0.08)'
            : 'rgba(8, 123, 250, 0.05)',
        }}
        transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
        className="h-[18px] w-[18px] rounded-full border will-change-transform"
      />
    </motion.div>
  );
}
