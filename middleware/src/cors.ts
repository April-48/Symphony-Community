import cors from 'cors';

export interface CorsOptions {
  /** 允许的来源列表，'*' 表示允许全部 */
  origins: string[];
  credentials?: boolean;
}

/** CORS 中间件工厂。由 backend 在 app 装配阶段传入允许的 origins。 */
export function createCorsMiddleware({ origins, credentials = true }: CorsOptions) {
  return cors({
    origin: (origin, cb) => {
      if (!origin || origins.includes('*') || origins.includes(origin)) {
        cb(null, true);
      } else {
        cb(new Error(`CORS blocked: ${origin}`));
      }
    },
    credentials,
  });
}
