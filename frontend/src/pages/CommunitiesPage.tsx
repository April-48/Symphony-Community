import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Card } from '@/components/common/Card';
import { Button } from '@/components/common/Button';
import { PageSpinner } from '@/components/common/Spinner';
import { api } from '@/api';
import type { Community } from '@/types';
import { formatCount } from '@/utils/format';

export function CommunitiesPage() {
  const [items, setItems] = useState<Community[] | null>(null);

  useEffect(() => {
    api.communities.list().then(setItems);
  }, []);

  const toggleJoin = async (c: Community) => {
    const updated = c.isJoined ? await api.communities.leave(c.id) : await api.communities.join(c.id);
    setItems((cur) => cur?.map((x) => (x.id === updated.id ? updated : x)) ?? null);
  };

  if (!items) return <PageSpinner />;

  return (
    <>
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-ink">Discover communities</h1>
        <p className="mt-1 text-sm text-ink-muted">Join the rooms where your people are talking.</p>
      </div>
      <div className="grid gap-3 sm:grid-cols-2">
        {items.map((c, i) => (
          <div
            key={c.id}
            className="animate-fade-up"
            style={{ animationDelay: `${Math.min(i, 8) * 60}ms` }}
          >
            <Card hoverable className="p-4 flex gap-3 items-start">
              <img
                src={c.iconUrl}
                alt={c.name}
                className="h-12 w-12 rounded-lg bg-surface-2 ring-1 ring-line"
              />
              <div className="min-w-0 flex-1">
                <Link
                  to={`/c/${c.name}`}
                  className="text-base font-semibold text-ink hover:text-brand-500 dark:hover:text-brand-300 transition"
                >
                  {c.displayName}
                </Link>
                <p className="mono-tag">{formatCount(c.membersCount)} members</p>
                <p className="mt-1 text-sm text-ink-muted line-clamp-2">{c.description}</p>
              </div>
              <Button size="sm" variant={c.isJoined ? 'outline' : 'primary'} onClick={() => toggleJoin(c)}>
                {c.isJoined ? 'Joined' : 'Join'}
              </Button>
            </Card>
          </div>
        ))}
      </div>
    </>
  );
}
