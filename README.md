# Symphony Community

参考 Facebook / Reddit 的社交网站。npm workspaces monorepo，由三个独立子项目组成：

```
Symphony-Community/
├── frontend/      # React + TypeScript + Vite + Tailwind
├── backend/       # Express + TypeScript（业务路由 / controllers / services / db）
└── middleware/    # @symphony/middleware：与业务无关的 Express 中间件包
```

`backend` 通过 `@symphony/middleware` 引用 `middleware`，npm workspaces 自动建好软链。
两边的领域类型 (`User / Post / Comment / ...`) 字段对齐，方便后端按前端契约直接实现。

## 快速开始

在仓库根目录装一次依赖（workspaces 会同时装好 frontend / backend / middleware）：

```bash
npm install
```

然后开两个终端：

```bash
# 终端 1：前端
npm run dev:frontend          # http://localhost:5173

# 终端 2：后端（之后写实现时启动）
cd backend && cp .env.example .env
npm run dev:backend            # http://localhost:4000
```

健康检查：`curl http://localhost:4000/api/health`

### 让前端连真实后端

修改 `frontend/.env.local`：

```
VITE_API_BASE_URL=http://localhost:4000/api
```

前端会自动从 mock 切换到真实后端，无需改前端代码。

## 目录速览

### frontend/

```
src/
  api/             # 所有 HTTP API（每个资源一个文件，文件顶部写明后端契约）
  mock/            # 本地 mock 数据 + 与 API 同名实现
  types/           # 全局领域类型
  store/           # zustand 状态管理
  hooks/
  utils/
  components/
    common/        # Avatar / Button / Card / Input / Modal / Spinner / Icon
    layout/        # AppLayout / TopNavbar / LeftSidebar / RightSidebar
    feed/          # PostCard / CreatePostBox / CommentItem / CommentInput
  pages/           # 每个 page 一个文件
  router.tsx       # 路由集中在此
```

### backend/

```
src/
  index.ts         # 入口
  app.ts           # 装配 express app（拼装 @symphony/middleware + 路由）
  auth.ts          # 用 createAuthMiddleware 装出 requireAuth/optionalAuth 给路由用
  config/env.ts    # 环境变量
  routes/          # 路由层（每个资源一个文件，全部对齐 frontend/src/api/*）
  controllers/     # 控制器层（之后写）
  services/        # 业务逻辑层（之后写）
  db/              # 数据访问层（之后接 Prisma/Drizzle）
  types/
    index.ts       # 与 frontend/src/types/index.ts 对齐
    express.d.ts   # 扩展 Express.Request.user
  utils/
    asyncHandler.ts
```

### middleware/

```
src/
  index.ts         # 统一导出
  requestId.ts     # 注入 X-Request-Id
  requestLogger.ts # 请求日志
  cors.ts          # createCorsMiddleware({ origins })
  auth.ts          # createAuthMiddleware({ verify })
  notFound.ts      # 404
  errorHandler.ts  # createErrorHandler({ exposeStack })
  httpError.ts     # 统一业务错误类
```

详细说明分别见 [`frontend/README`](./frontend/README.md)、[`backend/README`](./backend/README.md)、[`middleware/README`](./middleware/README.md)。

## 开发约定

- **每个 page、每个 API 资源、每个中间件 一个文件**：方便单独编辑。
- **前后端字段以 `*/types/index.ts` 为准**，两边保持同步。
- **新增页面**：`frontend/src/pages/XxxPage.tsx` + `frontend/src/router.tsx` 加一行。
- **新增接口**：先在 `frontend/src/api/<resource>.ts` 加方法（带后端契约注释），再在 `backend/src/routes/<resource>.routes.ts` 实现。
- **新增中间件**：写在 `middleware/src/`，从 `index.ts` 导出，backend 直接 `import { ... } from '@symphony/middleware'`。
