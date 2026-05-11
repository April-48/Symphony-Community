import { Router } from 'express';
import { HttpError } from '@symphony/middleware';
import { asyncHandler } from '../utils/asyncHandler.js';
import { optionalAuth, requireAuth } from '../auth.js';

/**
 * 评论路由
 * 注意 listByPost 挂在 /posts/:postId/comments，由 routes/index.ts 串联
 *   GET    /posts/:postId/comments                  -> Comment[]
 *   POST   /comments         body: CreateCommentInput -> Comment
 *   DELETE /comments/:id                            -> 204
 *   POST   /comments/:id/vote body: { value }       -> Comment
 */
export const commentsByPostRouter = Router({ mergeParams: true });

commentsByPostRouter.get(
  '/',
  optionalAuth,
  asyncHandler(async (_req, _res) => {
    throw HttpError.internal('TODO: implement comments.listByPost');
  }),
);

const router = Router();

router.post(
  '/',
  requireAuth,
  asyncHandler(async (_req, _res) => {
    throw HttpError.internal('TODO: implement comments.create');
  }),
);

router.delete(
  '/:id',
  requireAuth,
  asyncHandler(async (_req, _res) => {
    throw HttpError.internal('TODO: implement comments.remove');
  }),
);

router.post(
  '/:id/vote',
  requireAuth,
  asyncHandler(async (_req, _res) => {
    throw HttpError.internal('TODO: implement comments.vote');
  }),
);

export default router;
