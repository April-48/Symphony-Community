import { useThemeStore } from '@/store/themeStore';
import { cn } from '@/utils/cn';

export function ThemeToggle({ className }: { className?: string }) {
  const pref = useThemeStore((s) => s.pref);
  const resolved = useThemeStore((s) => s.resolved);
  const cycle = useThemeStore((s) => s.cyclePref);

  const label = pref === 'system' ? `Auto (${resolved})` : pref === 'dark' ? 'Dark' : 'Light';

  return (
    <button
      type="button"
      onClick={cycle}
      title={`Theme: ${label} — click to switch`}
      aria-label={`Theme: ${label}`}
      className={cn(
        'group relative inline-flex h-9 w-9 items-center justify-center rounded-lg text-ink-muted transition hover:bg-ink/[0.04] hover:text-ink',
        className,
      )}
    >
      {/* Sun (light) */}
      <svg
        viewBox="0 0 24 24"
        className={cn(
          'absolute h-[18px] w-[18px] transition-all duration-300',
          resolved === 'light' ? 'rotate-0 scale-100 opacity-100' : 'rotate-90 scale-50 opacity-0',
        )}
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      >
        <circle cx="12" cy="12" r="4" />
        <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" />
      </svg>
      {/* Moon (dark) */}
      <svg
        viewBox="0 0 24 24"
        className={cn(
          'absolute h-[18px] w-[18px] transition-all duration-300',
          resolved === 'dark' ? 'rotate-0 scale-100 opacity-100' : '-rotate-90 scale-50 opacity-0',
        )}
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" />
      </svg>
      {/* "system" hint chip */}
      {pref === 'system' && (
        <span className="absolute -bottom-0.5 -right-0.5 h-1.5 w-1.5 rounded-full bg-brand-400 shadow-[0_0_6px_rgba(34,211,238,0.8)]" />
      )}
    </button>
  );
}
