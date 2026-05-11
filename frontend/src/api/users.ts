/**
 * 用户相关 API
 * --------------------------------------------------------------
 * 后端需实现：
 *   GET   /users/:username                  -> User
 *   PATCH /users/me   body: Partial<User>   -> User
 *   POST  /users/:id/follow                 -> User
 *   POST  /users/:id/unfollow               -> User
 *   GET   /search/users?q=                  -> User[]
 */

import type { ID, User } from '@/types';
import { request, USE_MOCK } from './client';
import { mockUsers } from '@/mock/data';

export const usersApi = {
  getByUsername(username: string): Promise<User> {
    if (USE_MOCK) return mockUsers.getByUsername(username);
    return request.get<User>(`/users/${username}`);
  },

  updateMe(patch: Partial<Pick<User, 'displayName' | 'bio' | 'avatarUrl'>>): Promise<User> {
    if (USE_MOCK) return mockUsers.updateMe(patch);
    return request.patch<User>('/users/me', patch);
  },

  follow(id: ID): Promise<User> {
    if (USE_MOCK) return mockUsers.follow(id);
    return request.post<User>(`/users/${id}/follow`);
  },

  unfollow(id: ID): Promise<User> {
    if (USE_MOCK) return mockUsers.unfollow(id);
    return request.post<User>(`/users/${id}/unfollow`);
  },

  search(q: string): Promise<User[]> {
    if (USE_MOCK) return mockUsers.search(q);
    return request.get<User[]>('/search/users', { params: { q } });
  },
};
