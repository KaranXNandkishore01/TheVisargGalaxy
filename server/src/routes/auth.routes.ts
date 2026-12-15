import { Router } from 'express';
import { getMeHandler, loginHandler } from '../controllers/auth.controller.js';
import { requireAdminAuth } from '../middleware/auth.middleware.js';
import { authRateLimiter } from '../middleware/rateLimit.middleware.js';

const router = Router();

router.post('/login', authRateLimiter, loginHandler);
router.get('/me', requireAdminAuth, getMeHandler);

export default router;
