import { motion, useReducedMotion } from 'framer-motion';
import type { ReactNode } from 'react';

interface RevealProps {
  children: ReactNode;
  delay?: number;
  duration?: number;
  yOffset?: number;
  className?: string;
}

/**
 * Depth-emergent scroll reveal: elements come forward out of Z-depth
 * with subtle scale and 3D perspective unfold as the user moves through the site.
 */
export function Reveal({
  children,
  delay = 0,
  duration = 0.55,
  yOffset = 22,
  className = '',
}: RevealProps) {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <div style={{ perspective: 1000 }} className={className}>
      <motion.div
        initial={{ opacity: 0, y: yOffset, scale: 0.97, rotateX: 3 }}
        whileInView={{ opacity: 1, y: 0, scale: 1, rotateX: 0 }}
        viewport={{ once: true, amount: 0.14 }}
        transition={{
          duration,
          delay,
          ease: [0.22, 1, 0.36, 1],
        }}
        className="will-change-transform"
      >
        {children}
      </motion.div>
    </div>
  );
}
