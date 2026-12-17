import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from 'framer-motion';
import { useEffect, useRef, useState, type ReactNode } from 'react';

interface Tilt3DCardProps {
  children: ReactNode;
  className?: string;
  maxTilt?: number;
  glowColor?: string;
}

/**
 * Interactive 3D perspective tilt container with a subtle cursor-following
 * specular spotlight. Automatically disables tilt on touch devices and when
 * prefers-reduced-motion is active.
 */
export function Tilt3DCard({
  children,
  className = '',
  maxTilt = 8,
  glowColor = 'rgba(6, 187, 217, 0.16)',
}: Tilt3DCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const [canTilt, setCanTilt] = useState(false);

  const mouseX = useMotionValue(0.5);
  const mouseY = useMotionValue(0.5);

  const smoothX = useSpring(mouseX, { stiffness: 220, damping: 24, mass: 0.4 });
  const smoothY = useSpring(mouseY, { stiffness: 220, damping: 24, mass: 0.4 });

  const effectiveMaxTilt = maxTilt * 0.6;
  const rotateX = useTransform(smoothY, [0, 1], [effectiveMaxTilt, -effectiveMaxTilt]);
  const rotateY = useTransform(smoothX, [0, 1], [-effectiveMaxTilt, effectiveMaxTilt]);

  const spotlightX = useTransform(smoothX, [0, 1], ['0%', '100%']);
  const spotlightY = useTransform(smoothY, [0, 1], ['0%', '100%']);
  const spotlightBackground = useMotionTemplate`radial-gradient(420px circle at ${spotlightX} ${spotlightY}, ${glowColor}, transparent 65%)`;

  useEffect(() => {
    if (shouldReduceMotion) return;
    const finePointer = window.matchMedia('(pointer: fine)').matches;
    setCanTilt(finePointer);
  }, [shouldReduceMotion]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!canTilt || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    mouseX.set(Math.min(Math.max(x, 0), 1));
    mouseY.set(Math.min(Math.max(y, 0), 1));
  };

  const handleMouseLeave = () => {
    mouseX.set(0.5);
    mouseY.set(0.5);
  };

  if (!canTilt || shouldReduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <div style={{ perspective: 1100 }} className="h-full">
      <motion.div
        ref={ref}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{
          rotateX,
          rotateY,
          transformStyle: 'preserve-3d',
        }}
        whileHover={{ scale: 1.012 }}
        transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
        className={`relative h-full will-change-transform ${className}`}
      >
        <motion.div
          aria-hidden="true"
          style={{ background: spotlightBackground }}
          className="pointer-events-none absolute inset-0 z-10 rounded-[inherit] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        />
        {children}
      </motion.div>
    </div>
  );
}
