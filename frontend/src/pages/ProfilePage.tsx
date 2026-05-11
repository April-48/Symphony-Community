import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { Avatar } from '@/components/common/Avatar';
import { Button } from '@/components/common/Button';
import { Card } from '@/components/common/Card';
import { PageSpinner } from '@/components/common/Spinner';
import { PostCard } from '@/components/feed/PostCard';
import { api } from '@/api';
import { useAuthStore } from '@/store/authStore';
import type { Post, User } from '@/types';
import { formatCount } from '@/utils/format';

function Stat({ label, value }: { label: string; value: number }) {
  return (
    <div className="flex flex-col">
      <span className="text-base font-semibold text-ink">{formatCount(value)}</span>
      <span className="mono-tag uppercase tracking-wider">{label}</span>
    </div>
  );
}

export function ProfilePage() {
  const { username = '' } = useParams();
  const me = useAuthStore((s) => s.user);
  const [user, setUser] = useState<User | null>(null);
  const [posts, setPosts] = useState<Post[] | null>(null);
  const [following, setFollowing] = useState(false);

  useEffect(() => {
    setUser(null);
    setPosts(null);
    api.users.getByUsername(username).then((u) => {
      setUser(u);
      api.posts.list({ authorId: u.id }).then((p) => setPosts(p.items));
    });
  }, [username]);

  if (!user) return <PageSpinner />;
  const isMe = me?.id === user.id;

  const toggleFollow = async () => {
    const next = !following;
    setFollowing(next);
    try {
      const updated = next ? await api.users.follow(user.id) : await api.users.unfollow(user.id);
      setUser(updated);
    } catch {
      setFollowing(!next);
    }
  };

  return (
    <>
      <Card className="overflow-hidden animate-fade-up">
        <div className="h-28 bg-gradient-to-br from-brand-500/40 via-accent-500/30 to-transparent relative">
          <div
            className="absolute inset-0 opacity-40"
            style={{
              backgroundImage:
                'linear-gradient(rgb(255 255 255 / 0.06) 1px, transparent 1px), linear-gradient(90deg, rgb(255 255 255 / 0.06) 1px, transparent 1px)',
              backgroundSize: '24px 24px',
            }}
          />
        </div>
        <div className="p-5 -mt-10 flex items-end gap-4">
          <Avatar src={user.avatarUrl} alt={user.displayName} size={80} ring />
          <div className="min-w-0 flex-1">
            <h1 className="text-xl font-semibold text-ink">{user.displayName}</h1>
            <p className="font-mono text-xs text-ink-subtle">@{user.username}</p>
            {user.bio && <p className="mt-2 text-sm text-ink-muted">{user.bio}</p>}
          </div>
          {!isMe && (
            <Button variant={following ? 'outline' : 'primary'} onClick={toggleFollow}>
              {following ? 'Following' : 'Follow'}
            </Button>
          )}
        </div>
        <div className="px-5 pb-5 pt-2 grid grid-cols-3 gap-4">
          <Stat label="posts" value={user.postsCount} />
          <Stat label="followers" value={user.followersCount} />
          <Stat label="following" value={user.followingCount} />
        </div>
      </Card>

      <div className="flex items-center justify-between px-1">
        <h2 className="text-[10px] font-semibold uppercase tracking-[0.2em] text-ink-subtle">
          Latest posts
        </h2>
        <span className="mono-tag">authored by @{user.username}</span>
      </div>
      {posts === null ? (
        <PageSpinner />
      ) : posts.length === 0 ? (
        <Card className="p-10 text-center text-sm text-ink-subtle">No posts yet.</Card>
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
