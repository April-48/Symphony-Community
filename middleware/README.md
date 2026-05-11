# @symphony/middleware

业务无关的 Express 中间件集合。供 `backend/`（以及之后可能新增的服务）通过 npm workspace 引用。

## 包含

| 导出 | 类型 | 说明 |
| --- | --- | --- |
| `requestId` | RequestHandler | 注入 `req.requestId`，回写 `X-Request-Id` |
| `requestLogger` | RequestHandler | `METHOD URL STATUS DURATION [requestId]` |
| `notFound` | RequestHandler | 兜底 404 |
| `createCorsMiddleware({ origins })` | factory | CORS 白名单 |
| `createAuthMiddleware({ verify })` | factory | 返回 `{ requireAuth, optionalAuth }` |
| `createErrorHandler({ exposeStack })` | factory | 全局错误格式化 |
| `HttpError` | class | 统一业务错误：`HttpError.unauthorized()` 等 |

## 设计原则

- **不读 `process.env`**：所有配置由 consumer 通过工厂函数传入，便于测试和复用。
- **不耦合具体鉴权方案**：`createAuthMiddleware` 接受 `verify(token)` 函数，consumer 决定用 JWT / session / OAuth。
- **统一错误**：业务代码任何地方 `throw HttpError.xxx(msg)`，由 errorHandler 捕获并格式化成 `{ error: { message }, requestId }`。

## 使用示例（在 backend/src/app.ts 中）

```ts
import {
  requestId,
  requestLogger,
  notFound,
  createCorsMiddleware,
  createAuthMiddleware,
  createErrorHandler,
} from '@symphony/middleware';

const corsMiddleware = createCorsMiddleware({ origins: env.CORS_ORIGINS });
const { requireAuth, optionalAuth } = createAuthMiddleware({
  verify: async (token) => {
    // TODO: jwt.verify(token, env.JWT_SECRET) 等
    return { id: 'u1' };
  },
});
const errorHandler = createErrorHandler({ exposeStack: !isProd });

app.use(requestId);
app.use(requestLogger);
app.use(corsMiddleware);
app.use(express.json());
app.use('/api', apiRouter);
app.use(notFound);
app.use(errorHandler);
```

## 目录结构

```
middleware/
├── package.json
├── tsconfig.json
├── README.md
└── src/
    ├── index.ts          # 统一导出
    ├── requestId.ts
    ├── requestLogger.ts
    ├── cors.ts
    ├── auth.ts
    ├── notFound.ts
    ├── errorHandler.ts
    └── httpError.ts
```
