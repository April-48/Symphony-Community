/**
 * 鉴权配置
 * --------------------------------------------------------------
 * 这里把 @symphony/middleware 提供的工厂用 backend 自己的密钥/数据源装配好，
 * 暴露给路由层使用：
 *
 *   import { requireAuth, optionalAuth } from '../auth.js';
 *
 * 之后接入真实鉴权时，只需改这里的 verify 实现（jwt.verify / 查 db / ...）。
 */

import { createAuthMiddleware } from '@symphony/middleware';
import { env } from './config/env.js';
import type { User } from './types/index.js';

async function verify(token: string): Promise<User | null> {
  // TODO: 接入真实鉴权
  //   const payload = jwt.verify(token, env.JWT_SECRET) as { userId: string };
  //   return await usersService.findById(payload.userId);
  if (!token) return null;
  // dev-only stub: 任何非空 token 都视为合法
  void env.JWT_SECRET;
  return {
    id: token.replace(/^mock-token-/, '') || 'u1',
    username: 'stub',
    displayName: 'stub',
    avatarUrl: '',
    followersCount: 0,
    followingCount: 0,
    postsCount: 0,
    createdAt: new Date().toISOString(),
  };
}

export const { requireAuth, optionalAuth } = createAuthMiddleware<User>({ verify });
