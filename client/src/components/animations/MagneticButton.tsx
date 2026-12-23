import { motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion';
import { useRef, type ReactNode } from 'react';
import { Link } from 'react-router-dom';

interface MagneticButtonProps {
  children: ReactNode;
  to?: string;
  href?: string;
  onClick?: () => void;
  variant?: 'primary' | 'secondary' | 'ghost';
  className?: string;
  type?: 'button' | 'submit' | 'reset';
  disabled?: boolean;
  ariaLabel?: string;
}

export function MagneticButton({
  children,
  to,
  href,
  onClick,
  variant = 'primary',
  className = '',
  type = 'button',
  disabled = false,
  ariaLabel,
}: MagneticButtonProps) {
  const ref = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const springX = useSpring(rawX, { stiffness: 260, damping: 36, mass: 0.35 });
  const springY = useSpring(rawY, { stiffness: 260, damping: 36, mass: 0.35 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (shouldReduceMotion || disabled || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const x = (e.clientX - (rect.left + rect.width / 2)) * 0.08;
    const y = (e.clientY - (rect.top + rect.height / 2)) * 0.08;
    rawX.set(x);
    rawY.set(y);
  };

  const handleMouseLeave = () => {
    rawX.set(0);
    rawY.set(0);
  };

  const variantStyles = {
    primary:
      'bg-visarg-gradient text-white shadow-[0_0_24px_rgba(8,123,250,0.28)] hover:shadow-[0_0_32px_rgba(6,187,217,0.42)]',
    secondary:
      'border border-white/15 bg-white/[0.03] text-white hover:border-[#06BBD9]/60 hover:bg-white/[0.06]',
    ghost:
      'text-white/85 hover:text-white border border-transparent hover:border-white/15',
  }[variant];

  const baseStyles = `inline-flex items-center justify-center gap-2.5 rounded-full px-6 py-3.5 text-sm font-medium tracking-wide transition-[background-color,border-color,color,box-shadow] duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#06BBD9] disabled:opacity-50 disabled:cursor-not-allowed ${variantStyles} ${className}`;

  const content = (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={shouldReduceMotion ? undefined : { x: springX, y: springY }}
      className="inline-block"
    >
      {to ? (
        <Link to={to} className={baseStyles} aria-label={ariaLabel} onClick={onClick}>
          {children}
        </Link>
      ) : href ? (
        <a href={href} className={baseStyles} aria-label={ariaLabel} onClick={onClick}>
          {children}
        </a>
      ) : (
        <button
          type={type}
          onClick={onClick}
          disabled={disabled}
          className={baseStyles}
          aria-label={ariaLabel}
        >
          {children}
        </button>
      )}
    </motion.div>
  );

  return content;
}
