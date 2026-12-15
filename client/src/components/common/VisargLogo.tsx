import { STUDIO_CONFIG } from '@/lib/env';

interface VisargLogoProps {
  variant?: 'nav' | 'footer';
  className?: string;
}

/**
 * Displays the official Visarg Galaxy logo untouched, preserving its exact
 * proportions, blue-to-cyan gradient symbol, and white wordmark.
 */
export function VisargLogo({ variant = 'nav', className = '' }: VisargLogoProps) {
  const sizeClasses =
    variant === 'nav'
      ? 'h-11 w-11 sm:h-12 sm:w-12'
      : 'h-20 w-20 sm:h-24 sm:w-24';

  return (
    <span
      className={`inline-flex items-center justify-center shrink-0 p-1 ${className}`}
    >
      <img
        src={STUDIO_CONFIG.logoPath}
        alt="The Visarg Galaxy"
        className={`${sizeClasses} object-contain select-none mix-blend-screen`}
        draggable={false}
      />
    </span>
  );
}
