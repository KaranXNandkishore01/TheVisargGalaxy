import type { ServicePillar } from '@/types';

export const SERVICE_PILLARS: ServicePillar[] = [
  {
    number: '01',
    id: 'brand-identity',
    title: 'Brand Identity & Visual Design',
    description:
      'We build distinctive visual identities that communicate purpose, create recognition, and establish meaningful connections.',
    capabilities: [
      'Brand strategy',
      'Logo design',
      'Visual identity systems',
      'Brand guidelines',
      'Typography systems',
      'Graphic design',
      'Print design',
      'Motion graphics',
      'Multimedia design',
    ],
    accentColor: '#087BFA',
    visualType: 'brand',
  },
  {
    number: '02',
    id: 'ui-ux',
    title: 'UI/UX & Digital Experiences',
    description:
      'We transform complex ideas into intuitive, visually engaging, and conversion-focused digital experiences.',
    capabilities: [
      'User research',
      'UX strategy',
      'Wireframing',
      'Interactive prototyping',
      'Design systems',
      'Responsive web design',
      'Product interface design',
      'Conversion optimization',
    ],
    accentColor: '#06BBD9',
    visualType: 'ux',
  },
  {
    number: '03',
    id: 'software-engineering',
    title: 'Full-Stack Web & Software Engineering',
    description:
      'We engineer scalable digital products and intelligent business systems built for real-world performance.',
    capabilities: [
      'Custom web applications',
      'MERN stack development',
      'Enterprise management systems',
      'ERP and ERM solutions',
      'Role-based dashboards',
      'API development',
      'Database architecture',
      'Business process automation',
    ],
    accentColor: '#087BFA',
    visualType: 'engineering',
  },
  {
    number: '04',
    id: 'generative-ai',
    title: 'Generative AI & Agentic Solutions',
    description:
      'We integrate intelligent technologies into business workflows to create smarter, faster, and more capable digital systems.',
    capabilities: [
      'LLM integration',
      'AI-powered applications',
      'RAG systems',
      'AI agents',
      'Intelligent automation',
      'AI-driven management systems',
      'Workflow orchestration',
      'Custom AI solutions',
    ],
    accentColor: '#06BBD9',
    visualType: 'ai',
  },
];
