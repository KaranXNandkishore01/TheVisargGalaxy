export type ProjectCategory =
  | 'Brand Identity'
  | 'Digital Experiences'
  | 'Web Applications'
  | 'AI & Innovation';

export interface ProjectItem {
  id: string;
  slug: string;
  title: string;
  category: ProjectCategory;
  isDemo: boolean;
  year: string;
  shortDescription: string;
  overview: string;
  challenge: string;
  approach: string;
  architecture: string[];
  deliverables: string[];
  imageUrl?: string;
  visualTheme: {
    primary: string;
    secondary: string;
    pattern: 'orbital' | 'grid' | 'neural' | 'typographic';
  };
  aspect: 'wide' | 'tall' | 'square';
}

export interface ServicePillar {
  number: string;
  id: string;
  title: string;
  description: string;
  capabilities: string[];
  offerBadge?: string;
  pricingNote?: string;
  accentColor: string;
  visualType: 'brand' | 'ux' | 'engineering' | 'ai';
}

export type InsightCategory =
  | 'Design'
  | 'Technology'
  | 'AI'
  | 'Business'
  | 'Digital Innovation';

export interface InsightArticle {
  id: string;
  slug: string;
  title: string;
  category: InsightCategory;
  publishedAt: string;
  readingTime: string;
  excerpt: string;
  isDemo: boolean;
  authorNote: string;
  content: string[];
  visualAccent: string;
}

export interface ProcessStage {
  number: string;
  title: string;
  summary: string;
  focus: string[];
}

export interface InquiryFormValues {
  fullName: string;
  email: string;
  company: string;
  serviceRequired: string;
  budget: string;
  timeline: string;
  description: string;
  website?: string;
}

export interface InquiryApiResponse {
  success: boolean;
  message: string;
  data?: {
    referenceId: string;
    submittedAt: string;
  };
  errors?: Record<string, string[]>;
}
