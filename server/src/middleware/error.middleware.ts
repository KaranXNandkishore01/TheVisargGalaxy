import { NextFunction, Request, Response } from 'express';
import { env } from '../config/env.js';
import { ApiError } from '../utils/ApiError.js';

export function notFoundHandler(req: Request, _res: Response, next: NextFunction): void {
  next(new ApiError(404, `Route not found: ${req.method} ${req.originalUrl}`));
}

export function errorHandler(
  err: unknown,
  _req: Request,
  res: Response,
  _next: NextFunction
): void {
  if (err instanceof ApiError) {
    res.status(err.statusCode).json({
      success: false,
      message: err.message,
      ...(err.details ? { errors: err.details } : {}),
    });
    return;
  }

  const message =
    env.NODE_ENV === 'production'
      ? 'An unexpected server error occurred.'
      : err instanceof Error
        ? err.message
        : 'Unknown server error';

  console.error('[Server Error]', err);

  res.status(500).json({
    success: false,
    message,
  });
}
