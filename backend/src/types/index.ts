/**
 * 后端领域类型
 * --------------------------------------------------------------
 * 与前端 frontend/src/types/index.ts 保持字段一致。
 * 之后可以提到 packages/shared 公共包里去掉重复。
 */

export type ID = string;

export interface User {
  id: ID;
  username: string;
  displayName: string;
  avatarUrl: string;
  bio?: string;
  followersCount: number;
  followingCount: number;
  postsCount: number;
  createdAt: string;
}

export interface AuthSession {
  token: string;
  user: User;
}

export type PostType = 'text' | 'image' | 'link';

export interface Post {
  id: ID;
  author: User;
  communityId?: ID;
  communityName?: string;
  type: PostType;
  title?: string;
  content: string;
  imageUrl?: string;
  linkUrl?: string;
  upvotes: number;
  downvotes: number;
  myVote?: -1 | 0 | 1;
  commentsCount: number;
  createdAt: string;
}

export interface Comment {
  id: ID;
  postId: ID;
  author: User;
  content: string;
  parentId?: ID;
  upvotes: number;
  downvotes: number;
  myVote?: -1 | 0 | 1;
  createdAt: string;
  replies?: Comment[];
}

export interface Community {
  id: ID;
  name: string;
  displayName: string;
  description: string;
  iconUrl: string;
  bannerUrl?: string;
  membersCount: number;
  isJoined?: boolean;
  createdAt: string;
}

export interface Message {
  id: ID;
  conversationId: ID;
  senderId: ID;
  content: string;
  createdAt: string;
  read: boolean;
}

export interface Conversation {
  id: ID;
  participants: User[];
  lastMessage?: Message;
  unreadCount: number;
  updatedAt: string;
}

export type NotificationType =
  | 'like'
  | 'comment'
  | 'follow'
  | 'mention'
  | 'message'
  | 'system';

export interface Notification {
  id: ID;
  type: NotificationType;
  actor?: User;
  targetPostId?: ID;
  targetCommentId?: ID;
  text: string;
  read: boolean;
  createdAt: string;
}

export interface Paginated<T> {
  items: T[];
  nextCursor?: string;
  total?: number;
}
