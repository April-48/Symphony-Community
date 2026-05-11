import type { ErrorRequestHandler } from 'express';
import { HttpError } from './httpError.js';

export interface ErrorHandlerOptions {
  /** 是否在响应里暴露 stack（开发环境建议 true） */
  exposeStack?: boolean;
}

/** 全局错误处理工厂。必须 4 个参数，Express 才认它是 error handler。 */
export function createErrorHandler({ exposeStack = false }: ErrorHandlerOptions = {}): ErrorRequestHandler {
  return (err, req, res, _next) => {
    const status = err instanceof HttpError ? err.status : 500;
    const message = err?.message || 'Internal server error';
    const details = err instanceof HttpError ? err.details : undefined;

    if (status >= 500) {
      // eslint-disable-next-line no-console
      console.error(`[${req.requestId ?? '-'}] ${req.method} ${req.originalUrl}`, err);
    }

    res.status(status).json({
      error: {
        message,
        ...(details ? { details } : {}),
        ...(exposeStack ? { stack: err?.stack } : {}),
      },
      requestId: req.requestId,
    });
  };
}
