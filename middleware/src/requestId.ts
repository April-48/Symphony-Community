import type { RequestHandler } from 'express';
import { randomUUID } from 'node:crypto';

/** 给每个请求分配 requestId，便于日志串联。可被 X-Request-Id 头覆盖。 */
export const requestId: RequestHandler = (req, res, next) => {
  const id = (req.headers['x-request-id'] as string) || randomUUID();
  req.requestId = id;
  res.setHeader('X-Request-Id', id);
  next();
};

declare global {
  namespace Express {
    interface Request {
      requestId?: string;
    }
  }
}
