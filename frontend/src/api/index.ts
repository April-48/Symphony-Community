/**
 * 统一导出所有 API
 * --------------------------------------------------------------
 * 用法：
 *   import { api } from '@/api';
 *   const session = await api.auth.login({ username, password });
 *   const feed    = await api.posts.list();
 */

export { authApi } from './auth';
export { postsApi } from './posts';
export { commentsApi } from './comments';
export { usersApi } from './users';
export { communitiesApi } from './communities';
export { messagesApi } from './messages';
export { notificationsApi } from './notifications';
export { USE_MOCK, API_BASE_URL, getToken, setToken } from './client';

import { authApi } from './auth';
import { postsApi } from './posts';
import { commentsApi } from './comments';
import { usersApi } from './users';
import { communitiesApi } from './communities';
import { messagesApi } from './messages';
import { notificationsApi } from './notifications';

export const api = {
  auth: authApi,
  posts: postsApi,
  comments: commentsApi,
  users: usersApi,
  communities: communitiesApi,
  messages: messagesApi,
  notifications: notificationsApi,
};
