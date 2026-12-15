import type { InsightArticle } from '@/types';

export const INSIGHT_ARTICLES: InsightArticle[] = [
  {
    id: 'insight-design-engineering',
    slug: 'bridging-visual-craft-and-system-architecture',
    title: 'Bridging Visual Craftsmanship and System Architecture',
    category: 'Design',
    publishedAt: 'Demo Editorial',
    readingTime: '5 min read',
    isDemo: true,
    excerpt:
      'Why treating brand design and software engineering as separate phases creates friction—and how unified studio thinking elevates digital products.',
    authorNote: 'Sample Editorial Content — The Visarg Galaxy Studio Notes',
    visualAccent: '#087BFA',
    content: [
      'Great digital products rarely fail because of a single missing feature. More often, they lose clarity in the handoff between visual imagination and technical execution.',
      'When brand identity, interface design, and full-stack architecture are conceived together, typography informs component hierarchy, motion reinforces state transitions, and backend data models mirror the mental model of the user.',
      'At The Visarg Galaxy, we treat design and engineering as two expressions of the same problem-solving discipline. Every visual decision carries structural intent, and every line of production code respects the rhythm of the experience.',
    ],
  },
  {
    id: 'insight-agentic-workflows',
    slug: 'human-centered-agentic-workflows-in-practice',
    title: 'Designing Human-Centered Agentic Workflows',
    category: 'AI',
    publishedAt: 'Demo Editorial',
    readingTime: '6 min read',
    isDemo: true,
    excerpt:
      'Moving beyond chat boxes: how structured orchestration, retrieval-augmented generation, and clear user controls make AI systems dependable.',
    authorNote: 'Sample Editorial Content — The Visarg Galaxy AI Lab',
    visualAccent: '#06BBD9',
    content: [
      'Generative AI is most valuable when it disappears into purposeful workflows rather than demanding constant prompt engineering from the end user.',
      'By combining retrieval-augmented generation (RAG) with schema-validated tool execution and transparent human checkpoints, organizations can automate complex operational tasks while retaining full accountability.',
      'Our focus in AI engineering is reliability: predictable outputs, clean API boundaries, and interfaces that clearly communicate what the system knows and why.',
    ],
  },
  {
    id: 'insight-mern-enterprise',
    slug: 'modern-enterprise-systems-with-typescript-and-mern',
    title: 'Architecting Maintainable Enterprise Platforms on MERN',
    category: 'Technology',
    publishedAt: 'Demo Editorial',
    readingTime: '5 min read',
    isDemo: true,
    excerpt:
      'How strict TypeScript contracts, Zod validation, and modular Express architectures keep custom business software fast and adaptable.',
    authorNote: 'Sample Editorial Content — The Visarg Galaxy Engineering',
    visualAccent: '#6366F1',
    content: [
      'Custom enterprise systems—from ERPs to role-based operational portals—often outlive the initial assumptions they were built upon. Maintainability is therefore a first-order design requirement.',
      'Using TypeScript across both client and server, paired with runtime schema validation via Zod, eliminates an entire class of integration drift between API endpoints and UI forms.',
      'Clean separation of routes, controllers, services, and data models ensures that new capabilities, automation hooks, or AI modules can be introduced without destabilizing core operations.',
    ],
  },
  {
    id: 'insight-digital-innovation',
    slug: 'clarity-as-a-competitive-advantage',
    title: 'Clarity as a Competitive Advantage in Digital Innovation',
    category: 'Digital Innovation',
    publishedAt: 'Demo Editorial',
    readingTime: '4 min read',
    isDemo: true,
    excerpt:
      'In an era of noisy templates and generic automation, intentional art direction and thoughtful engineering remain unmistakable.',
    authorNote: 'Sample Editorial Content — The Visarg Galaxy Perspectives',
    visualAccent: '#06BBD9',
    content: [
      'Technology has made it easier than ever to ship generic software quickly. Yet speed without direction often produces experiences that feel interchangeable.',
      'Clarity—of brand voice, interface hierarchy, and technical purpose—is what turns a functional tool into a memorable digital universe.',
      'Whether launching a new venture or modernizing an established operation, investing in cohesive identity and disciplined engineering compounds over time.',
    ],
  },
];
