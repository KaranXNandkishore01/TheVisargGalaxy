import { Router } from 'express';
import {
  createProjectOrderHandler,
  getProjectOrderStatusHandler,
} from '../controllers/order.controller.js';
import { inquiryRateLimiter } from '../middleware/rateLimit.middleware.js';

const router = Router();

router.post('/', inquiryRateLimiter, createProjectOrderHandler);
router.get('/status/:orderId', getProjectOrderStatusHandler);

export default router;
