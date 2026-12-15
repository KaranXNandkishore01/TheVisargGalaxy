import { Router } from 'express';
import { submitInquiryHandler } from '../controllers/inquiry.controller.js';
import { inquiryRateLimiter } from '../middleware/rateLimit.middleware.js';

const router = Router();

router.post('/', inquiryRateLimiter, submitInquiryHandler);

export default router;
