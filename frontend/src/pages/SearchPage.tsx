import { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Avatar } from '@/components/common/Avatar';
import { Card } from '@/components/common/Card';
import { PageSpinner } from '@/components/common/Spinner';
import { api } from '@/api';
import type { User } from '@/types';

export function SearchPage() {
  const [params] = useSearchParams();
  const q = params.get('q') ?? '';
  const [users, setUsers] = useState<User[] | null>(null);

  useEffect(() => {
    if (!q) {
      setUsers([]);
      return;
    }
    setUsers(null);
    api.users.search(q).then(setUsers);
  }, [q]);

  return (
    <>
      <div>
        <h1 className="text-xl font-semibold text-ink">
          Search results
          {q && <span className="ml-2 font-mono text-sm text-brand-500 dark:text-brand-300">"{q}"</span>}
        </h1>
        <p className="mono-tag mt-1">{users?.length ?? '–'} matches</p>
      </div>
      {users === null ? (
        <PageSpinner />
      ) : users.length === 0 ? (
        <Card className="p-10 text-center text-sm text-ink-subtle">No matches.</Card>
      ) : (
        <Card className="divide-y divide-line">
          {users.map((u) => (
            <Link
              key={u.id}
              to={`/u/${u.username}`}
              className="flex items-center gap-3 p-4 hover:bg-ink/[0.03] transition"
            >
              <Avatar src={u.avatarUrl} alt={u.displayName} />
              <div className="min-w-0 flex-1">
                <p className="text-sm font-medium text-ink">{u.displayName}</p>
                <p className="font-mono text-xs text-ink-subtle">@{u.username}</p>
                {u.bio && <p className="mt-0.5 text-xs text-ink-muted truncate">{u.bio}</p>}
              </div>
            </Link>
          ))}
        </Card>
      )}
    </>
  );
}
