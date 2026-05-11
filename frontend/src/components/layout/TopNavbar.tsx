import { FormEvent, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Avatar } from '@/components/common/Avatar';
import { Button } from '@/components/common/Button';
import { ThemeToggle } from '@/components/common/ThemeToggle';
import { BellIcon, MessageIcon, PlusIcon, SearchIcon } from '@/components/common/Icon';
import { useAuthStore } from '@/store/authStore';
import { Logo } from './Logo';

export function TopNavbar() {
  const user = useAuthStore((s) => s.user);
  const logout = useAuthStore((s) => s.logout);
  const navigate = useNavigate();
  const [q, setQ] = useState('');

  const submitSearch = (e: FormEvent) => {
    e.preventDefault();
    if (!q.trim()) return;
    navigate(`/search?q=${encodeURIComponent(q.trim())}`);
  };

  return (
    <header className="sticky top-0 z-30 glass border-b border-slate-200/80 dark:border-line">
      <div className="mx-auto flex h-14 max-w-7xl items-center gap-4 px-4">
        <Logo />

        <form onSubmit={submitSearch} className="relative ml-2 flex-1 max-w-xl">
          <SearchIcon className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 dark:text-ink-subtle" />
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            type="search"
            placeholder="Search people, posts, communities…"
            className="w-full rounded-lg border border-slate-200 bg-white text-slate-900 shadow-sm py-2 pl-10 pr-12 text-sm placeholder:text-slate-400 focus:border-brand-500/50 focus:outline-none focus:ring-2 focus:ring-brand-500/25 dark:border-line dark:bg-surface-2 dark:text-ink dark:placeholder:text-ink-subtle/70 dark:shadow-none dark:focus:border-brand-400/60 transition"
          />
          <kbd className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 hidden md:block font-mono text-[10px] text-slate-500 bg-slate-100 border border-slate-200 rounded px-1.5 py-0.5 dark:text-ink-subtle dark:bg-surface-2 dark:border-line">
            ⌘K
          </kbd>
        </form>

        <nav className="ml-auto flex items-center gap-1">
          <ThemeToggle />
          {user ? (
            <>
              <Link
                to="/"
                title="New post"
                className="rounded-lg p-2 text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-ink-muted dark:hover:bg-ink/[0.05] dark:hover:text-ink transition"
              >
                <PlusIcon />
              </Link>
              <Link
                to="/messages"
                title="Messages"
                className="rounded-lg p-2 text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-ink-muted dark:hover:bg-ink/[0.05] dark:hover:text-ink transition"
              >
                <MessageIcon />
              </Link>
              <Link
                to="/notifications"
                title="Notifications"
                className="relative rounded-lg p-2 text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-ink-muted dark:hover:bg-ink/[0.05] dark:hover:text-ink transition"
              >
                <BellIcon />
                <span className="absolute top-1.5 right-1.5 h-1.5 w-1.5 rounded-full bg-brand-400 animate-pulse-soft" />
              </Link>
              <div className="ml-1 flex items-center gap-2 pl-2 border-l border-slate-200 dark:border-line">
                <Link to={`/u/${user.username}`}>
                  <Avatar src={user.avatarUrl} alt={user.displayName} size={30} />
                </Link>
                <Button variant="ghost" size="sm" onClick={logout}>
                  Sign out
                </Button>
              </div>
            </>
          ) : (
            <>
              <Link to="/login">
                <Button variant="ghost" size="sm">Sign in</Button>
              </Link>
              <Link to="/register">
                <Button size="sm">Get started</Button>
              </Link>
            </>
          )}
        </nav>
      </div>
    </header>
  );
}
