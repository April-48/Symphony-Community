import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export type ThemePref = 'light' | 'dark' | 'system';
export type Resolved = 'light' | 'dark';

interface ThemeState {
  pref: ThemePref;
  resolved: Resolved;
  setPref: (p: ThemePref) => void;
  cyclePref: () => void;
}

function systemTheme(): Resolved {
  if (typeof window === 'undefined') return 'dark';
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

function resolve(p: ThemePref): Resolved {
  return p === 'system' ? systemTheme() : p;
}

function applyToDom(r: Resolved) {
  if (typeof document === 'undefined') return;
  document.documentElement.classList.toggle('dark', r === 'dark');
}

export const useThemeStore = create<ThemeState>()(
  persist(
    (set, get) => ({
      pref: 'system',
      resolved: typeof window === 'undefined' ? 'dark' : systemTheme(),

      setPref(p) {
        const r = resolve(p);
        applyToDom(r);
        set({ pref: p, resolved: r });
      },

      cyclePref() {
        const order: ThemePref[] = ['light', 'dark', 'system'];
        const next = order[(order.indexOf(get().pref) + 1) % order.length];
        get().setPref(next);
      },
    }),
    {
      name: 'symphony.theme',
      partialize: (s) => ({ pref: s.pref }),
      onRehydrateStorage: () => (state) => {
        // Once persisted pref is loaded, re-resolve in case system changed.
        if (!state) return;
        const r = resolve(state.pref);
        applyToDom(r);
        state.resolved = r;
      },
    },
  ),
);

/** Wire up listener so 'system' preference reacts to OS-level changes. */
export function initThemeWatcher() {
  if (typeof window === 'undefined') return;
  const mql = window.matchMedia('(prefers-color-scheme: dark)');
  const handler = () => {
    const { pref, setPref } = useThemeStore.getState();
    if (pref === 'system') setPref('system');
  };
  mql.addEventListener?.('change', handler);
}
