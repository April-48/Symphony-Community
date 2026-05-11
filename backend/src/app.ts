import express from 'express';
import {
  requestId,
  requestLogger,
  notFound,
  createCorsMiddleware,
  createErrorHandler,
} from '@symphony/middleware';
import { env, isProd } from './config/env.js';
import { apiRouter } from './routes/index.js';

/** 组装 Express 应用：中间件 -> 路由 -> 错误处理 */
export function createApp() {
  const app = express();

  // ---- 全局中间件（顺序敏感）----
  app.use(requestId);
  app.use(requestLogger);
  app.use(createCorsMiddleware({ origins: env.CORS_ORIGINS }));
  app.use(express.json({ limit: '1mb' }));
  app.use(express.urlencoded({ extended: true }));

  // ---- 路由 ----
  app.use('/api', apiRouter);

  // ---- 兜底 ----
  app.use(notFound);
  app.use(createErrorHandler({ exposeStack: !isProd }));

  return app;
}
