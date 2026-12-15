import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';
import { useEffect, useRef, useState, type ReactNode } from 'react';

interface SpatialBlock3DProps {
  children: ReactNode;
  className?: string;
  tiltIntensity?: number;
  depthShift?: number;
}

/**
 * 3D spatial slab/block wrapper that continuously emerges along Z-depth with
 * the scroller and shifts/tilts subtly with the mouse cursor for a 3D exploration feel.
 */
export function SpatialBlock3D({
  children,
  className = '',
  tiltIntensity = 3.5,
  depthShift = 18,
}: SpatialBlock3DProps) {
  const ref = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const [canTrackPointer, setCanTrackPointer] = useState(false);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start 95%', 'end 10%'],
  });

  // Scroll-driven 3D emergence: comes forward toward the viewer as it enters center
  const scrollScale = useTransform(scrollYProgress, [0, 0.35, 0.75, 1], [0.94, 1, 1, 0.97]);
  const scrollRotateX = useTransform(scrollYProgress, [0, 0.35, 0.75, 1], [6, 0, 0, -4]);
  const scrollY = useTransform(scrollYProgress, [0, 0.35, 0.75, 1], [28, 0, 0, -18]);
  const scrollOpacity = useTransform(scrollYProgress, [0, 0.2, 0.85, 1], [0.45, 1, 1, 0.65]);

  // Cursor-driven 3D spatial tilt & drift
  const pointerX = useMotionValue(0.5);
  const pointerY = useMotionValue(0.5);
  const smoothX = useSpring(pointerX, { stiffness: 120, damping: 22 });
  const smoothY = useSpring(pointerY, { stiffness: 120, damping: 22 });

  const cursorRotateY = useTransform(smoothX, [0, 1], [-tiltIntensity, tiltIntensity]);
  const cursorRotateX = useTransform(smoothY, [0, 1], [tiltIntensity, -tiltIntensity]);
  const cursorX = useTransform(smoothX, [0, 1], [-depthShift, depthShift]);
  const cursorY = useTransform(smoothY, [0, 1], [-depthShift * 0.6, depthShift * 0.6]);

  useEffect(() => {
    if (shouldReduceMotion) return;
    const finePointer = window.matchMedia('(pointer: fine)').matches;
    if (!finePointer) return;
    setCanTrackPointer(true);

    const onPointerMove = (e: PointerEvent) => {
      pointerX.set(e.clientX / window.innerWidth);
      pointerY.set(e.clientY / window.innerHeight);
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    return () => window.removeEventListener('pointermove', onPointerMove);
  }, [pointerX, pointerY, shouldReduceMotion]);

  if (shouldReduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <div ref={ref} style={{ perspective: 1300 }} className={className}>
      <motion.div
        style={{
          scale: scrollScale,
          y: scrollY,
          opacity: scrollOpacity,
          rotateX: canTrackPointer ? cursorRotateX : scrollRotateX,
          rotateY: canTrackPointer ? cursorRotateY : 0,
          x: canTrackPointer ? cursorX : 0,
          translateY: canTrackPointer ? cursorY : 0,
          transformStyle: 'preserve-3d',
        }}
        className="will-change-transform"
      >
        {children}
      </motion.div>
    </div>
  );
}
