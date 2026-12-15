import { z } from 'zod';

export const SERVICE_OPTIONS = [
  'Brand Identity & Visual Design',
  'UI/UX & Digital Experiences',
  'Full-Stack Web & Software Engineering',
  'Generative AI & Agentic Solutions',
  'Multi-Disciplinary Studio Partnership',
] as const;

export const BUDGET_OPTIONS = [
  'Under $5,000',
  '$5,000 – $15,000',
  '$15,000 – $35,000',
  '$35,000+',
  'To Be Discussed',
] as const;

export const TIMELINE_OPTIONS = [
  'Immediate (2–4 Weeks)',
  '1–2 Months',
  '3–6 Months',
  'Flexible / Ongoing',
] as const;

export const inquirySchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(2, 'Full name must be at least 2 characters.')
    .max(120, 'Full name cannot exceed 120 characters.'),
  email: z
    .string()
    .trim()
    .email('Please provide a valid email address.')
    .max(160, 'Email cannot exceed 160 characters.')
    .toLowerCase(),
  company: z
    .string()
    .trim()
    .max(140, 'Company name cannot exceed 140 characters.')
    .optional()
    .default(''),
  serviceRequired: z.enum(SERVICE_OPTIONS, {
    errorMap: () => ({ message: 'Please select a valid service category.' }),
  }),
  budget: z.enum(BUDGET_OPTIONS, {
    errorMap: () => ({ message: 'Please select a valid project budget range.' }),
  }),
  timeline: z.enum(TIMELINE_OPTIONS, {
    errorMap: () => ({ message: 'Please select a valid project timeline.' }),
  }),
  description: z
    .string()
    .trim()
    .min(20, 'Please share at least 20 characters describing your idea.')
    .max(3000, 'Description cannot exceed 3000 characters.'),
  // Honeypot field for automated spam protection — must remain empty
  website: z.string().max(0, 'Invalid submission.').optional().default(''),
});

export type InquiryInput = z.infer<typeof inquirySchema>;
