/**
 * 评论相关 API
 * --------------------------------------------------------------
 * 后端需实现：
 *   GET    /posts/:postId/comments                 -> Comment[]
 *   POST   /comments    body: CreateCommentInput   -> Comment
 *   DELETE /comments/:id                           -> void
 *   POST   /comments/:id/vote  body: { value }     -> Comment
 */

import type { Comment, CreateCommentInput, ID } from '@/types';
import { request, USE_MOCK } from './client';
import { mockComments } from '@/mock/data';

export const commentsApi = {
  listByPost(postId: ID): Promise<Comment[]> {
    if (USE_MOCK) return mockComments.listByPost(postId);
    return request.get<Comment[]>(`/posts/${postId}/comments`);
  },

  create(input: CreateCommentInput): Promise<Comment> {
    if (USE_MOCK) return mockComments.create(input);
    return request.post<Comment>('/comments', input);
  },

  remove(id: ID): Promise<void> {
    if (USE_MOCK) return mockComments.remove(id);
    return request.delete<void>(`/comments/${id}`);
  },

  vote(id: ID, value: -1 | 0 | 1): Promise<Comment> {
    if (USE_MOCK) return mockComments.vote(id, value);
    return request.post<Comment>(`/comments/${id}/vote`, { value });
  },
};
