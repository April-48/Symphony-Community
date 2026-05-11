import { useEffect, useState } from 'react';
import { CreatePostBox } from '@/components/feed/CreatePostBox';
import { PostCard } from '@/components/feed/PostCard';
import { Card } from '@/components/common/Card';
import { FeedSkeleton } from '@/components/common/Skeleton';
import { api } from '@/api';
import type { Post } from '@/types';
import { cn } from '@/utils/cn';

type Sort = 'hot' | 'new' | 'top';

const SORTS: { id: Sort; label: string; hint: string }[] = [
  { id: 'hot', label: 'Hot', hint: 'Trending right now' },
  { id: 'new', label: 'New', hint: 'Fresh out of the oven' },
  { id: 'top', label: 'Top', hint: 'All-time bangers' },
];

export function HomePage() {
  const [posts, setPosts] = useState<Post[] | null>(null);
  const [sort, setSort] = useState<Sort>('hot');

  useEffect(() => {
    setPosts(null);
    api.posts.list({ sort }).then((p) => setPosts(p.items));
  }, [sort]);

  const active = SORTS.find((s) => s.id === sort)!;

  return (
    <>
      <CreatePostBox onCreated={(p) => setPosts((cur) => (cur ? [p, ...cur] : [p]))} />

      <div className="flex items-center justify-between">
        <div className="flex items-center gap-1 rounded-lg p-1 border border-slate-200 bg-white/90 shadow-sm dark:hairline dark:bg-surface-1/80 dark:shadow-none">
          {SORTS.map((s) => (
            <button
              key={s.id}
              type="button"
              onClick={() => setSort(s.id)}
              className={cn(
                'rounded-md px-3 py-1.5 text-xs font-semibold uppercase tracking-wider transition',
                sort === s.id
                  ? 'bg-white text-brand-700 shadow-sm ring-1 ring-brand-200 dark:bg-gradient-to-r dark:from-brand-500/20 dark:to-accent-500/15 dark:text-brand-200 dark:ring-0 dark:shadow-[inset_0_1px_0_0_rgb(var(--fg)/0.04)]'
                  : 'text-slate-500 hover:text-slate-800 dark:text-ink-subtle dark:hover:text-ink',
              )}
            >
              {s.label}
            </button>
          ))}
        </div>
        <span className="hidden sm:block text-xs text-slate-500 dark:text-ink-subtle font-mono">{active.hint}</span>
      </div>

      {posts === null ? (
        <FeedSkeleton />
      ) : posts.length === 0 ? (
        <Card className="p-10 text-center">
          <p className="text-sm text-ink-muted">No posts yet. Be the first to break the silence.</p>
        </Card>
      ) : (
        <div className="space-y-4">
          {posts.map((p, i) => (
            <div
              key={p.id}
              className="animate-fade-up"
              style={{ animationDelay: `${Math.min(i, 8) * 60}ms` }}
            >
              <PostCard post={p} />
            </div>
          ))}
        </div>
      )}
    </>
  );
}
