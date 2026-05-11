/**
 * @symphony/middleware
 * --------------------------------------------------------------
 * 与具体业务无关的 Express 中间件集合。供 backend（以及之后可能新增的服务）共用。
 *
 * 设计原则：
 *   - 中间件不直接读 process.env，所有配置通过工厂函数参数传入
 *   - 所有错误统一抛 HttpError，由 errorHandler 格式化响应
 */

export { createCorsMiddleware, type CorsOptions } from './cors.js';
export { createAuthMiddleware, type AuthOptions, type AuthUser } from './auth.js';
export { createErrorHandler, type ErrorHandlerOptions } from './errorHandler.js';
export { notFound } from './notFound.js';
export { requestId } from './requestId.js';
export { requestLogger } from './requestLogger.js';
export { HttpError } from './httpError.js';
