/**
 * 全局领域类型定义
 * --------------------------------------------------------------
 * 这里定义了前后端共享的数据结构。后端实现时请保持字段一致，
 * 否则需要同时修改 src/api/* 和 src/mock/data.ts。
 */

export type ID = string;

// ---------- 用户 ----------
export interface User {
  id: ID;
  username: string;        // 唯一登录名
  displayName: string;     // 展示名
  avatarUrl: string;
  bio?: string;
  followersCount: number;
  followingCount: number;
  postsCount: number;
  createdAt: string;       // ISO timestamp
}

export interface AuthSession {
  token: string;
  user: User;
}

// ---------- 帖子 ----------
export type PostType = 'text' | 'image' | 'link';

export interface Post {
  id: ID;
  author: User;
  communityId?: ID;
  communityName?: string;
  type: PostType;
  title?: string;          // Reddit 风格标题，可选
  content: string;
  imageUrl?: string;
  linkUrl?: string;
  upvotes: number;
  downvotes: number;
  myVote?: -1 | 0 | 1;     // 当前用户的投票状态
  commentsCount: number;
  createdAt: string;
}

export interface CreatePostInput {
  type: PostType;
  title?: string;
  content: string;
  imageUrl?: string;
  linkUrl?: string;
  communityId?: ID;
}

// ---------- 评论 ----------
export interface Comment {
  id: ID;
  postId: ID;
  author: User;
  content: string;
  parentId?: ID;           // 用于嵌套回复
  upvotes: number;
  downvotes: number;
  myVote?: -1 | 0 | 1;
  createdAt: string;
  replies?: Comment[];
}

export interface CreateCommentInput {
  postId: ID;
  content: string;
  parentId?: ID;
}

// ---------- 社区 ----------
export interface Community {
  id: ID;
  name: string;            // URL 友好名 e.g. "reactjs"
  displayName: string;
  description: string;
  iconUrl: string;
  bannerUrl?: string;
  membersCount: number;
  isJoined?: boolean;
  createdAt: string;
}

// ---------- 私信 ----------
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

// ---------- 通知 ----------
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

// ---------- 通用分页 ----------
export interface Paginated<T> {
  items: T[];
  nextCursor?: string;
  total?: number;
}
