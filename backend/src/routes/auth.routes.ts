import { Router } from 'express';
import { HttpError } from '@symphony/middleware';
import { asyncHandler } from '../utils/asyncHandler.js';
import { requireAuth } from '../auth.js';

/**
 * 认证路由
 *   POST /auth/login      body: { username, password }              -> AuthSession
 *   POST /auth/register   body: { username, password, displayName } -> AuthSession
 *   POST /auth/logout                                               -> void
 *   GET  /auth/me                                                   -> User
 */
const router = Router();

router.post(
  '/login',
  asyncHandler(async (_req, _res) => {
    throw HttpError.internal('TODO: implement login');
  }),
);

router.post(
  '/register',
  asyncHandler(async (_req, _res) => {
    throw HttpError.internal('TODO: implement register');
  }),
);

router.post(
  '/logout',
  requireAuth,
  asyncHandler(async (_req, res) => {
    res.status(204).end();
  }),
);

router.get(
  '/me',
  requireAuth,
  asyncHandler(async (req, res) => {
    res.json(req.user);
  }),
);

export default router;
