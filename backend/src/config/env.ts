import 'dotenv/config';

/** 集中管理环境变量。新增配置项请在这里加，不要在业务代码里直接读 process.env。 */
export const env = {
  PORT: Number(process.env.PORT ?? 4000),
  NODE_ENV: process.env.NODE_ENV ?? 'development',
  CORS_ORIGINS: (process.env.CORS_ORIGINS ?? 'http://localhost:5173')
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean),
  JWT_SECRET: process.env.JWT_SECRET ?? 'dev-secret',
  DATABASE_URL: process.env.DATABASE_URL ?? '',
};

export const isProd = env.NODE_ENV === 'production';
