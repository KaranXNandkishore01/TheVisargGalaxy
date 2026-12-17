import { motion, useScroll, useSpring, useTransform } from 'framer-motion';
import { useEffect, useRef, type ReactNode } from 'react';
import { useDeviceProfile } from '@/hooks/useDeviceProfile';
import {
  sharedPointerX,
  sharedPointerY,
  subscribeSharedPointer,
} from '@/lib/pointerMotion';

interface SpatialBlock3DProps {
  children: ReactNode;
  className?: string;
  tiltIntensity?: number;
  depthShift?: number;
}

/**
 * 3D spatial slab/block wrapper that adapts automatically across mobile, tablet,
 * and desktop using a single shared pointer listener for smooth 60fps performance.
 */
export function SpatialBlock3D({
  children,
  className = '',
  tiltIntensity = 3.5,
  depthShift = 18,
}: SpatialBlock3DProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { tier, isTouch, reducedMotion } = useDeviceProfile();

  const scaleFactor = (tier === 'mobile' || isTouch ? 0 : tier === 'tablet' ? 0.5 : 1) * 0.6;
  const effectiveTilt = tiltIntensity * scaleFactor;
  const effectiveShift = depthShift * scaleFactor;
  const canTrackPointer = scaleFactor > 0 && !reducedMotion;

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start 95%', 'end 10%'],
  });

  const scrollScale = useTransform(scrollYProgress, [0, 0.35, 0.75, 1], [0.95, 1, 1, 0.98]);
  const scrollRotateX = useTransform(scrollYProgress, [0, 0.35, 0.75, 1], [4, 0, 0, -3]);
  const scrollY = useTransform(scrollYProgress, [0, 0.35, 0.75, 1], [24, 0, 0, -14]);
  const scrollOpacity = useTransform(scrollYProgress, [0, 0.18, 0.85, 1], [0.5, 1, 1, 0.7]);

  const smoothX = useSpring(sharedPointerX, { stiffness: 120, damping: 24, mass: 0.3 });
  const smoothY = useSpring(sharedPointerY, { stiffness: 120, damping: 24, mass: 0.3 });

  const cursorRotateY = useTransform(smoothX, [0, 1], [-effectiveTilt, effectiveTilt]);
  const cursorRotateX = useTransform(smoothY, [0, 1], [effectiveTilt, -effectiveTilt]);
  const cursorX = useTransform(smoothX, [0, 1], [-effectiveShift, effectiveShift]);
  const cursorY = useTransform(smoothY, [0, 1], [-effectiveShift * 0.6, effectiveShift * 0.6]);

  useEffect(() => {
    if (!canTrackPointer) return;
    const sub = subscribeSharedPointer();
    return () => sub.unsubscribe();
  }, [canTrackPointer]);

  if (reducedMotion) {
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
