import { z } from 'zod';

const SAFE_IMAGE_REGEX =
  /^(https?:\/\/|\/assets\/|data:image\/(png|jpeg|jpg|webp|gif);base64,)/i;

const safeImageUrlSchema = z
  .string()
  .trim()
  .max(3_000_000)
  .refine(
    (val) => val === '' || SAFE_IMAGE_REGEX.test(val),
    'Image must be an http(s) URL, /assets/ path, or base64 image.'
  )
  .optional()
  .default('');

export const adminLoginSchema = z.object({
  userId: z.string().trim().min(1, 'User ID is required.'),
  password: z.string().min(1, 'Password is required.'),
});

export const updateOrderSchema = z.object({
  status: z.enum(['new', 'reviewed', 'in_progress', 'completed', 'archived']),
  adminNotes: z.string().trim().max(2000).optional().default(''),
});

export const serviceOfferSchema = z.object({
  number: z.string().trim().min(1).max(10),
  slug: z.string().trim().min(2).max(100),
  title: z.string().trim().min(2).max(140),
  description: z.string().trim().min(10).max(1000),
  offerBadge: z.string().trim().max(80).optional().default(''),
  pricingNote: z.string().trim().max(120).optional().default(''),
  capabilities: z.array(z.string().trim().min(1)).default([]),
  visualType: z.enum(['brand', 'ux', 'engineering', 'ai']).default('engineering'),
  isActive: z.boolean().optional().default(true),
});

export const projectSchema = z.object({
  slug: z.string().trim().min(2).max(120),
  title: z.string().trim().min(2).max(160),
  category: z.enum([
    'Brand Identity',
    'Digital Experiences',
    'Web Applications',
    'AI & Innovation',
  ]),
  shortDescription: z.string().trim().min(10).max(500),
  overview: z.string().trim().min(10).max(3000),
  challenge: z.string().trim().max(2000).optional().default(''),
  approach: z.string().trim().max(2000).optional().default(''),
  imageUrl: safeImageUrlSchema,
  architecture: z.array(z.string().trim().min(1)).default([]),
  deliverables: z.array(z.string().trim().min(1)).default([]),
  aspect: z.enum(['wide', 'tall', 'square']).default('wide'),
  isPublished: z.boolean().optional().default(true),
});

export const blogPostSchema = z.object({
  slug: z.string().trim().min(2).max(140),
  title: z.string().trim().min(3).max(180),
  category: z.enum(['Design', 'Technology', 'AI', 'Business', 'Digital Innovation']),
  readingTime: z.string().trim().max(40).optional().default('5 min read'),
  coverImage: safeImageUrlSchema,
  excerpt: z.string().trim().min(10).max(500),
  content: z.array(z.string().trim().min(1)).min(1, 'At least one paragraph is required.'),
  authorNote: z.string().trim().max(160).optional().default('The Visarg Galaxy Studio'),
  isPublished: z.boolean().optional().default(true),
});

export const teamMemberSchema = z.object({
  name: z.string().trim().min(2, 'Name is required.').max(120),
  designation: z.string().trim().min(2, 'Designation is required.').max(120),
  thought: z.string().trim().min(5, 'Thought is required.').max(600),
  photoUrl: safeImageUrlSchema,
  order: z.coerce.number().int().min(1).max(100).optional().default(1),
  isPublished: z.boolean().optional().default(true),
});
