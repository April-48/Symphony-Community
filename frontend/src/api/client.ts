import axios, { AxiosError, AxiosRequestConfig } from 'axios';

/**
 * 统一的 HTTP 客户端
 * --------------------------------------------------------------
 * 后端接入方式：
 *   1. 在 .env.local 中设置 VITE_API_BASE_URL=https://your-api.example.com
 *   2. 后端实现 src/api/* 中声明的所有 endpoint
 *   3. 前端不需要做任何额外修改即可切换到真实后端
 *
 * 当 VITE_API_BASE_URL 为空时，会走 src/mock 中的本地 mock 实现，
 * 详见 src/api/index.ts。
 */

export const API_BASE_URL = import.meta.env.VITE_API_BASE_URL ?? '';
export const USE_MOCK = !API_BASE_URL;

const TOKEN_STORAGE_KEY = 'symphony.token';

export function getToken(): string | null {
  return localStorage.getItem(TOKEN_STORAGE_KEY);
}

export function setToken(token: string | null) {
  if (token) localStorage.setItem(TOKEN_STORAGE_KEY, token);
  else localStorage.removeItem(TOKEN_STORAGE_KEY);
}

const http = axios.create({
  baseURL: API_BASE_URL,
  timeout: 15000,
});

http.interceptors.request.use((config) => {
  const token = getToken();
  if (token) {
    config.headers = config.headers ?? {};
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

http.interceptors.response.use(
  (res) => res,
  (err: AxiosError) => {
    if (err.response?.status === 401) {
      setToken(null);
      // 之后可在此跳转登录页或触发全局事件
    }
    return Promise.reject(err);
  },
);

/** 统一 GET / POST / PUT / PATCH / DELETE 包装，返回 data 字段 */
export const request = {
  get: async <T,>(url: string, config?: AxiosRequestConfig): Promise<T> =>
    (await http.get<T>(url, config)).data,
  post: async <T,>(url: string, body?: unknown, config?: AxiosRequestConfig): Promise<T> =>
    (await http.post<T>(url, body, config)).data,
  put: async <T,>(url: string, body?: unknown, config?: AxiosRequestConfig): Promise<T> =>
    (await http.put<T>(url, body, config)).data,
  patch: async <T,>(url: string, body?: unknown, config?: AxiosRequestConfig): Promise<T> =>
    (await http.patch<T>(url, body, config)).data,
  delete: async <T,>(url: string, config?: AxiosRequestConfig): Promise<T> =>
    (await http.delete<T>(url, config)).data,
};

export default http;
