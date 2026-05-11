import type { User } from './index.js';

/**
 * 扩展 Express.Request 上 req.user 的类型为 backend 完整 User。
 * （req.requestId 已经由 @symphony/middleware/requestId 自带的 augment 提供）
 */
declare global {
  namespace Express {
    interface Request {
      user?: User;
    }
  }
}

export {};
