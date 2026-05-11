import type { RequestHandler } from 'express';
import { HttpError } from './httpError.js';

/** 没匹配到任何路由时返回 404 */
export const notFound: RequestHandler = (req, _res, next) => {
  next(HttpError.notFound(`Route not found: ${req.method} ${req.originalUrl}`));
};
