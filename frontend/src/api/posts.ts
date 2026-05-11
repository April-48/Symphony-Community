/**
 * 帖子相关 API
 * --------------------------------------------------------------
 * 后端需实现：
 *   GET    /posts?cursor=&communityId=&authorId=  -> Paginated<Post>
 *   GET    /posts/:id                              -> Post
 *   POST   /posts                                  -> Post
 *   DELETE /posts/:id                              -> void
 *   POST   /posts/:id/vote   body: { value: -1 | 0 | 1 } -> Post
 */

import type { CreatePostInput, ID, Paginated, Post } from '@/types';
import { request, USE_MOCK } from './client';
import { mockPosts } from '@/mock/data';

export interface ListPostsParams {
  cursor?: string;
  communityId?: ID;
  authorId?: ID;
  sort?: 'hot' | 'new' | 'top';
}

export const postsApi = {
  list(params: ListPostsParams = {}): Promise<Paginated<Post>> {
    if (USE_MOCK) return mockPosts.list(params);
    return request.get<Paginated<Post>>('/posts', { params });
  },

  getById(id: ID): Promise<Post> {
    if (USE_MOCK) return mockPosts.getById(id);
    return request.get<Post>(`/posts/${id}`);
  },

  create(input: CreatePostInput): Promise<Post> {
    if (USE_MOCK) return mockPosts.create(input);
    return request.post<Post>('/posts', input);
  },

  remove(id: ID): Promise<void> {
    if (USE_MOCK) return mockPosts.remove(id);
    return request.delete<void>(`/posts/${id}`);
  },

  vote(id: ID, value: -1 | 0 | 1): Promise<Post> {
    if (USE_MOCK) return mockPosts.vote(id, value);
    return request.post<Post>(`/posts/${id}/vote`, { value });
  },
};
