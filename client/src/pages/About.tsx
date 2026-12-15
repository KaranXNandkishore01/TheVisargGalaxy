import { ArrowUpRight } from 'lucide-react';
import { MagneticButton } from '@/components/animations/MagneticButton';
import { Reveal } from '@/components/animations/Reveal';
import { PhilosophySection } from '@/components/sections/PhilosophySection';
import { ProcessSection } from '@/components/sections/ProcessSection';
import { StudioIntroSection } from '@/components/sections/StudioIntroSection';
import { usePageMeta } from '@/hooks/usePageMeta';

export default function About() {
  usePageMeta(
    'About — The Visarg Galaxy',
    'Learn about The Visarg Galaxy, our philosophy uniting creativity, strategy, design, engineering, and artificial intelligence.'
  );

  return (
    <div className="pt-28">
      <section className="mx-auto max-w-7xl px-5 pb-16 sm:px-8 lg:px-10">
        <Reveal>
          <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#06BBD9]">
            About The Studio
          </p>
          <h1 className="mt-4 max-w-4xl font-display text-4xl font-bold leading-[1.04] text-white sm:text-6xl">
            Creativity Without Limits.{' '}
            <span className="text-visarg-gradient">Engineering Without Compromise.</span>
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#A1A1AA] sm:text-lg">
            The Visarg Galaxy is a multidisciplinary creative design and technology studio
            built on a simple conviction: visual craft and technical intelligence belong
            in the same room from day one.
          </p>
          <div className="mt-8">
            <MagneticButton to="/contact" variant="primary">
              <span>Work With Us</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </MagneticButton>
          </div>
        </Reveal>
      </section>

      <StudioIntroSection />
      <PhilosophySection />
      <ProcessSection />
    </div>
  );
}
