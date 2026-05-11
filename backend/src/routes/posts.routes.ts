import { Router } from 'express';
import { HttpError } from '@symphony/middleware';
import { asyncHandler } from '../utils/asyncHandler.js';
import { optionalAuth, requireAuth } from '../auth.js';

/**
 * 帖子路由
 *   GET    /posts?cursor=&communityId=&authorId=&sort=  -> Paginated<Post>
 *   GET    /posts/:id                                   -> Post
 *   POST   /posts          body: CreatePostInput        -> Post
 *   DELETE /posts/:id                                   -> 204
 *   POST   /posts/:id/vote body: { value: -1|0|1 }      -> Post
 */
const router = Router();

router.get(
  '/',
  optionalAuth,
  asyncHandler(async (_req, _res) => {
    throw HttpError.internal('TODO: implement posts.list');
  }),
);

router.get(
  '/:id',
  optionalAuth,
  asyncHandler(async (_req, _res) => {
    throw HttpError.internal('TODO: implement posts.getById');
  }),
);

router.post(
  '/',
  requireAuth,
  asyncHandler(async (_req, _res) => {
    throw HttpError.internal('TODO: implement posts.create');
  }),
);

router.delete(
  '/:id',
  requireAuth,
  asyncHandler(async (_req, _res) => {
    throw HttpError.internal('TODO: implement posts.remove');
  }),
);

router.post(
  '/:id/vote',
  requireAuth,
  asyncHandler(async (_req, _res) => {
    throw HttpError.internal('TODO: implement posts.vote');
  }),
);

export default router;
