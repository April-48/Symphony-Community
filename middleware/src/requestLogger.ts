import type { RequestHandler } from 'express';

/** 极简请求日志：method url status duration [requestId] */
export const requestLogger: RequestHandler = (req, res, next) => {
  const start = Date.now();
  res.on('finish', () => {
    const ms = Date.now() - start;
    const id = req.requestId ? ` [${req.requestId.slice(0, 8)}]` : '';
    // eslint-disable-next-line no-console
    console.log(`${req.method} ${req.originalUrl} ${res.statusCode} ${ms}ms${id}`);
  });
  next();
};
