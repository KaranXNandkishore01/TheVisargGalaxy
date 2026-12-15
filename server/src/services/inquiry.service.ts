import { isDatabaseConnected } from '../config/database.js';
import { Inquiry } from '../models/Inquiry.js';
import { InquiryInput } from '../schemas/inquiry.schema.js';
import { ApiError } from '../utils/ApiError.js';

export interface InquirySubmissionResult {
  referenceId: string;
  submittedAt: string;
}

export async function createInquiry(
  payload: InquiryInput
): Promise<InquirySubmissionResult> {
  if (!isDatabaseConnected()) {
    throw new ApiError(
      503,
      'Our inquiry database is temporarily unavailable. Please verify MongoDB configuration or try again shortly.'
    );
  }

  const created = await Inquiry.create({
    fullName: payload.fullName,
    email: payload.email,
    company: payload.company,
    serviceRequired: payload.serviceRequired,
    budget: payload.budget,
    timeline: payload.timeline,
    description: payload.description,
  });

  return {
    referenceId: created._id.toString(),
    submittedAt: created.createdAt.toISOString(),
  };
}
