import type { NextFunction, Request, Response, RequestHandler } from 'express';

/** 包装 async route handler，自动 catch 到 next，避免每个 handler 都写 try/catch */
export const asyncHandler =
  (fn: (req: Request, res: Response, next: NextFunction) => Promise<unknown>): RequestHandler =>
  (req, res, next) => {
    Promise.resolve(fn(req, res, next)).catch(next);
  };
