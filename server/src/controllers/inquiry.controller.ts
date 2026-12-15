import { NextFunction, Request, Response } from 'express';
import { inquirySchema } from '../schemas/inquiry.schema.js';
import { createInquiry } from '../services/inquiry.service.js';
import { ApiError } from '../utils/ApiError.js';

export async function submitInquiryHandler(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const parsed = inquirySchema.safeParse(req.body);

    if (!parsed.success) {
      throw new ApiError(
        400,
        'Please review the highlighted fields and try again.',
        parsed.error.flatten().fieldErrors
      );
    }

    const result = await createInquiry(parsed.data);

    res.status(201).json({
      success: true,
      message: 'Your project inquiry has been received. We will review it shortly.',
      data: {
        referenceId: result.referenceId,
        submittedAt: result.submittedAt,
      },
    });
  } catch (error) {
    next(error);
  }
}
