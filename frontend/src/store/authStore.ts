import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { User } from '@/types';
import { api, setToken } from '@/api';

interface AuthState {
  user: User | null;
  token: string | null;
  loading: boolean;
  error: string | null;

  login: (username: string, password: string) => Promise<void>;
  register: (username: string, password: string, displayName: string) => Promise<void>;
  logout: () => Promise<void>;
  refreshMe: () => Promise<void>;
  setUser: (user: User) => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      token: null,
      loading: false,
      error: null,

      async login(username, password) {
        set({ loading: true, error: null });
        try {
          const session = await api.auth.login({ username, password });
          setToken(session.token);
          set({ user: session.user, token: session.token, loading: false });
        } catch (e) {
          set({ loading: false, error: (e as Error).message ?? '登录失败' });
          throw e;
        }
      },

      async register(username, password, displayName) {
        set({ loading: true, error: null });
        try {
          const session = await api.auth.register({ username, password, displayName });
          setToken(session.token);
          set({ user: session.user, token: session.token, loading: false });
        } catch (e) {
          set({ loading: false, error: (e as Error).message ?? '注册失败' });
          throw e;
        }
      },

      async logout() {
        await api.auth.logout().catch(() => undefined);
        setToken(null);
        set({ user: null, token: null });
      },

      async refreshMe() {
        try {
          const user = await api.auth.me();
          set({ user });
        } catch {
          /* ignore */
        }
      },

      setUser(user) {
        set({ user });
      },
    }),
    {
      name: 'symphony.auth',
      partialize: (s) => ({ user: s.user, token: s.token }),
    },
  ),
);
