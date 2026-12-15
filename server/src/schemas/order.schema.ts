import { z } from 'zod';
import {
  BUDGET_OPTIONS,
  SERVICE_OPTIONS,
  TIMELINE_OPTIONS,
} from './inquiry.schema.js';

export const PAYMENT_OPTIONS = [
  'UPI',
  'Bank Transfer (NEFT / IMPS)',
  'Card / Payment Gateway',
  '50% Advance + 50% On Delivery',
  'Milestone-Based Payment',
] as const;

export const createOrderSchema = z.object({
  clientName: z
    .string()
    .trim()
    .min(2, 'Client name must be at least 2 characters.')
    .max(120, 'Client name cannot exceed 120 characters.'),
  phone: z
    .string()
    .trim()
    .refine(
      (val) => val.replace(/\D/g, '').length >= 6,
      'Phone number must contain at least 6 digits.'
    ),
  email: z
    .string()
    .trim()
    .email('Please enter a valid email address.')
    .max(160)
    .toLowerCase(),
  projectName: z
    .string()
    .trim()
    .min(2, 'Project name must be at least 2 characters.')
    .max(160, 'Project name cannot exceed 160 characters.'),
  serviceRequired: z.enum(SERVICE_OPTIONS),
  paymentOption: z.enum(PAYMENT_OPTIONS),
  budget: z.enum(BUDGET_OPTIONS),
  timeline: z.enum(TIMELINE_OPTIONS),
  projectDescription: z
    .string()
    .trim()
    .min(15, 'Please provide at least 15 characters describing your project.')
    .max(3000),
  website: z.string().max(0, 'Invalid submission.').optional().default(''),
});

export const updateProjectOrderStatusSchema = z.object({
  status: z.enum(['placed', 'reviewed', 'in_progress', 'completed', 'on_hold']),
  statusNote: z.string().trim().max(500).optional().default(''),
});

export function buildBaseOrderId(clientName: string, phone: string): string {
  const cleanName = clientName
    .trim()
    .split(/\s+/)[0]
    .replace(/[^a-zA-Z0-9_-]/g, '');
  const digits = phone.replace(/\D/g, '').slice(0, 6);
  const namePart = cleanName || 'client';
  return `${namePart}@${digits}`;
}
