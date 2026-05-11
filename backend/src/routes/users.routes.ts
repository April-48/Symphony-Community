import { Router } from 'express';
import { HttpError } from '@symphony/middleware';
import { asyncHandler } from '../utils/asyncHandler.js';
import { optionalAuth, requireAuth } from '../auth.js';

/**
 * 用户路由
 *   GET   /users/:username           -> User
 *   PATCH /users/me  body: Partial<User>  -> User
 *   POST  /users/:id/follow          -> User
 *   POST  /users/:id/unfollow        -> User
 */
const router = Router();

router.patch(
  '/me',
  requireAuth,
  asyncHandler(async (_req, _res) => {
    throw HttpError.internal('TODO: implement users.updateMe');
  }),
);

router.get(
  '/:username',
  optionalAuth,
  asyncHandler(async (_req, _res) => {
    throw HttpError.internal('TODO: implement users.getByUsername');
  }),
);

router.post(
  '/:id/follow',
  requireAuth,
  asyncHandler(async (_req, _res) => {
    throw HttpError.internal('TODO: implement users.follow');
  }),
);

router.post(
  '/:id/unfollow',
  requireAuth,
  asyncHandler(async (_req, _res) => {
    throw HttpError.internal('TODO: implement users.unfollow');
  }),
);

export default router;
