import mongoose, { Document, Schema } from 'mongoose';

export interface IServiceOffer extends Document {
  number: string;
  slug: string;
  title: string;
  description: string;
  offerBadge: string;
  pricingNote: string;
  capabilities: string[];
  visualType: 'brand' | 'ux' | 'engineering' | 'ai';
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const serviceOfferSchema = new Schema<IServiceOffer>(
  {
    number: { type: String, required: true, trim: true, maxlength: 10 },
    slug: { type: String, required: true, trim: true, unique: true, lowercase: true },
    title: { type: String, required: true, trim: true, maxlength: 140 },
    description: { type: String, required: true, trim: true, maxlength: 1000 },
    offerBadge: { type: String, trim: true, maxlength: 80, default: '' },
    pricingNote: { type: String, trim: true, maxlength: 120, default: '' },
    capabilities: { type: [String], default: [] },
    visualType: {
      type: String,
      enum: ['brand', 'ux', 'engineering', 'ai'],
      default: 'engineering',
    },
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true }
);

export const ServiceOffer = mongoose.model<IServiceOffer>(
  'ServiceOffer',
  serviceOfferSchema
);
