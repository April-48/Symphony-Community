/**
 * 认证相关 API
 * --------------------------------------------------------------
 * 后端需实现：
 *   POST /auth/login       body: { username, password }       -> AuthSession
 *   POST /auth/register    body: { username, password, displayName } -> AuthSession
 *   POST /auth/logout                                         -> void
 *   GET  /auth/me                                             -> User
 */

import type { AuthSession, User } from '@/types';
import { request, USE_MOCK } from './client';
import { mockAuth } from '@/mock/data';

export interface LoginInput {
  username: string;
  password: string;
}

export interface RegisterInput {
  username: string;
  password: string;
  displayName: string;
}

export const authApi = {
  login(input: LoginInput): Promise<AuthSession> {
    if (USE_MOCK) return mockAuth.login(input);
    return request.post<AuthSession>('/auth/login', input);
  },

  register(input: RegisterInput): Promise<AuthSession> {
    if (USE_MOCK) return mockAuth.register(input);
    return request.post<AuthSession>('/auth/register', input);
  },

  logout(): Promise<void> {
    if (USE_MOCK) return mockAuth.logout();
    return request.post<void>('/auth/logout');
  },

  me(): Promise<User> {
    if (USE_MOCK) return mockAuth.me();
    return request.get<User>('/auth/me');
  },
};
