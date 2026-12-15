import mongoose, { Document, Schema } from 'mongoose';

export interface IProject extends Document {
  slug: string;
  title: string;
  category: 'Brand Identity' | 'Digital Experiences' | 'Web Applications' | 'AI & Innovation';
  shortDescription: string;
  overview: string;
  challenge: string;
  approach: string;
  imageUrl: string;
  architecture: string[];
  deliverables: string[];
  aspect: 'wide' | 'tall' | 'square';
  isPublished: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const projectSchema = new Schema<IProject>(
  {
    slug: { type: String, required: true, trim: true, unique: true, lowercase: true },
    title: { type: String, required: true, trim: true, maxlength: 160 },
    category: {
      type: String,
      required: true,
      enum: ['Brand Identity', 'Digital Experiences', 'Web Applications', 'AI & Innovation'],
    },
    shortDescription: { type: String, required: true, trim: true, maxlength: 500 },
    overview: { type: String, required: true, trim: true, maxlength: 3000 },
    challenge: { type: String, trim: true, maxlength: 2000, default: '' },
    approach: { type: String, trim: true, maxlength: 2000, default: '' },
    imageUrl: { type: String, trim: true, default: '' },
    architecture: { type: [String], default: [] },
    deliverables: { type: [String], default: [] },
    aspect: { type: String, enum: ['wide', 'tall', 'square'], default: 'wide' },
    isPublished: { type: Boolean, default: true },
  },
  { timestamps: true }
);

projectSchema.index({ createdAt: -1 });

export const Project = mongoose.model<IProject>('Project', projectSchema);
