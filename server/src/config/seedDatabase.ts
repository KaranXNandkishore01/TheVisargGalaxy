import { BlogPost } from '../models/BlogPost.js';
import { Project } from '../models/Project.js';
import { ServiceOffer } from '../models/ServiceOffer.js';
import { TeamMember } from '../models/TeamMember.js';

const INITIAL_SERVICES = [
  {
    number: '01',
    slug: 'brand-identity',
    title: 'Brand Identity & Visual Design',
    description:
      'We build distinctive visual identities that communicate purpose, create recognition, and establish meaningful connections.',
    offerBadge: '',
    pricingNote: '',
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
    visualType: 'brand' as const,
    isActive: true,
  },
  {
    number: '02',
    slug: 'ui-ux',
    title: 'UI/UX & Digital Experiences',
    description:
      'We transform complex ideas into intuitive, visually engaging, and conversion-focused digital experiences.',
    offerBadge: '',
    pricingNote: '',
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
    visualType: 'ux' as const,
    isActive: true,
  },
  {
    number: '03',
    slug: 'software-engineering',
    title: 'Full-Stack Web & Software Engineering',
    description:
      'We engineer scalable digital products and intelligent business systems built for real-world performance.',
    offerBadge: '',
    pricingNote: '',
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
    visualType: 'engineering' as const,
    isActive: true,
  },
  {
    number: '04',
    slug: 'generative-ai',
    title: 'Generative AI & Agentic Solutions',
    description:
      'We integrate intelligent technologies into business workflows to create smarter, faster, and more capable digital systems.',
    offerBadge: '',
    pricingNote: '',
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
    visualType: 'ai' as const,
    isActive: true,
  },
];

const INITIAL_TEAM = [
  {
    name: 'Karan Prajapati',
    designation: 'Founder & CEO',
    thought:
      'At The Visarg Galaxy, we believe technology is most powerful when it carries human imagination at its core. Our vision is to unite visual craftsmanship, full-stack engineering, and applied AI so bold ideas become meaningful, scalable realities.',
    photoUrl: '/assets/ceo-karan.jpg',
    order: 1,
    isPublished: true,
  },
  {
    name: 'Palak Prajapati',
    designation: 'Sketch Artist',
    thought:
      'Every iconic brand and digital universe begins with a single line on paper. Through sketching and visual exploration, we capture raw emotion, proportion, and character before a single pixel or line of code is written.',
    photoUrl: '/assets/sketch-palak.png',
    order: 2,
    isPublished: true,
  },
  {
    name: 'Rohit Lovevanshi',
    designation: 'Core Team Head',
    thought:
      'Great vision demands disciplined execution. My focus is keeping our engineering, design, and delivery teams aligned—turning complex challenges into clean, dependable systems built to perform in the real world.',
    photoUrl: '/assets/core-rohit.png',
    order: 3,
    isPublished: true,
  },
];

const INITIAL_PROJECTS = [
  {
    slug: 'aetheris-visual-system',
    title: 'Aetheris Spatial Identity System',
    category: 'Brand Identity' as const,
    shortDescription:
      'An editorial brand architecture and kinetic typographic identity system designed for a deep-tech hardware research collective.',
    overview:
      'Demo Concept: Aetheris explores how precision geometric marks, strict grid typography, and restrained cyan-blue luminance can communicate complex scientific research without visual clutter.',
    challenge:
      'Establishing a cohesive visual language that scales seamlessly from microscopic hardware markings to large-scale architectural exhibition typography.',
    approach:
      'We constructed a modular typographic ratio, custom vector symbol geometry, and a dark-mode-first digital brand guideline system.',
    imageUrl: '',
    architecture: ['Brand Strategy', 'Geometric Symbol System', 'Editorial Typography', 'Motion Guidelines'],
    deliverables: ['Visual Identity System', 'Brand Guidelines', 'Typography Architecture', 'Motion Kit'],
    aspect: 'wide' as const,
    isPublished: true,
  },
  {
    slug: 'solstice-spatial-interface',
    title: 'Solstice Interactive Product Canvas',
    category: 'Digital Experiences' as const,
    shortDescription:
      'A multi-layered digital flagship experience and interactive design system built around tactile micro-interactions and editorial pacing.',
    overview:
      'Demo Concept: Solstice demonstrates how editorial storytelling and interactive product exploration can coexist inside a high-contrast, accessible web interface.',
    challenge:
      'Presenting dense technical product specifications in a way that feels effortless, atmospheric, and intuitive across desktop and mobile viewports.',
    approach:
      'Designed an asymmetrical layout system paired with progressive disclosure, keyboard-accessible interactive states, and purposeful Framer Motion transitions.',
    imageUrl: '',
    architecture: ['UX Architecture', 'Interactive Prototyping', 'Component Design System', 'Accessibility First'],
    deliverables: ['UX Strategy', 'Design System', 'Interactive Prototype', 'Responsive UI'],
    aspect: 'tall' as const,
    isPublished: true,
  },
  {
    slug: 'meridian-enterprise-core',
    title: 'Meridian Modular Operations Platform',
    category: 'Web Applications' as const,
    shortDescription:
      'A full-stack MERN enterprise management architecture featuring role-based dashboards, workflow automation, and structured API orchestration.',
    overview:
      'Demo Concept: Meridian illustrates our engineering approach to modern ERP and ERM systems—combining strict TypeScript contracts, clean MongoDB data modeling, and responsive operational interfaces.',
    challenge:
      'Replacing fragmented spreadsheets and legacy tools with a unified, role-aware operational workspace that remains fast and clear under complex data.',
    approach:
      'Architected a modular REST API layer with Zod validation, role-based access boundaries, and a dark-mode analytical UI focused on readability.',
    imageUrl: '',
    architecture: ['React + TypeScript', 'Express.js API', 'MongoDB + Mongoose', 'Role-Based Access'],
    deliverables: ['System Architecture', 'Full-Stack Web App', 'API Layer', 'Database Schema'],
    aspect: 'square' as const,
    isPublished: true,
  },
  {
    slug: 'vanguard-rag-orchestrator',
    title: 'Vanguard Agentic Knowledge Engine',
    category: 'AI & Innovation' as const,
    shortDescription:
      'A human-centered retrieval-augmented generation and multi-step agentic workflow interface for structured enterprise knowledge.',
    overview:
      'Demo Concept: Vanguard showcases how generative AI and retrieval-augmented generation (RAG) can be integrated into transparent, verifiable enterprise workflows.',
    challenge:
      'Designing an AI interface where users can trace reasoning steps, inspect retrieved context, and maintain human oversight over automated actions.',
    approach:
      'Combined structured LLM orchestration patterns with a clear node-based visual trace and strict schema validation at every boundary.',
    imageUrl: '',
    architecture: ['RAG Pipeline Design', 'Agentic Orchestration', 'LLM Integration', 'Human-in-the-Loop UI'],
    deliverables: ['AI Workflow Architecture', 'Interactive Interface', 'Prompt & Schema System', 'API Integration'],
    aspect: 'wide' as const,
    isPublished: true,
  },
];

const INITIAL_BLOGS = [
  {
    slug: 'bridging-visual-craft-and-system-architecture',
    title: 'Bridging Visual Craftsmanship and System Architecture',
    category: 'Design' as const,
    readingTime: '5 min read',
    coverImage: '',
    excerpt:
      'Why treating brand design and software engineering as separate phases creates friction—and how unified studio thinking elevates digital products.',
    content: [
      'Great digital products rarely fail because of a single missing feature. More often, they lose clarity in the handoff between visual imagination and technical execution.',
      'When brand identity, interface design, and full-stack architecture are conceived together, typography informs component hierarchy, motion reinforces state transitions, and backend data models mirror the mental model of the user.',
      'At The Visarg Galaxy, we treat design and engineering as two expressions of the same problem-solving discipline. Every visual decision carries structural intent, and every line of production code respects the rhythm of the experience.',
    ],
    authorNote: 'Sample Editorial Content — The Visarg Galaxy Studio Notes',
    isPublished: true,
  },
  {
    slug: 'human-centered-agentic-workflows-in-practice',
    title: 'Designing Human-Centered Agentic Workflows',
    category: 'AI' as const,
    readingTime: '6 min read',
    coverImage: '',
    excerpt:
      'Moving beyond chat boxes: how structured orchestration, retrieval-augmented generation, and clear user controls make AI systems dependable.',
    content: [
      'Generative AI is most valuable when it disappears into purposeful workflows rather than demanding constant prompt engineering from the end user.',
      'By combining retrieval-augmented generation (RAG) with schema-validated tool execution and transparent human checkpoints, organizations can automate complex operational tasks while retaining full accountability.',
      'Our focus in AI engineering is reliability: predictable outputs, clean API boundaries, and interfaces that clearly communicate what the system knows and why.',
    ],
    authorNote: 'Sample Editorial Content — The Visarg Galaxy AI Lab',
    isPublished: true,
  },
  {
    slug: 'modern-enterprise-systems-with-typescript-and-mern',
    title: 'Architecting Maintainable Enterprise Platforms on MERN',
    category: 'Technology' as const,
    readingTime: '5 min read',
    coverImage: '',
    excerpt:
      'How strict TypeScript contracts, Zod validation, and modular Express architectures keep custom business software fast and adaptable.',
    content: [
      'Custom enterprise systems—from ERPs to role-based operational portals—often outlive the initial assumptions they were built upon. Maintainability is therefore a first-order design requirement.',
      'Using TypeScript across both client and server, paired with runtime schema validation via Zod, eliminates an entire class of integration drift between API endpoints and UI forms.',
      'Clean separation of routes, controllers, services, and data models ensures that new capabilities, automation hooks, or AI modules can be introduced without destabilizing core operations.',
    ],
    authorNote: 'Sample Editorial Content — The Visarg Galaxy Engineering',
    isPublished: true,
  },
  {
    slug: 'clarity-as-a-competitive-advantage',
    title: 'Clarity as a Competitive Advantage in Digital Innovation',
    category: 'Digital Innovation' as const,
    readingTime: '4 min read',
    coverImage: '',
    excerpt:
      'In an era of noisy templates and generic automation, intentional art direction and thoughtful engineering remain unmistakable.',
    content: [
      'Technology has made it easier than ever to ship generic software quickly. Yet speed without direction often produces experiences that feel interchangeable.',
      'Clarity—of brand voice, interface hierarchy, and technical purpose—is what turns a functional tool into a memorable digital universe.',
      'Whether launching a new venture or modernizing an established operation, investing in cohesive identity and disciplined engineering compounds over time.',
    ],
    authorNote: 'Sample Editorial Content — The Visarg Galaxy Perspectives',
    isPublished: true,
  },
];

/**
 * Idempotently seeds initial studio collections when empty so the Management
 * Dashboard and public site start with synchronized MongoDB records.
 */
export async function seedInitialDatabase(): Promise<void> {
  try {
    const [serviceCount, teamCount, projectCount, blogCount] = await Promise.all([
      ServiceOffer.countDocuments(),
      TeamMember.countDocuments(),
      Project.countDocuments(),
      BlogPost.countDocuments(),
    ]);

    if (serviceCount === 0) {
      await ServiceOffer.insertMany(INITIAL_SERVICES);
      console.info('[Database] Seeded initial ServiceOffer records.');
    }

    if (teamCount === 0) {
      await TeamMember.insertMany(INITIAL_TEAM);
      console.info('[Database] Seeded initial TeamMember records.');
    }

    if (projectCount === 0) {
      await Project.insertMany(INITIAL_PROJECTS);
      console.info('[Database] Seeded initial Project records.');
    }

    if (blogCount === 0) {
      await BlogPost.insertMany(INITIAL_BLOGS);
      console.info('[Database] Seeded initial BlogPost records.');
    }
  } catch (error) {
    const msg = error instanceof Error ? error.message : 'Unknown error';
    console.warn(`[Database] Initial seed skipped: ${msg}`);
  }
}
