import { Reveal } from '@/components/animations/Reveal';
import { ContactSection } from '@/components/sections/ContactSection';
import { PortfolioSection } from '@/components/sections/PortfolioSection';
import { usePageMeta } from '@/hooks/usePageMeta';

export default function Portfolio() {
  usePageMeta(
    'Selected Work — The Visarg Galaxy',
    'Explore demo studio concepts across Brand Identity, Digital Experiences, Web Applications, and AI & Innovation.'
  );

  return (
    <div className="pt-28">
      <section className="mx-auto max-w-7xl px-5 pb-8 sm:px-8 lg:px-10">
        <Reveal>
          <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#06BBD9]">
            Portfolio &amp; Explorations
          </p>
          <h1 className="mt-4 max-w-4xl font-display text-4xl font-bold leading-[1.04] text-white sm:text-6xl">
            Ideas Transformed Into{' '}
            <span className="text-visarg-gradient">Digital Realities.</span>
          </h1>
        </Reveal>
      </section>
      <PortfolioSection />
      <ContactSection />
    </div>
  );
}
