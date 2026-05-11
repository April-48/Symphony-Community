import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { Card } from '@/components/common/Card';
import { Button } from '@/components/common/Button';
import { PageSpinner } from '@/components/common/Spinner';
import { PostCard } from '@/components/feed/PostCard';
import { api } from '@/api';
import type { Community, Post } from '@/types';
import { formatCount } from '@/utils/format';

export function CommunityDetailPage() {
  const { name = '' } = useParams();
  const [community, setCommunity] = useState<Community | null>(null);
  const [posts, setPosts] = useState<Post[] | null>(null);

  useEffect(() => {
    setCommunity(null);
    setPosts(null);
    api.communities.getByName(name).then((c) => {
      setCommunity(c);
      api.posts.list({ communityId: c.id }).then((p) => setPosts(p.items));
    });
  }, [name]);

  if (!community) return <PageSpinner />;

  const toggleJoin = async () => {
    const updated = community.isJoined
      ? await api.communities.leave(community.id)
      : await api.communities.join(community.id);
    setCommunity(updated);
  };

  return (
    <>
      <Card className="overflow-hidden animate-fade-up">
        <div className="relative h-32 bg-gradient-to-br from-brand-500/40 via-accent-500/30 to-transparent">
          <div
            className="absolute inset-0 opacity-30"
            style={{
              backgroundImage:
                'linear-gradient(rgb(255 255 255 / 0.06) 1px, transparent 1px), linear-gradient(90deg, rgb(255 255 255 / 0.06) 1px, transparent 1px)',
              backgroundSize: '24px 24px',
            }}
          />
        </div>
        <div className="p-5 flex items-start gap-4">
          <img
            src={community.iconUrl}
            alt={community.name}
            className="-mt-12 h-20 w-20 rounded-xl border-4 border-surface bg-surface-2"
          />
          <div className="min-w-0 flex-1">
            <h1 className="text-xl font-bold text-ink">{community.displayName}</h1>
            <p className="font-mono text-xs text-ink-subtle">
              r/{community.name} · {formatCount(community.membersCount)} members
            </p>
            <p className="mt-2 text-sm text-ink-muted">{community.description}</p>
          </div>
          <Button variant={community.isJoined ? 'outline' : 'primary'} onClick={toggleJoin}>
            {community.isJoined ? 'Joined' : 'Join'}
          </Button>
        </div>
      </Card>

      {posts === null ? (
        <PageSpinner />
      ) : posts.length === 0 ? (
        <Card className="p-10 text-center text-sm text-ink-subtle">
          This community is quiet. Start the first thread.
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
