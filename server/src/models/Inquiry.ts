import mongoose, { Document, Schema } from 'mongoose';
import {
  BUDGET_OPTIONS,
  SERVICE_OPTIONS,
  TIMELINE_OPTIONS,
} from '../schemas/inquiry.schema.js';

export interface IInquiry extends Document {
  fullName: string;
  email: string;
  company: string;
  serviceRequired: (typeof SERVICE_OPTIONS)[number];
  budget: (typeof BUDGET_OPTIONS)[number];
  timeline: (typeof TIMELINE_OPTIONS)[number];
  description: string;
  status: 'new' | 'reviewed' | 'in_progress' | 'completed' | 'archived';
  adminNotes: string;
  createdAt: Date;
  updatedAt: Date;
}

const inquirySchema = new Schema<IInquiry>(
  {
    fullName: {
      type: String,
      required: true,
      trim: true,
      minlength: 2,
      maxlength: 120,
    },
    email: {
      type: String,
      required: true,
      trim: true,
      lowercase: true,
      maxlength: 160,
    },
    company: {
      type: String,
      trim: true,
      maxlength: 140,
      default: '',
    },
    serviceRequired: {
      type: String,
      required: true,
      enum: SERVICE_OPTIONS,
    },
    budget: {
      type: String,
      required: true,
      enum: BUDGET_OPTIONS,
    },
    timeline: {
      type: String,
      required: true,
      enum: TIMELINE_OPTIONS,
    },
    description: {
      type: String,
      required: true,
      trim: true,
      minlength: 20,
      maxlength: 3000,
    },
    status: {
      type: String,
      enum: ['new', 'reviewed', 'in_progress', 'completed', 'archived'],
      default: 'new',
    },
    adminNotes: {
      type: String,
      trim: true,
      maxlength: 2000,
      default: '',
    },
  },
  {
    timestamps: true,
  }
);

inquirySchema.index({ createdAt: -1 });

export const Inquiry = mongoose.model<IInquiry>('Inquiry', inquirySchema);
