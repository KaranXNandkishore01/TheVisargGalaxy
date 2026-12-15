import { ContactSection } from '@/components/sections/ContactSection';
import { OrderSection } from '@/components/sections/OrderSection';
import { ProjectStatusBar } from '@/components/sections/ProjectStatusBar';
import { usePageMeta } from '@/hooks/usePageMeta';

export default function Contact() {
  usePageMeta(
    'Contact & Orders — The Visarg Galaxy',
    'Place a project order, track your Order ID status, or submit an inquiry to The Visarg Galaxy.'
  );

  return (
    <div className="pt-24">
      <ProjectStatusBar />
      <OrderSection />
      <ContactSection />
    </div>
  );
}
