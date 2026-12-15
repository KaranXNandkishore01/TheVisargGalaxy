import { ArrowLeft } from 'lucide-react';
import { MagneticButton } from '@/components/animations/MagneticButton';
import { Reveal } from '@/components/animations/Reveal';
import { usePageMeta } from '@/hooks/usePageMeta';

export default function NotFound() {
  usePageMeta(
    'Page Not Found — The Visarg Galaxy',
    'The requested page could not be found.'
  );

  return (
    <section className="mx-auto flex min-h-[75vh] max-w-3xl flex-col items-center justify-center px-5 py-32 text-center">
      <Reveal>
        <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#06BBD9]">
          404 / Signal Lost
        </p>
        <h1 className="mt-4 font-display text-4xl font-bold text-white sm:text-6xl">
          Coordinates Not Found.
        </h1>
        <p className="mt-4 max-w-md text-sm leading-relaxed text-[#A1A1AA] sm:text-base">
          The page you are looking for does not exist or may have moved to another orbit.
        </p>
        <div className="mt-8">
          <MagneticButton to="/" variant="primary">
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Return Home</span>
          </MagneticButton>
        </div>
      </Reveal>
    </section>
  );
}
