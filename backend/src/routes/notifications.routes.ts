import { Router } from 'express';
import { HttpError } from '@symphony/middleware';
import { asyncHandler } from '../utils/asyncHandler.js';
import { requireAuth } from '../auth.js';

/**
 * 通知路由（全部需要登录）
 *   GET  /notifications                  -> Notification[]
 *   POST /notifications/:id/read         -> Notification
 *   POST /notifications/read-all         -> 204
 */
const router = Router();
router.use(requireAuth);

router.get(
  '/',
  asyncHandler(async (_req, _res) => {
    throw HttpError.internal('TODO: implement notifications.list');
  }),
);

router.post(
  '/read-all',
  asyncHandler(async (_req, res) => {
    res.status(204).end();
  }),
);

router.post(
  '/:id/read',
  asyncHandler(async (_req, _res) => {
    throw HttpError.internal('TODO: implement notifications.markRead');
  }),
);

export default router;
