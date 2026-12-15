import type { ProjectItem } from '@/types';

export const PROJECTS: ProjectItem[] = [
  {
    id: 'proj-kinetix-identity',
    slug: 'aetheris-visual-system',
    title: 'Aetheris Spatial Identity System',
    category: 'Brand Identity',
    isDemo: true,
    year: 'Concept',
    shortDescription:
      'An editorial brand architecture and kinetic typographic identity system designed for a deep-tech hardware research collective.',
    overview:
      'Demo Concept: Aetheris explores how precision geometric marks, strict grid typography, and restrained cyan-blue luminance can communicate complex scientific research without visual clutter.',
    challenge:
      'Establishing a cohesive visual language that scales seamlessly from microscopic hardware markings to large-scale architectural exhibition typography.',
    approach:
      'We constructed a modular typographic ratio, custom vector symbol geometry, and a dark-mode-first digital brand guideline system.',
    architecture: ['Brand Strategy', 'Geometric Symbol System', 'Editorial Typography', 'Motion Guidelines'],
    deliverables: ['Visual Identity System', 'Brand Guidelines', 'Typography Architecture', 'Motion Kit'],
    visualTheme: {
      primary: '#087BFA',
      secondary: '#06BBD9',
      pattern: 'typographic',
    },
    aspect: 'wide',
  },
  {
    id: 'proj-lumina-ux',
    slug: 'solstice-spatial-interface',
    title: 'Solstice Interactive Product Canvas',
    category: 'Digital Experiences',
    isDemo: true,
    year: 'Concept',
    shortDescription:
      'A multi-layered digital flagship experience and interactive design system built around tactile micro-interactions and editorial pacing.',
    overview:
      'Demo Concept: Solstice demonstrates how editorial storytelling and interactive product exploration can coexist inside a high-contrast, accessible web interface.',
    challenge:
      'Presenting dense technical product specifications in a way that feels effortless, atmospheric, and intuitive across desktop and mobile viewports.',
    approach:
      'Designed an asymmetrical layout system paired with progressive disclosure, keyboard-accessible interactive states, and purposeful Framer Motion transitions.',
    architecture: ['UX Architecture', 'Interactive Prototyping', 'Component Design System', 'Accessibility First'],
    deliverables: ['UX Strategy', 'Design System', 'Interactive Prototype', 'Responsive UI'],
    visualTheme: {
      primary: '#06BBD9',
      secondary: '#6366F1',
      pattern: 'orbital',
    },
    aspect: 'tall',
  },
  {
    id: 'proj-nexus-erp',
    slug: 'meridian-enterprise-core',
    title: 'Meridian Modular Operations Platform',
    category: 'Web Applications',
    isDemo: true,
    year: 'Concept',
    shortDescription:
      'A full-stack MERN enterprise management architecture featuring role-based dashboards, workflow automation, and structured API orchestration.',
    overview:
      'Demo Concept: Meridian illustrates our engineering approach to modern ERP and ERM systems—combining strict TypeScript contracts, clean MongoDB data modeling, and responsive operational interfaces.',
    challenge:
      'Replacing fragmented spreadsheets and legacy tools with a unified, role-aware operational workspace that remains fast and clear under complex data.',
    approach:
      'Architected a modular REST API layer with Zod validation, role-based access boundaries, and a dark-mode analytical UI focused on readability.',
    architecture: ['React + TypeScript', 'Express.js API', 'MongoDB + Mongoose', 'Role-Based Access'],
    deliverables: ['System Architecture', 'Full-Stack Web App', 'API Layer', 'Database Schema'],
    visualTheme: {
      primary: '#087BFA',
      secondary: '#080D1B',
      pattern: 'grid',
    },
    aspect: 'square',
  },
  {
    id: 'proj-synapse-ai',
    slug: 'vanguard-rag-orchestrator',
    title: 'Vanguard Agentic Knowledge Engine',
    category: 'AI & Innovation',
    isDemo: true,
    year: 'Concept',
    shortDescription:
      'A human-centered retrieval-augmented generation and multi-step agentic workflow interface for structured enterprise knowledge.',
    overview:
      'Demo Concept: Vanguard showcases how generative AI and retrieval-augmented generation (RAG) can be integrated into transparent, verifiable enterprise workflows.',
    challenge:
      'Designing an AI interface where users can trace reasoning steps, inspect retrieved context, and maintain human oversight over automated actions.',
    approach:
      'Combined structured LLM orchestration patterns with a clear node-based visual trace and strict schema validation at every boundary.',
    architecture: ['RAG Pipeline Design', 'Agentic Orchestration', 'LLM Integration', 'Human-in-the-Loop UI'],
    deliverables: ['AI Workflow Architecture', 'Interactive Interface', 'Prompt & Schema System', 'API Integration'],
    visualTheme: {
      primary: '#06BBD9',
      secondary: '#087BFA',
      pattern: 'neural',
    },
    aspect: 'wide',
  },
];
