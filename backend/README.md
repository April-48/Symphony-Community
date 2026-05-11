# Symphony Backend

Express + TypeScript 后端骨架。中间件层抽到顶层 [`middleware/`](../middleware) 包里，backend 通过 `@symphony/middleware` 引用。所有路由都已就位，每个 endpoint 是 stub（返回 501），按 TODO 顺序填实现即可。

## 启动

在仓库根目录先 `npm install` 一次（workspaces 会装好所有包）。然后：

```bash
cd backend
cp .env.example .env
npm run dev          # http://localhost:4000
```

健康检查：`GET http://localhost:4000/api/health` -> `{ ok: true, ... }`

## 让前端连上来

修改 `frontend/.env.local`：

```
VITE_API_BASE_URL=http://localhost:4000/api
```

前端的 `USE_MOCK` 检测到 `VITE_API_BASE_URL` 非空后，自动切换到真实后端，不用改前端代码。

## 目录结构

```
backend/
  src/
    index.ts              # 入口：启动 HTTP server
    app.ts                # 装配 express app（中间件 + 路由 + 错误处理）
    auth.ts               # 用 @symphony/middleware 的 createAuthMiddleware 配置鉴权

    config/
      env.ts              # 集中管理环境变量

    routes/               # 路由层（每个资源一个文件）
      index.ts            # 聚合并挂在 /api 下
      auth.routes.ts
      posts.routes.ts
      comments.routes.ts
      users.routes.ts
      communities.routes.ts
      messages.routes.ts
      notifications.routes.ts
      search.routes.ts

    controllers/          # 控制器层（之后写）
    services/             # 业务逻辑层（之后写）
    db/                   # 数据访问层（之后接 Prisma/Drizzle）

    types/
      index.ts            # 与 frontend/src/types/index.ts 对齐
      express.d.ts        # 扩展 Express.Request.user

    utils/
      asyncHandler.ts     # 包裹 async route，自动 catch
```

中间件相关代码在 [`../middleware/src/`](../middleware/src/)：requestId / requestLogger / cors / auth / notFound / errorHandler / HttpError。

## 中间件加载顺序（在 `app.ts`）

```
requestId  →  requestLogger  →  cors  →  json/urlencoded
                              ↓
                         apiRouter (/api/*)
                              ↓
                       notFound  →  errorHandler
```

## 路由 → 前端 API 对应表

完全对齐 `frontend/src/api/*.ts` 中每个文件顶部注释里的 endpoint。

| Resource         | Method | Path                                          |
| ---------------- | ------ | --------------------------------------------- |
| auth             | POST   | /api/auth/login                               |
| auth             | POST   | /api/auth/register                            |
| auth             | POST   | /api/auth/logout                              |
| auth             | GET    | /api/auth/me                                  |
| posts            | GET    | /api/posts                                    |
| posts            | GET    | /api/posts/:id                                |
| posts            | POST   | /api/posts                                    |
| posts            | DELETE | /api/posts/:id                                |
| posts            | POST   | /api/posts/:id/vote                           |
| comments         | GET    | /api/posts/:postId/comments                   |
| comments         | POST   | /api/comments                                 |
| comments         | DELETE | /api/comments/:id                             |
| comments         | POST   | /api/comments/:id/vote                        |
| users            | GET    | /api/users/:username                          |
| users            | PATCH  | /api/users/me                                 |
| users            | POST   | /api/users/:id/follow                         |
| users            | POST   | /api/users/:id/unfollow                       |
| communities      | GET    | /api/communities                              |
| communities      | GET    | /api/communities/:name                        |
| communities      | POST   | /api/communities/:id/join                     |
| communities      | POST   | /api/communities/:id/leave                    |
| messages         | GET    | /api/conversations                            |
| messages         | POST   | /api/conversations                            |
| messages         | GET    | /api/conversations/:id/messages               |
| messages         | POST   | /api/conversations/:id/messages               |
| notifications    | GET    | /api/notifications                            |
| notifications    | POST   | /api/notifications/:id/read                   |
| notifications    | POST   | /api/notifications/read-all                   |
| search           | GET    | /api/search/users                             |

## 实现一个接口的标准流程

以 `GET /api/posts` 为例：

1. 在 `db/` 写好数据访问（或直接用 ORM client）
2. 在 `services/posts.service.ts` 写业务函数 `listPosts(params)`
3. 在 `controllers/posts.controller.ts` 调用 service，组装响应
4. 把 `routes/posts.routes.ts` 里对应的 stub 替换成 `postsController.list`

## 之后可加

- **数据库**：Prisma 或 Drizzle，放在 `db/`
- **真实鉴权**：在 `auth.ts` 的 `verify` 里接 `jsonwebtoken`，密码哈希用 `argon2`
- **校验**：在 routes 上加 zod / valibot middleware
- **限流**：`express-rate-limit`
- **WebSocket**：`socket.io`，新建 `src/realtime/` 目录
- **测试**：`vitest` + `supertest`
