import { NextFunction, Request, Response } from 'express';
import { ApiError } from '../utils/ApiError.js';
import { verifyAdminToken } from '../utils/authToken.js';

export interface AuthenticatedRequest extends Request {
  adminUser?: string;
}

export function requireAdminAuth(
  req: AuthenticatedRequest,
  _res: Response,
  next: NextFunction
): void {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    next(new ApiError(401, 'Authentication required.'));
    return;
  }

  const token = authHeader.slice(7).trim();
  const payload = verifyAdminToken(token);

  if (!payload) {
    next(new ApiError(401, 'Invalid or expired management session.'));
    return;
  }

  req.adminUser = payload.sub;
  next();
}
