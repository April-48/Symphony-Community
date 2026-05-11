import { Router } from 'express';
import { HttpError } from '@symphony/middleware';
import { asyncHandler } from '../utils/asyncHandler.js';
import { optionalAuth } from '../auth.js';

/**
 * 搜索路由
 *   GET /search/users?q=  -> User[]
 *   GET /search/posts?q=  -> Post[]   (后续)
 */
const router = Router();

router.get(
  '/users',
  optionalAuth,
  asyncHandler(async (_req, _res) => {
    throw HttpError.internal('TODO: implement search.users');
  }),
);

export default router;
