/** 业务层抛出 HttpError，统一被 errorHandler 捕获并格式化响应 */
export class HttpError extends Error {
  constructor(public status: number, message: string, public details?: unknown) {
    super(message);
  }

  static badRequest(msg = 'Bad request', details?: unknown) {
    return new HttpError(400, msg, details);
  }
  static unauthorized(msg = 'Unauthorized') {
    return new HttpError(401, msg);
  }
  static forbidden(msg = 'Forbidden') {
    return new HttpError(403, msg);
  }
  static notFound(msg = 'Not found') {
    return new HttpError(404, msg);
  }
  static conflict(msg = 'Conflict') {
    return new HttpError(409, msg);
  }
  static internal(msg = 'Internal server error') {
    return new HttpError(500, msg);
  }
}
