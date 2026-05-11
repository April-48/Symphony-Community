/**
 * 通知相关 API
 * --------------------------------------------------------------
 * 后端需实现：
 *   GET   /notifications                       -> Notification[]
 *   POST  /notifications/:id/read              -> Notification
 *   POST  /notifications/read-all              -> void
 */

import type { ID, Notification } from '@/types';
import { request, USE_MOCK } from './client';
import { mockNotifications } from '@/mock/data';

export const notificationsApi = {
  list(): Promise<Notification[]> {
    if (USE_MOCK) return mockNotifications.list();
    return request.get<Notification[]>('/notifications');
  },

  markRead(id: ID): Promise<Notification> {
    if (USE_MOCK) return mockNotifications.markRead(id);
    return request.post<Notification>(`/notifications/${id}/read`);
  },

  markAllRead(): Promise<void> {
    if (USE_MOCK) return mockNotifications.markAllRead();
    return request.post<void>('/notifications/read-all');
  },
};
