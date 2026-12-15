import mongoose, { Document, Schema } from 'mongoose';

export type ProjectOrderStatus =
  | 'placed'
  | 'reviewed'
  | 'in_progress'
  | 'completed'
  | 'on_hold';

export interface IProjectOrder extends Document {
  orderId: string;
  orderIdLower: string;
  clientName: string;
  phone: string;
  email: string;
  projectName: string;
  serviceRequired: string;
  paymentOption: string;
  budget: string;
  timeline: string;
  projectDescription: string;
  status: ProjectOrderStatus;
  statusNote: string;
  createdAt: Date;
  updatedAt: Date;
}

const projectOrderSchema = new Schema<IProjectOrder>(
  {
    orderId: { type: String, required: true, unique: true, trim: true },
    orderIdLower: { type: String, required: true, unique: true, lowercase: true, trim: true },
    clientName: { type: String, required: true, trim: true, maxlength: 120 },
    phone: { type: String, required: true, trim: true, maxlength: 25 },
    email: { type: String, required: true, trim: true, lowercase: true, maxlength: 160 },
    projectName: { type: String, required: true, trim: true, maxlength: 160 },
    serviceRequired: { type: String, required: true, trim: true, maxlength: 140 },
    paymentOption: { type: String, required: true, trim: true, maxlength: 100 },
    budget: { type: String, required: true, trim: true, maxlength: 80 },
    timeline: { type: String, required: true, trim: true, maxlength: 80 },
    projectDescription: { type: String, required: true, trim: true, maxlength: 3000 },
    status: {
      type: String,
      enum: ['placed', 'reviewed', 'in_progress', 'completed', 'on_hold'],
      default: 'placed',
    },
    statusNote: {
      type: String,
      trim: true,
      maxlength: 500,
      default: 'Order received and queued for studio review.',
    },
  },
  { timestamps: true }
);

projectOrderSchema.index({ createdAt: -1 });

export const ProjectOrder = mongoose.model<IProjectOrder>(
  'ProjectOrder',
  projectOrderSchema
);
