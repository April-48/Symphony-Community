import type { Request, RequestHandler } from 'express';
import { HttpError } from './httpError.js';

/**
 * 鉴权中间件工厂
 * --------------------------------------------------------------
 * middleware 不感知具体的鉴权方案。consumer (backend) 传入一个 verify 函数，
 * 工厂返回 requireAuth / optionalAuth 两个 RequestHandler。
 *
 * 例：
 *   const { requireAuth } = createAuthMiddleware({
 *     verify: async (token) => jwt.verify(token, env.JWT_SECRET) as AuthUser,
 *   });
 */

/** middleware 注入到 req.user 上的最小用户结构。consumer 可以用 d.ts 扩展。 */
export interface AuthUser {
  id: string;
  [k: string]: unknown;
}

export interface AuthOptions<U extends AuthUser = AuthUser> {
  /** 解析 token，返回 user payload。失败返回 null。 */
  verify: (token: string, req: Request) => Promise<U | null> | U | null;
}

function getBearer(req: Request): string | null {
  const h = req.headers.authorization;
  if (!h?.startsWith('Bearer ')) return null;
  return h.slice('Bearer '.length).trim() || null;
}

export function createAuthMiddleware<U extends AuthUser = AuthUser>(opts: AuthOptions<U>) {
  const requireAuth: RequestHandler = async (req, _res, next) => {
    const token = getBearer(req);
    if (!token) return next(HttpError.unauthorized('Missing token'));
    try {
      const user = await opts.verify(token, req);
      if (!user) return next(HttpError.unauthorized('Invalid token'));
      (req as Request & { user?: U }).user = user;
      next();
    } catch (e) {
      next(e);
    }
  };

  const optionalAuth: RequestHandler = async (req, _res, next) => {
    const token = getBearer(req);
    if (!token) return next();
    try {
      const user = await opts.verify(token, req);
      if (user) (req as Request & { user?: U }).user = user;
    } catch {
      /* 静默忽略，让请求以匿名身份继续 */
    }
    next();
  };

  return { requireAuth, optionalAuth };
}
