/**
 * 社区相关 API
 * --------------------------------------------------------------
 * 后端需实现：
 *   GET   /communities                      -> Community[]
 *   GET   /communities/:name                -> Community
 *   POST  /communities/:id/join             -> Community
 *   POST  /communities/:id/leave            -> Community
 */

import type { Community, ID } from '@/types';
import { request, USE_MOCK } from './client';
import { mockCommunities } from '@/mock/data';

export const communitiesApi = {
  list(): Promise<Community[]> {
    if (USE_MOCK) return mockCommunities.list();
    return request.get<Community[]>('/communities');
  },

  getByName(name: string): Promise<Community> {
    if (USE_MOCK) return mockCommunities.getByName(name);
    return request.get<Community>(`/communities/${name}`);
  },

  join(id: ID): Promise<Community> {
    if (USE_MOCK) return mockCommunities.join(id);
    return request.post<Community>(`/communities/${id}/join`);
  },

  leave(id: ID): Promise<Community> {
    if (USE_MOCK) return mockCommunities.leave(id);
    return request.post<Community>(`/communities/${id}/leave`);
  },
};
