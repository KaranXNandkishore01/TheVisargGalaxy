import { useTheme } from '@/context/ThemeContext';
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
  const { theme } = useTheme();
  const sizeClasses =
    variant === 'nav'
      ? 'h-11 w-11 sm:h-12 sm:w-12'
      : 'h-20 w-20 sm:h-24 sm:w-24';

  return (
    <span
      className={`inline-flex shrink-0 items-center justify-center p-1 transition-all duration-300 ${
        theme === 'light'
          ? 'visarg-dark-preserve rounded-xl bg-[#050505] shadow-[0_4px_16px_rgba(8,123,250,0.22)]'
          : ''
      } ${className}`}
    >
      <img
        src={STUDIO_CONFIG.logoPath}
        alt="The Visarg Galaxy"
        className={`${sizeClasses} select-none object-contain mix-blend-screen`}
        draggable={false}
      />
    </span>
  );
}
