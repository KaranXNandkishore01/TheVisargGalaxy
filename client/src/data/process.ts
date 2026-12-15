import type { ProcessStage } from '@/types';

export const PROCESS_STAGES: ProcessStage[] = [
  {
    number: '01',
    title: 'Discover',
    summary: 'Understand the idea, business, users, and objectives.',
    focus: ['Stakeholder Alignment', 'User & Domain Research', 'Opportunity Mapping'],
  },
  {
    number: '02',
    title: 'Define',
    summary: 'Establish strategy, direction, structure, and technical architecture.',
    focus: ['Product & Brand Strategy', 'Information Architecture', 'System & Data Modeling'],
  },
  {
    number: '03',
    title: 'Design',
    summary: 'Create visual systems, interfaces, and experiences.',
    focus: ['Visual Identity Systems', 'UI/UX Prototyping', 'Motion & Interaction Design'],
  },
  {
    number: '04',
    title: 'Develop',
    summary: 'Build, integrate, test, and optimize the solution.',
    focus: ['Full-Stack Engineering', 'AI & Workflow Integration', 'Quality & Performance Testing'],
  },
  {
    number: '05',
    title: 'Deliver & Evolve',
    summary: 'Launch, measure, improve, and scale.',
    focus: ['Production Deployment', 'Observability & Iteration', 'Long-Term Scaling'],
  },
];
