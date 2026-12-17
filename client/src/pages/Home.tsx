import { AiInnovationSection } from '@/components/sections/AiInnovationSection';
import { ContactSection } from '@/components/sections/ContactSection';
import { HeroSection } from '@/components/sections/HeroSection';
import { InsightsSection } from '@/components/sections/InsightsSection';
import { PhilosophySection } from '@/components/sections/PhilosophySection';
import { PortfolioSection } from '@/components/sections/PortfolioSection';
import { ProcessSection } from '@/components/sections/ProcessSection';
import { ServicesSection } from '@/components/sections/ServicesSection';
import { ServicesPricingSection } from '@/components/sections/ServicesPricingSection';
import { StudioIntroSection } from '@/components/sections/StudioIntroSection';
import { usePageMeta } from '@/hooks/usePageMeta';

export default function Home() {
  usePageMeta(
    'The Visarg Galaxy — Where Visual Craftsmanship Meets Intelligent Engineering',
    'The Visarg Galaxy is a multidisciplinary creative design and technology studio uniting brand identity, digital experiences, full-stack MERN software, and generative AI.'
  );

  return (
    <>
      <HeroSection />
      <StudioIntroSection />
      <ServicesSection />
      <ServicesPricingSection />
      <PortfolioSection />
      <PhilosophySection />
      <ProcessSection />
      <AiInnovationSection />
      <InsightsSection />
      <ContactSection />
    </>
  );
}
