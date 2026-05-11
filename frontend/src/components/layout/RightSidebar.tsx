import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Card } from '@/components/common/Card';
import { Button } from '@/components/common/Button';
import { api } from '@/api';
import type { Community } from '@/types';
import { formatCount } from '@/utils/format';

const TICKER_ITEMS = [
  { icon: '↑', text: 'morgan upvoted "useOptimistic in production"' },
  { icon: '✦', text: 'kira shipped a new logo to r/design' },
  { icon: '+', text: 'devon joined r/frontend' },
  { icon: '◇', text: 'alice published a thread in r/startups' },
  { icon: '✉', text: 'morgan sent you a message' },
  { icon: '★', text: 'r/machinelearning gained 320 members today' },
];

function LiveTicker() {
  // Duplicate items so the loop seamlessly wraps
  const items = [...TICKER_ITEMS, ...TICKER_ITEMS];
  return (
    <Card className="p-0 overflow-hidden">
      <div className="flex items-center gap-2 px-4 py-2 hairline-b">
        <span className="relative flex h-2 w-2">
          <span className="absolute inset-0 rounded-full bg-emerald-400 animate-ping opacity-60" />
          <span className="relative h-2 w-2 rounded-full bg-emerald-400" />
        </span>
        <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-slate-500 dark:text-ink-subtle">
          Live activity
        </span>
      </div>
      <div className="relative h-9 overflow-hidden bg-slate-50/90 dark:bg-surface-2/30">
        <div className="absolute inset-y-0 left-0 w-10 bg-gradient-to-r from-white via-white/95 to-transparent z-10 pointer-events-none dark:from-surface-1 dark:via-surface-1/95" />
        <div className="absolute inset-y-0 right-0 w-10 bg-gradient-to-l from-white via-white/95 to-transparent z-10 pointer-events-none dark:from-surface-1 dark:via-surface-1/95" />
        <ul className="flex h-full items-center gap-8 whitespace-nowrap animate-marquee will-change-transform">
          {items.map((it, i) => (
            <li key={i} className="flex items-center gap-2 text-xs text-slate-600 dark:text-ink-muted">
              <span className="font-mono text-brand-600 dark:text-brand-400">{it.icon}</span>
              <span>{it.text}</span>
            </li>
          ))}
        </ul>
      </div>
    </Card>
  );
}

export function RightSidebar() {
  const [communities, setCommunities] = useState<Community[]>([]);

  useEffect(() => {
    api.communities.list().then(setCommunities).catch(() => undefined);
  }, []);

  return (
    <aside className="hidden w-72 flex-shrink-0 xl:block">
      <div className="sticky top-20 space-y-4">
        <LiveTicker />

        <Card className="p-4">
          <div className="mb-3 flex items-center justify-between">
            <h3 className="text-[10px] font-semibold uppercase tracking-[0.2em] text-slate-500 dark:text-ink-subtle">
              Trending communities
            </h3>
            <span className="mono-tag">live</span>
          </div>
          <ul className="space-y-3">
            {communities.slice(0, 5).map((c) => (
              <li key={c.id} className="flex items-center gap-3">
                <img
                  src={c.iconUrl}
                  alt={c.name}
                  className="h-9 w-9 rounded-lg bg-slate-100 ring-1 ring-slate-200 dark:bg-surface-2 dark:ring-line"
                />
                <div className="min-w-0 flex-1">
                  <Link
                    to={`/c/${c.name}`}
                    className="block truncate text-sm font-semibold text-slate-900 hover:text-brand-700 dark:text-ink dark:hover:text-brand-300 transition"
                  >
                    {c.displayName}
                  </Link>
                  <p className="mono-tag">{formatCount(c.membersCount)} members</p>
                </div>
                <Button size="sm" variant={c.isJoined ? 'outline' : 'primary'}>
                  {c.isJoined ? 'Joined' : 'Join'}
                </Button>
              </li>
            ))}
          </ul>
        </Card>

        <Card className="p-4">
          <h3 className="mb-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-slate-500 dark:text-ink-subtle">
            What's new
          </h3>
          <ul className="space-y-2 text-xs text-slate-600 dark:text-ink-muted">
            <li>
              <span className="mono-tag mr-2 text-brand-500 dark:text-brand-300">v0.1</span>
              Optimistic voting + nested comments shipped.
            </li>
            <li>
              <span className="mono-tag mr-2 text-accent-500 dark:text-accent-400">soon</span>
              Realtime messages over WebSocket.
            </li>
            <li>
              <span className="mono-tag mr-2 text-slate-500 dark:text-ink-subtle">soon</span>
              Markdown editor with code blocks.
            </li>
          </ul>
        </Card>

        <p className="px-2 text-[11px] text-slate-500 dark:text-ink-subtle leading-5">
          © 2026 Symphony · Terms · Privacy · API Docs
        </p>
      </div>
    </aside>
  );
}
