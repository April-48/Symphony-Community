/**
 * Local Mock Data + Mock API
 * --------------------------------------------------------------
 * Used only when no backend is configured. Once you set
 * VITE_API_BASE_URL, src/api/* will go to the real HTTP backend
 * and this file is no longer called.
 */

import type {
  AuthSession,
  Comment,
  Community,
  Conversation,
  CreateCommentInput,
  CreatePostInput,
  ID,
  Message,
  Notification,
  Paginated,
  Post,
  User,
} from '@/types';
import { setToken } from '@/api/client';

const delay = (ms = 220) => new Promise((r) => setTimeout(r, ms));
const uid = () => Math.random().toString(36).slice(2, 10);
const now = () => new Date().toISOString();

// ---------- Seed users ----------
const users: User[] = [
  {
    id: 'u1',
    username: 'alice',
    displayName: 'Alice Chen',
    avatarUrl: 'https://i.pravatar.cc/150?img=47',
    bio: 'Frontend engineer · WebGL & design systems · ☕ + 🎧',
    followersCount: 1284,
    followingCount: 412,
    postsCount: 36,
    createdAt: '2024-03-12T10:00:00Z',
  },
  {
    id: 'u2',
    username: 'morgan',
    displayName: 'Morgan Reed',
    avatarUrl: 'https://i.pravatar.cc/150?img=12',
    bio: 'Backend & infra @ a small startup. Rust, Postgres, distributed everything.',
    followersCount: 5210,
    followingCount: 189,
    postsCount: 142,
    createdAt: '2023-11-02T08:00:00Z',
  },
  {
    id: 'u3',
    username: 'kira',
    displayName: 'Kira Nakamura',
    avatarUrl: 'https://i.pravatar.cc/150?img=5',
    bio: 'Product designer · interfaces that feel like instruments.',
    followersCount: 2330,
    followingCount: 308,
    postsCount: 64,
    createdAt: '2024-01-20T14:00:00Z',
  },
  {
    id: 'u4',
    username: 'devon',
    displayName: 'Devon Park',
    avatarUrl: 'https://i.pravatar.cc/150?img=33',
    bio: 'ML engineer. Building tiny, fast models.',
    followersCount: 870,
    followingCount: 220,
    postsCount: 28,
    createdAt: '2024-06-04T08:00:00Z',
  },
];

let currentUser: User = users[0];

// ---------- Seed communities ----------
const communities: Community[] = [
  {
    id: 'c1',
    name: 'frontend',
    displayName: 'r/frontend',
    description: 'Modern frontend engineering — React, Vue, Svelte, build tools, perf.',
    iconUrl: 'https://api.dicebear.com/7.x/identicon/svg?seed=frontend&backgroundColor=06b6d4',
    membersCount: 18342,
    isJoined: true,
    createdAt: '2023-01-01T00:00:00Z',
  },
  {
    id: 'c2',
    name: 'design',
    displayName: 'r/design',
    description: 'Product design, UX, interface aesthetics, design systems.',
    iconUrl: 'https://api.dicebear.com/7.x/identicon/svg?seed=design&backgroundColor=8b5cf6',
    membersCount: 9210,
    isJoined: false,
    createdAt: '2023-03-15T00:00:00Z',
  },
  {
    id: 'c3',
    name: 'startups',
    displayName: 'r/startups',
    description: 'Founders, operators, and the messy reality of building companies.',
    iconUrl: 'https://api.dicebear.com/7.x/identicon/svg?seed=startups&backgroundColor=a855f7',
    membersCount: 5380,
    isJoined: true,
    createdAt: '2023-05-22T00:00:00Z',
  },
  {
    id: 'c4',
    name: 'machinelearning',
    displayName: 'r/machinelearning',
    description: 'Papers, models, infra, and applied ML.',
    iconUrl: 'https://api.dicebear.com/7.x/identicon/svg?seed=ml&backgroundColor=22d3ee',
    membersCount: 24110,
    isJoined: false,
    createdAt: '2023-02-10T00:00:00Z',
  },
];

// ---------- Seed posts ----------
const posts: Post[] = [
  {
    id: 'p1',
    author: users[1],
    communityId: 'c1',
    communityName: 'frontend',
    type: 'text',
    title: 'React 19 useOptimistic in production — is it actually worth it?',
    content:
      "Been shipping it for a few weeks. For form-style optimistic updates it's genuinely amazing, but with deeply nested lists the mental model gets heavy fast. Curious how others are pairing it with their data layer (RTK Query / TanStack / etc.).",
    upvotes: 1842,
    downvotes: 23,
    myVote: 0,
    commentsCount: 2,
    createdAt: '2026-05-08T03:21:00Z',
  },
  {
    id: 'p2',
    author: users[2],
    communityId: 'c2',
    communityName: 'design',
    type: 'image',
    title: 'Symphony logo refresh — roast me',
    content:
      "Wanted something between an oscilloscope wave and a chord diagram. Curious what reads first — community? music? data?",
    imageUrl: 'https://picsum.photos/seed/symphony-logo/1200/700',
    upvotes: 3204,
    downvotes: 41,
    myVote: 1,
    commentsCount: 1,
    createdAt: '2026-05-08T08:00:00Z',
  },
  {
    id: 'p3',
    author: users[3],
    communityId: 'c4',
    communityName: 'machinelearning',
    type: 'link',
    title: 'A 0.5B model that actually beats the 7B on our internal eval',
    content: "Distilled with a janky pipeline I'll write up next week. Threshold for 'small models are fine' keeps moving.",
    linkUrl: 'https://example.com/post-distillation-results',
    upvotes: 921,
    downvotes: 18,
    myVote: 0,
    commentsCount: 0,
    createdAt: '2026-05-08T18:42:00Z',
  },
  {
    id: 'p4',
    author: users[0],
    type: 'text',
    content:
      "Just shipped the first prototype of Symphony Community. Three-pane Reddit-meets-Facebook layout, optimistic voting, nested comments. Come break it ✨",
    upvotes: 412,
    downvotes: 3,
    myVote: 1,
    commentsCount: 0,
    createdAt: '2026-05-09T01:10:00Z',
  },
];

// ---------- Seed comments ----------
const comments: Comment[] = [
  {
    id: 'cm1',
    postId: 'p1',
    author: users[0],
    content:
      "Nested optimistic updates are rough. We ended up using a small reducer + a queue so reverts compose. Honestly fewer bugs than the useState soup we had before.",
    upvotes: 214,
    downvotes: 0,
    myVote: 0,
    createdAt: '2026-05-08T04:00:00Z',
  },
  {
    id: 'cm2',
    postId: 'p1',
    author: users[2],
    content: '+1, pairing it with Suspense boundaries makes the UX feel telepathic.',
    parentId: 'cm1',
    upvotes: 88,
    downvotes: 0,
    myVote: 0,
    createdAt: '2026-05-08T04:30:00Z',
  },
  {
    id: 'cm3',
    postId: 'p2',
    author: users[1],
    content: 'Reads as music first, but the second glance lands on community. Letter spacing could breathe a bit more.',
    upvotes: 142,
    downvotes: 4,
    myVote: 0,
    createdAt: '2026-05-08T09:00:00Z',
  },
];

// ---------- Seed conversations / messages ----------
const conversations: Conversation[] = [
  {
    id: 'conv1',
    participants: [users[0], users[1]],
    unreadCount: 1,
    updatedAt: '2026-05-09T02:00:00Z',
  },
  {
    id: 'conv2',
    participants: [users[0], users[2]],
    unreadCount: 0,
    updatedAt: '2026-05-08T15:30:00Z',
  },
  {
    id: 'conv3',
    participants: [users[0], users[3]],
    unreadCount: 0,
    updatedAt: '2026-05-07T22:10:00Z',
  },
];

const messages: Message[] = [
  { id: 'm1', conversationId: 'conv1', senderId: 'u2', content: 'The prototype looks really clean. Loving the dark theme.', createdAt: '2026-05-09T01:55:00Z', read: false },
  { id: 'm2', conversationId: 'conv1', senderId: 'u1', content: 'Thanks! Backend wiring is next.', createdAt: '2026-05-09T01:58:00Z', read: true },
  { id: 'm3', conversationId: 'conv1', senderId: 'u2', content: 'Ping me if you want a hand with auth.', createdAt: '2026-05-09T02:00:00Z', read: false },
  { id: 'm4', conversationId: 'conv2', senderId: 'u3', content: "I'll send a v2 of the logo by tonight.", createdAt: '2026-05-08T15:30:00Z', read: true },
  { id: 'm5', conversationId: 'conv3', senderId: 'u4', content: 'Saw your post — would love to compare evals sometime.', createdAt: '2026-05-07T22:10:00Z', read: true },
];

let notifications: Notification[] = [
  { id: 'n1', type: 'like', actor: users[1], targetPostId: 'p4', text: 'upvoted your post', read: false, createdAt: '2026-05-09T02:10:00Z' },
  { id: 'n2', type: 'comment', actor: users[2], targetPostId: 'p4', text: 'commented on your post', read: false, createdAt: '2026-05-09T01:30:00Z' },
  { id: 'n3', type: 'follow', actor: users[3], text: 'started following you', read: false, createdAt: '2026-05-09T00:12:00Z' },
  { id: 'n4', type: 'mention', actor: users[1], targetPostId: 'p1', text: 'mentioned you in a comment', read: true, createdAt: '2026-05-08T20:00:00Z' },
  { id: 'n5', type: 'system', text: 'Welcome to Symphony — let us know what you build.', read: true, createdAt: '2026-05-08T10:00:00Z' },
];

// ---------- Mock auth ----------
export const mockAuth = {
  async login({ username }: { username: string; password: string }): Promise<AuthSession> {
    await delay();
    const user = users.find((u) => u.username === username) ?? users[0];
    currentUser = user;
    const token = `mock-token-${user.id}`;
    setToken(token);
    return { token, user };
  },
  async register({ username, displayName }: { username: string; displayName: string; password: string }): Promise<AuthSession> {
    await delay();
    const newUser: User = {
      id: uid(),
      username,
      displayName,
      avatarUrl: `https://api.dicebear.com/7.x/initials/svg?seed=${displayName}&backgroundColor=06b6d4`,
      bio: '',
      followersCount: 0,
      followingCount: 0,
      postsCount: 0,
      createdAt: now(),
    };
    users.push(newUser);
    currentUser = newUser;
    const token = `mock-token-${newUser.id}`;
    setToken(token);
    return { token, user: newUser };
  },
  async logout(): Promise<void> {
    await delay(80);
    setToken(null);
  },
  async me(): Promise<User> {
    await delay(80);
    return currentUser;
  },
};

// ---------- Mock posts ----------
export const mockPosts = {
  async list(params: { communityId?: ID; authorId?: ID } = {}): Promise<Paginated<Post>> {
    await delay();
    let items = [...posts].sort((a, b) => +new Date(b.createdAt) - +new Date(a.createdAt));
    if (params.communityId) items = items.filter((p) => p.communityId === params.communityId);
    if (params.authorId) items = items.filter((p) => p.author.id === params.authorId);
    return { items, total: items.length };
  },
  async getById(id: ID): Promise<Post> {
    await delay();
    const post = posts.find((p) => p.id === id);
    if (!post) throw new Error('Post not found');
    return post;
  },
  async create(input: CreatePostInput): Promise<Post> {
    await delay();
    const community = input.communityId ? communities.find((c) => c.id === input.communityId) : undefined;
    const post: Post = {
      id: uid(),
      author: currentUser,
      communityId: community?.id,
      communityName: community?.name,
      type: input.type,
      title: input.title,
      content: input.content,
      imageUrl: input.imageUrl,
      linkUrl: input.linkUrl,
      upvotes: 1,
      downvotes: 0,
      myVote: 1,
      commentsCount: 0,
      createdAt: now(),
    };
    posts.unshift(post);
    return post;
  },
  async remove(id: ID): Promise<void> {
    await delay();
    const idx = posts.findIndex((p) => p.id === id);
    if (idx >= 0) posts.splice(idx, 1);
  },
  async vote(id: ID, value: -1 | 0 | 1): Promise<Post> {
    await delay(120);
    const post = posts.find((p) => p.id === id);
    if (!post) throw new Error('Post not found');
    const prev = post.myVote ?? 0;
    if (prev === 1) post.upvotes -= 1;
    if (prev === -1) post.downvotes -= 1;
    if (value === 1) post.upvotes += 1;
    if (value === -1) post.downvotes += 1;
    post.myVote = value;
    return post;
  },
};

// ---------- Mock comments ----------
function nestComments(flat: Comment[]): Comment[] {
  const map = new Map<ID, Comment>();
  flat.forEach((c) => map.set(c.id, { ...c, replies: [] }));
  const roots: Comment[] = [];
  map.forEach((c) => {
    if (c.parentId && map.has(c.parentId)) {
      map.get(c.parentId)!.replies!.push(c);
    } else {
      roots.push(c);
    }
  });
  return roots;
}

export const mockComments = {
  async listByPost(postId: ID): Promise<Comment[]> {
    await delay();
    const flat = comments.filter((c) => c.postId === postId);
    return nestComments(flat);
  },
  async create(input: CreateCommentInput): Promise<Comment> {
    await delay();
    const c: Comment = {
      id: uid(),
      postId: input.postId,
      author: currentUser,
      content: input.content,
      parentId: input.parentId,
      upvotes: 1,
      downvotes: 0,
      myVote: 1,
      createdAt: now(),
    };
    comments.push(c);
    const post = posts.find((p) => p.id === input.postId);
    if (post) post.commentsCount += 1;
    return c;
  },
  async remove(id: ID): Promise<void> {
    await delay();
    const idx = comments.findIndex((c) => c.id === id);
    if (idx >= 0) comments.splice(idx, 1);
  },
  async vote(id: ID, value: -1 | 0 | 1): Promise<Comment> {
    await delay(100);
    const c = comments.find((x) => x.id === id);
    if (!c) throw new Error('Comment not found');
    const prev = c.myVote ?? 0;
    if (prev === 1) c.upvotes -= 1;
    if (prev === -1) c.downvotes -= 1;
    if (value === 1) c.upvotes += 1;
    if (value === -1) c.downvotes += 1;
    c.myVote = value;
    return c;
  },
};

// ---------- Mock users ----------
export const mockUsers = {
  async getByUsername(username: string): Promise<User> {
    await delay();
    const u = users.find((x) => x.username === username);
    if (!u) throw new Error('User not found');
    return u;
  },
  async updateMe(patch: Partial<Pick<User, 'displayName' | 'bio' | 'avatarUrl'>>): Promise<User> {
    await delay();
    Object.assign(currentUser, patch);
    return currentUser;
  },
  async follow(id: ID): Promise<User> {
    await delay();
    const u = users.find((x) => x.id === id);
    if (!u) throw new Error('User not found');
    u.followersCount += 1;
    return u;
  },
  async unfollow(id: ID): Promise<User> {
    await delay();
    const u = users.find((x) => x.id === id);
    if (!u) throw new Error('User not found');
    u.followersCount = Math.max(0, u.followersCount - 1);
    return u;
  },
  async search(q: string): Promise<User[]> {
    await delay();
    const k = q.toLowerCase();
    return users.filter((u) => u.username.toLowerCase().includes(k) || u.displayName.toLowerCase().includes(k));
  },
};

// ---------- Mock communities ----------
export const mockCommunities = {
  async list(): Promise<Community[]> {
    await delay();
    return [...communities];
  },
  async getByName(name: string): Promise<Community> {
    await delay();
    const c = communities.find((x) => x.name === name);
    if (!c) throw new Error('Community not found');
    return c;
  },
  async join(id: ID): Promise<Community> {
    await delay();
    const c = communities.find((x) => x.id === id);
    if (!c) throw new Error('Community not found');
    if (!c.isJoined) {
      c.isJoined = true;
      c.membersCount += 1;
    }
    return c;
  },
  async leave(id: ID): Promise<Community> {
    await delay();
    const c = communities.find((x) => x.id === id);
    if (!c) throw new Error('Community not found');
    if (c.isJoined) {
      c.isJoined = false;
      c.membersCount = Math.max(0, c.membersCount - 1);
    }
    return c;
  },
};

// ---------- Mock messages ----------
function refreshConversationLast(conversationId: ID) {
  const conv = conversations.find((c) => c.id === conversationId);
  if (!conv) return;
  const msgs = messages.filter((m) => m.conversationId === conversationId);
  conv.lastMessage = msgs[msgs.length - 1];
  conv.updatedAt = conv.lastMessage?.createdAt ?? conv.updatedAt;
}
conversations.forEach((c) => refreshConversationLast(c.id));

export const mockMessages = {
  async listConversations(): Promise<Conversation[]> {
    await delay();
    return [...conversations].sort((a, b) => +new Date(b.updatedAt) - +new Date(a.updatedAt));
  },
  async listMessages(conversationId: ID): Promise<Message[]> {
    await delay();
    return messages.filter((m) => m.conversationId === conversationId);
  },
  async send(conversationId: ID, content: string): Promise<Message> {
    await delay(120);
    const msg: Message = {
      id: uid(),
      conversationId,
      senderId: currentUser.id,
      content,
      createdAt: now(),
      read: true,
    };
    messages.push(msg);
    refreshConversationLast(conversationId);
    return msg;
  },
  async startConversation(participantId: ID): Promise<Conversation> {
    await delay();
    const existing = conversations.find(
      (c) => c.participants.length === 2 && c.participants.some((p) => p.id === participantId) && c.participants.some((p) => p.id === currentUser.id),
    );
    if (existing) return existing;
    const other = users.find((u) => u.id === participantId);
    if (!other) throw new Error('User not found');
    const conv: Conversation = {
      id: uid(),
      participants: [currentUser, other],
      unreadCount: 0,
      updatedAt: now(),
    };
    conversations.unshift(conv);
    return conv;
  },
};

// ---------- Mock notifications ----------
export const mockNotifications = {
  async list(): Promise<Notification[]> {
    await delay();
    return [...notifications].sort((a, b) => +new Date(b.createdAt) - +new Date(a.createdAt));
  },
  async markRead(id: ID): Promise<Notification> {
    await delay(100);
    const n = notifications.find((x) => x.id === id);
    if (!n) throw new Error('Notification not found');
    n.read = true;
    return n;
  },
  async markAllRead(): Promise<void> {
    await delay(100);
    notifications = notifications.map((n) => ({ ...n, read: true }));
  },
};
