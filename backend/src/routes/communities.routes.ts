import { Router } from 'express';
import { HttpError } from '@symphony/middleware';
import { asyncHandler } from '../utils/asyncHandler.js';
import { optionalAuth, requireAuth } from '../auth.js';

/**
 * 社区路由
 *   GET  /communities              -> Community[]
 *   GET  /communities/:name        -> Community
 *   POST /communities/:id/join     -> Community
 *   POST /communities/:id/leave    -> Community
 */
const router = Router();

router.get(
  '/',
  optionalAuth,
  asyncHandler(async (_req, _res) => {
    throw HttpError.internal('TODO: implement communities.list');
  }),
);

router.get(
  '/:name',
  optionalAuth,
  asyncHandler(async (_req, _res) => {
    throw HttpError.internal('TODO: implement communities.getByName');
  }),
);

router.post(
  '/:id/join',
  requireAuth,
  asyncHandler(async (_req, _res) => {
    throw HttpError.internal('TODO: implement communities.join');
  }),
);

router.post(
  '/:id/leave',
  requireAuth,
  asyncHandler(async (_req, _res) => {
    throw HttpError.internal('TODO: implement communities.leave');
  }),
);

export default router;
