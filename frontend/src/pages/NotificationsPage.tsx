import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Avatar } from '@/components/common/Avatar';
import { Button } from '@/components/common/Button';
import { Card } from '@/components/common/Card';
import { PageSpinner } from '@/components/common/Spinner';
import { api } from '@/api';
import type { Notification } from '@/types';
import { cn } from '@/utils/cn';
import { formatRelativeTime } from '@/utils/format';

const ICONS: Record<Notification['type'], { glyph: string; tone: string }> = {
  like:    { glyph: '↑', tone: 'text-brand-500 dark:text-brand-300 bg-brand-500/15' },
  comment: { glyph: '💬', tone: 'text-accent-500 dark:text-accent-400 bg-accent-500/15' },
  follow:  { glyph: '+', tone: 'text-emerald-500 dark:text-emerald-400 bg-emerald-500/15' },
  mention: { glyph: '@', tone: 'text-amber-500 dark:text-amber-300 bg-amber-500/15' },
  message: { glyph: '✉', tone: 'text-sky-500 dark:text-sky-300 bg-sky-500/15' },
  system:  { glyph: '★', tone: 'text-ink-muted bg-ink/10' },
};

export function NotificationsPage() {
  const [items, setItems] = useState<Notification[] | null>(null);

  useEffect(() => {
    api.notifications.list().then(setItems);
  }, []);

  const markAll = async () => {
    await api.notifications.markAllRead();
    setItems((cur) => cur?.map((n) => ({ ...n, read: true })) ?? null);
  };

  const markOne = async (id: string) => {
    const updated = await api.notifications.markRead(id);
    setItems((cur) => cur?.map((n) => (n.id === id ? updated : n)) ?? null);
  };

  if (!items) return <PageSpinner />;
  const unread = items.filter((n) => !n.read).length;

  return (
    <>
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-ink">Notifications</h1>
          <p className="mono-tag mt-1">{unread} unread</p>
        </div>
        <Button size="sm" variant="ghost" onClick={markAll}>
          Mark all read
        </Button>
      </div>
      <Card className="divide-y divide-line">
        {items.length === 0 && (
          <div className="p-10 text-center text-sm text-ink-subtle">You're all caught up.</div>
        )}
        {items.map((n, i) => {
          const link = n.targetPostId ? `/p/${n.targetPostId}` : n.actor ? `/u/${n.actor.username}` : '#';
          const icon = ICONS[n.type];
          return (
            <Link
              key={n.id}
              to={link}
              onClick={() => !n.read && markOne(n.id)}
              style={{ animationDelay: `${Math.min(i, 8) * 40}ms` }}
              className={cn(
                'flex items-start gap-3 p-4 transition hover:bg-ink/[0.03] animate-fade-up',
                !n.read && 'bg-brand-500/[0.06]',
              )}
            >
              <span
                className={cn(
                  'flex h-8 w-8 shrink-0 items-center justify-center rounded-lg font-mono text-sm',
                  icon.tone,
                )}
              >
                {icon.glyph}
              </span>
              {n.actor ? (
                <Avatar src={n.actor.avatarUrl} alt={n.actor.displayName} size={32} />
              ) : (
                <div className="h-8 w-8" />
              )}
              <div className="min-w-0 flex-1">
                <p className="text-sm text-ink-muted">
                  {n.actor && <span className="font-medium text-ink">{n.actor.displayName}</span>} {n.text}
                </p>
                <p className="mono-tag mt-0.5">{formatRelativeTime(n.createdAt)}</p>
              </div>
              {!n.read && (
                <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-brand-400 shadow-[0_0_10px_rgba(34,211,238,0.7)]" />
              )}
            </Link>
          );
        })}
      </Card>
    </>
  );
}
