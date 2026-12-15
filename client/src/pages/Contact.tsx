import { ContactSection } from '@/components/sections/ContactSection';
import { usePageMeta } from '@/hooks/usePageMeta';

export default function Contact() {
  usePageMeta(
    'Contact — The Visarg Galaxy',
    'Start a project inquiry with The Visarg Galaxy across brand identity, UI/UX, full-stack MERN software, or generative AI.'
  );

  return (
    <div className="pt-24">
      <ContactSection />
    </div>
  );
}
