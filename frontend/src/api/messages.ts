/**
 * 私信相关 API
 * --------------------------------------------------------------
 * 后端需实现：
 *   GET  /conversations                                -> Conversation[]
 *   GET  /conversations/:id/messages                   -> Message[]
 *   POST /conversations/:id/messages  body: { content }-> Message
 *   POST /conversations  body: { participantId }       -> Conversation
 */

import type { Conversation, ID, Message } from '@/types';
import { request, USE_MOCK } from './client';
import { mockMessages } from '@/mock/data';

export const messagesApi = {
  listConversations(): Promise<Conversation[]> {
    if (USE_MOCK) return mockMessages.listConversations();
    return request.get<Conversation[]>('/conversations');
  },

  listMessages(conversationId: ID): Promise<Message[]> {
    if (USE_MOCK) return mockMessages.listMessages(conversationId);
    return request.get<Message[]>(`/conversations/${conversationId}/messages`);
  },

  send(conversationId: ID, content: string): Promise<Message> {
    if (USE_MOCK) return mockMessages.send(conversationId, content);
    return request.post<Message>(`/conversations/${conversationId}/messages`, { content });
  },

  startConversation(participantId: ID): Promise<Conversation> {
    if (USE_MOCK) return mockMessages.startConversation(participantId);
    return request.post<Conversation>('/conversations', { participantId });
  },
};
