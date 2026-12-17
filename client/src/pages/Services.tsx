import { ArrowUpRight } from 'lucide-react';
import { MagneticButton } from '@/components/animations/MagneticButton';
import { Reveal } from '@/components/animations/Reveal';
import { AiInnovationSection } from '@/components/sections/AiInnovationSection';
import { ServicesPricingSection } from '@/components/sections/ServicesPricingSection';
import { ServicesSection } from '@/components/sections/ServicesSection';
import { usePageMeta } from '@/hooks/usePageMeta';

export default function Services() {
  usePageMeta(
    'Services — The Visarg Galaxy',
    'Explore our capabilities in Brand Identity, UI/UX Design, Full-Stack MERN Software Engineering, and Generative AI Solutions.'
  );

  return (
    <div className="pt-28">
      <section className="mx-auto max-w-7xl px-5 pb-16 sm:px-8 lg:px-10">
        <Reveal>
          <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#06BBD9]">
            Capabilities &amp; Craft
          </p>
          <h1 className="mt-4 max-w-4xl font-display text-4xl font-bold leading-[1.04] text-white sm:text-6xl">
            Integrated Design, Software &amp;{' '}
            <span className="text-visarg-gradient">Intelligent Systems.</span>
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#A1A1AA] sm:text-lg">
            Whether you need a foundational brand identity, a conversion-focused digital
            product, a custom MERN enterprise platform, or an agentic AI workflow, we
            deliver cohesive solutions built for longevity.
          </p>
          <div className="mt-8">
            <MagneticButton to="/contact#contact" variant="primary">
              <span>Start a Conversation</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </MagneticButton>
          </div>
        </Reveal>
      </section>

      <ServicesSection />
      <ServicesPricingSection />
      <AiInnovationSection />
    </div>
  );
}
