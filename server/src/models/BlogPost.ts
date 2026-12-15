import mongoose, { Document, Schema } from 'mongoose';

export interface IBlogPost extends Document {
  slug: string;
  title: string;
  category: 'Design' | 'Technology' | 'AI' | 'Business' | 'Digital Innovation';
  readingTime: string;
  coverImage: string;
  excerpt: string;
  content: string[];
  authorNote: string;
  isPublished: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const blogPostSchema = new Schema<IBlogPost>(
  {
    slug: { type: String, required: true, trim: true, unique: true, lowercase: true },
    title: { type: String, required: true, trim: true, maxlength: 180 },
    category: {
      type: String,
      required: true,
      enum: ['Design', 'Technology', 'AI', 'Business', 'Digital Innovation'],
    },
    readingTime: { type: String, trim: true, default: '5 min read', maxlength: 40 },
    coverImage: { type: String, trim: true, default: '' },
    excerpt: { type: String, required: true, trim: true, maxlength: 500 },
    content: { type: [String], required: true, default: [] },
    authorNote: {
      type: String,
      trim: true,
      default: 'The Visarg Galaxy Studio',
      maxlength: 160,
    },
    isPublished: { type: Boolean, default: true },
  },
  { timestamps: true }
);

blogPostSchema.index({ createdAt: -1 });

export const BlogPost = mongoose.model<IBlogPost>('BlogPost', blogPostSchema);
