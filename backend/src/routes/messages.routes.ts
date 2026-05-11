import { Router } from 'express';
import { HttpError } from '@symphony/middleware';
import { asyncHandler } from '../utils/asyncHandler.js';
import { requireAuth } from '../auth.js';

/**
 * 私信路由（全部需要登录）
 *   GET  /conversations                                 -> Conversation[]
 *   POST /conversations  body: { participantId }        -> Conversation
 *   GET  /conversations/:id/messages                    -> Message[]
 *   POST /conversations/:id/messages  body: { content } -> Message
 */
const router = Router();
router.use(requireAuth);

router.get(
  '/',
  asyncHandler(async (_req, _res) => {
    throw HttpError.internal('TODO: implement messages.listConversations');
  }),
);

router.post(
  '/',
  asyncHandler(async (_req, _res) => {
    throw HttpError.internal('TODO: implement messages.startConversation');
  }),
);

router.get(
  '/:id/messages',
  asyncHandler(async (_req, _res) => {
    throw HttpError.internal('TODO: implement messages.listMessages');
  }),
);

router.post(
  '/:id/messages',
  asyncHandler(async (_req, _res) => {
    throw HttpError.internal('TODO: implement messages.send');
  }),
);

export default router;
