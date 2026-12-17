export interface CreativeServicePrice {
  id: string;
  name: string;
  startingPrice: string;
  description: string;
  iconName:
    | 'sparkles'
    | 'palette'
    | 'layout'
    | 'package'
    | 'pen'
    | 'share'
    | 'globe';
  mappedCategory:
    | 'Brand Identity & Visual Design'
    | 'UI/UX & Digital Experiences'
    | 'Full-Stack Web & Software Engineering'
    | 'Generative AI & Agentic Solutions'
    | 'Multi-Disciplinary Studio Partnership';
}

export interface SoftwareOfferTier {
  offerNumber: string;
  id: string;
  title: string;
  startingPrice: string;
  annualMaintenance: string;
  featured?: boolean;
  features: string[];
  mappedCategory:
    | 'Full-Stack Web & Software Engineering'
    | 'Generative AI & Agentic Solutions';
}

export interface AdditionalServiceItem {
  id: string;
  name: string;
  price: string;
  mappedCategory:
    | 'UI/UX & Digital Experiences'
    | 'Full-Stack Web & Software Engineering';
}

export const CREATIVE_PRICING_SERVICES: CreativeServicePrice[] = [
  {
    id: 'logo-design',
    name: 'Logo Design',
    startingPrice: '₹4,999',
    description:
      'Distinctive brand marks and geometric symbols engineered for instant recognition across digital and print.',
    iconName: 'sparkles',
    mappedCategory: 'Brand Identity & Visual Design',
  },
  {
    id: 'graphic-design',
    name: 'Graphic Design',
    startingPrice: '₹1,499',
    description:
      'Intentional visual collateral, campaign creatives, and marketing assets crafted with editorial precision.',
    iconName: 'palette',
    mappedCategory: 'Brand Identity & Visual Design',
  },
  {
    id: 'product-design-ui-ux',
    name: 'Product Design (UI/UX)',
    startingPrice: '₹12,999',
    description:
      'Research-backed user flows, wireframes, design systems, and high-craft product interfaces.',
    iconName: 'layout',
    mappedCategory: 'UI/UX & Digital Experiences',
  },
  {
    id: 'packaging-design',
    name: 'Packaging Design',
    startingPrice: '₹7,999',
    description:
      'Tactile, shelf-ready packaging systems that translate brand story into memorable physical unboxing.',
    iconName: 'package',
    mappedCategory: 'Brand Identity & Visual Design',
  },
  {
    id: 'vector-illustration',
    name: 'Vector Design & Illustration',
    startingPrice: '₹2,499',
    description:
      'Scalable custom vector artwork, icon sets, and brand illustrations built for crisp rendering at any size.',
    iconName: 'pen',
    mappedCategory: 'Brand Identity & Visual Design',
  },
  {
    id: 'social-media-identity',
    name: 'Social Media Brand Identity & Theme Design',
    startingPrice: '₹9,999',
    description:
      'Cohesive visual grid systems, reusable templates, and launch themes for consistent social presence.',
    iconName: 'share',
    mappedCategory: 'Brand Identity & Visual Design',
  },
  {
    id: 'website-design-ui-ux',
    name: 'Website Design (UI/UX)',
    startingPrice: '₹14,999',
    description:
      'Responsive, conversion-focused web experiences tailored to communicate brand authority and clarity.',
    iconName: 'globe',
    mappedCategory: 'UI/UX & Digital Experiences',
  },
];

export const SOFTWARE_OFFERS: SoftwareOfferTier[] = [
  {
    offerNumber: 'Offer 01',
    id: 'ai-powered-systems',
    title: 'AI-Powered Systems',
    startingPrice: '₹1,49,999',
    annualMaintenance: '₹29,999/year onwards',
    featured: true,
    features: [
      'AI-powered chatbots and virtual assistants',
      'Intelligent document processing',
      'AI-based analytics and reporting',
      'Business workflow automation',
      'API and third-party integrations',
      'Custom AI dashboards',
    ],
    mappedCategory: 'Generative AI & Agentic Solutions',
  },
  {
    offerNumber: 'Offer 02',
    id: 'enterprise-management-software',
    title: 'Enterprise Management Software',
    startingPrice: '₹2,49,999',
    annualMaintenance: '₹49,999/year onwards',
    features: [
      'Enterprise Resource Planning (ERP)',
      'Customer Relationship Management (CRM)',
      'HR and employee management',
      'Inventory and resource management',
      'Finance and operational dashboards',
      'Role-based access management',
      'Business analytics and reporting',
    ],
    mappedCategory: 'Full-Stack Web & Software Engineering',
  },
  {
    offerNumber: 'Offer 03',
    id: 'business-retail-software',
    title: 'Business & Retail Software',
    startingPrice: '₹74,999',
    annualMaintenance: '₹14,999/year onwards',
    features: [
      'Point of Sale (POS) systems',
      'Billing and invoice management',
      'Inventory and stock management',
      'Customer and supplier management',
      'Sales and purchase reporting',
      'Multi-user business dashboard',
    ],
    mappedCategory: 'Full-Stack Web & Software Engineering',
  },
];

export const MAINTENANCE_INCLUDED: string[] = [
  'Technical support',
  'Bug fixes',
  'Security updates',
  'Database monitoring',
  'Basic performance optimisation',
  'Minor improvements within the agreed scope',
  'Deployment and application health checks',
];

export const ADDITIONAL_SERVICES: AdditionalServiceItem[] = [
  {
    id: 'domain-hosting',
    name: 'Domain & Hosting Setup',
    price: '₹2,999 onwards',
    mappedCategory: 'Full-Stack Web & Software Engineering',
  },
  {
    id: 'seo-setup',
    name: 'Website SEO Setup',
    price: '₹4,999 onwards',
    mappedCategory: 'UI/UX & Digital Experiences',
  },
  {
    id: 'payment-gateway',
    name: 'Payment Gateway Integration',
    price: '₹4,999 onwards',
    mappedCategory: 'Full-Stack Web & Software Engineering',
  },
  {
    id: 'third-party-api',
    name: 'Third-party API Integration',
    price: '₹5,999 onwards',
    mappedCategory: 'Full-Stack Web & Software Engineering',
  },
  {
    id: 'admin-dashboard',
    name: 'Admin Dashboard',
    price: '₹9,999 onwards',
    mappedCategory: 'Full-Stack Web & Software Engineering',
  },
  {
    id: 'additional-page',
    name: 'Additional Website Page',
    price: '₹1,499 onwards',
    mappedCategory: 'UI/UX & Digital Experiences',
  },
  {
    id: 'data-migration',
    name: 'Software Data Migration',
    price: '₹7,999 onwards',
    mappedCategory: 'Full-Stack Web & Software Engineering',
  },
];

export const PRICING_CONDITIONS = {
  primaryNotice:
    'All prices are indicative starting prices in INR. Final quotations depend on project scope, technical requirements, complexity and deliverables. GST, hosting, domain, third-party subscriptions and external service charges are additional where applicable.',
  points: [
    'Custom enterprise solutions are quoted after requirement analysis.',
    'Development timelines are confirmed after project discussion.',
    'Maintenance plans are subject to a mutually agreed service agreement.',
  ],
} as const;
