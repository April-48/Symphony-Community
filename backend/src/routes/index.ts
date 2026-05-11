import { Router } from 'express';
import authRoutes from './auth.routes.js';
import postsRoutes from './posts.routes.js';
import commentsRoutes, { commentsByPostRouter } from './comments.routes.js';
import usersRoutes from './users.routes.js';
import communitiesRoutes from './communities.routes.js';
import messagesRoutes from './messages.routes.js';
import notificationsRoutes from './notifications.routes.js';
import searchRoutes from './search.routes.js';

/** 所有 API 路由的总入口，挂在 /api 下，由 app.ts 装载 */
export const apiRouter = Router();

apiRouter.get('/health', (_req, res) => {
  res.json({ ok: true, time: new Date().toISOString() });
});

apiRouter.use('/auth', authRoutes);

apiRouter.use('/posts', postsRoutes);
apiRouter.use('/posts/:postId/comments', commentsByPostRouter);

apiRouter.use('/comments', commentsRoutes);
apiRouter.use('/users', usersRoutes);
apiRouter.use('/communities', communitiesRoutes);
apiRouter.use('/conversations', messagesRoutes);
apiRouter.use('/notifications', notificationsRoutes);
apiRouter.use('/search', searchRoutes);
