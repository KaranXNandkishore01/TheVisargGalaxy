import { NextFunction, Request, Response } from 'express';
import { env } from '../config/env.js';
import { AuthenticatedRequest } from '../middleware/auth.middleware.js';
import { adminLoginSchema } from '../schemas/management.schema.js';
import { ApiError } from '../utils/ApiError.js';
import { safeCompare, signAdminToken } from '../utils/authToken.js';

export function loginHandler(req: Request, res: Response, next: NextFunction): void {
  try {
    const parsed = adminLoginSchema.safeParse(req.body);
    if (!parsed.success) {
      throw new ApiError(400, 'Please enter both User ID and Password.');
    }

    const { userId, password } = parsed.data;
    const validUser = safeCompare(userId, env.ADMIN_USER_ID);
    const validPass = safeCompare(password, env.ADMIN_PASSWORD);

    if (!validUser || !validPass) {
      throw new ApiError(401, 'Invalid management credentials.');
    }

    const token = signAdminToken(userId);
    res.status(200).json({
      success: true,
      message: 'Authenticated successfully.',
      data: {
        token,
        userId,
      },
    });
  } catch (error) {
    next(error);
  }
}

export function getMeHandler(req: AuthenticatedRequest, res: Response): void {
  res.status(200).json({
    success: true,
    data: {
      userId: req.adminUser,
      role: 'admin',
    },
  });
}
