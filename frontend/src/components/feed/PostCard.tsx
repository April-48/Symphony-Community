import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Avatar } from '@/components/common/Avatar';
import { Card } from '@/components/common/Card';
import {
  ArrowDownIcon,
  ArrowUpIcon,
  CommentIcon,
  ShareIcon,
} from '@/components/common/Icon';
import { api } from '@/api';
import type { Post } from '@/types';
import { formatCount, formatRelativeTime } from '@/utils/format';
import { cn } from '@/utils/cn';

interface PostCardProps {
  post: Post;
  asLink?: boolean;
}

export function PostCard({ post: initial, asLink = true }: PostCardProps) {
  const [post, setPost] = useState<Post>(initial);
  const [popKey, setPopKey] = useState(0);
  const score = post.upvotes - post.downvotes;

  const vote = async (value: -1 | 0 | 1) => {
    const next = post.myVote === value ? 0 : value;
    setPopKey((k) => k + 1); // re-trigger pop animation on every click
    try {
      const updated = await api.posts.vote(post.id, next);
      setPost(updated);
    } catch {
      /* ignore */
    }
  };

  return (
    <Card hoverable className="overflow-hidden">
      <div className="flex">
        {/* Vote rail */}
        <div className="flex w-12 flex-col items-center gap-1 border-r border-slate-200 bg-slate-50 dark:border-line dark:bg-surface-1/40 py-3 text-slate-500 dark:text-ink-subtle">
          <button
            type="button"
            onClick={() => vote(1)}
            className={cn(
              'rounded-md p-1 transition active:scale-90 hover:bg-brand-500/10 hover:text-brand-500 dark:hover:text-brand-300',
              post.myVote === 1 && 'text-brand-500 dark:text-brand-300 bg-brand-500/15',
            )}
            aria-label="Upvote"
          >
            <ArrowUpIcon />
          </button>
          <span
            key={popKey}
            className={cn(
              'font-mono text-xs font-semibold animate-pop',
              post.myVote === 1 && 'text-brand-500 dark:text-brand-300',
              post.myVote === -1 && 'text-rose-500 dark:text-rose-400',
              post.myVote !== 1 && post.myVote !== -1 && 'text-slate-800 dark:text-ink',
            )}
          >
            {formatCount(score)}
          </span>
          <button
            type="button"
            onClick={() => vote(-1)}
            className={cn(
              'rounded-md p-1 transition active:scale-90 hover:bg-rose-500/10 hover:text-rose-500 dark:hover:text-rose-400',
              post.myVote === -1 && 'text-rose-500 dark:text-rose-400 bg-rose-500/15',
            )}
            aria-label="Downvote"
          >
            <ArrowDownIcon />
          </button>
        </div>

        {/* Body */}
        <div className="min-w-0 flex-1 p-4">
            <div className="mb-2 flex items-center gap-2 text-xs text-slate-500 dark:text-ink-subtle">
            {post.communityName && (
              <>
                <Link
                  to={`/c/${post.communityName}`}
                  className="font-mono font-semibold text-slate-600 hover:text-brand-600 dark:text-ink-muted dark:hover:text-brand-300 transition"
                >
                  r/{post.communityName}
                </Link>
                <span className="text-slate-300 dark:text-ink-faint">·</span>
              </>
            )}
            <span>posted by</span>
            <Link to={`/u/${post.author.username}`} className="font-mono text-slate-600 hover:text-brand-600 dark:text-ink-muted dark:hover:text-brand-300 transition">
              u/{post.author.username}
            </Link>
            <span className="text-slate-300 dark:text-ink-faint">·</span>
            <span className="font-mono">{formatRelativeTime(post.createdAt)}</span>
          </div>

          {post.title && (
            asLink ? (
              <Link to={`/p/${post.id}`} className="block">
                <h2 className="text-lg font-semibold leading-snug text-slate-900 hover:text-brand-700 dark:text-ink dark:hover:text-brand-300 transition">
                  {post.title}
                </h2>
              </Link>
            ) : (
              <h2 className="text-xl font-semibold leading-snug text-slate-900 dark:text-ink">{post.title}</h2>
            )
          )}

          {post.content && (
            <p className="mt-1.5 whitespace-pre-wrap text-sm leading-relaxed text-slate-600 dark:text-ink-muted">
              {post.content}
            </p>
          )}

          {post.imageUrl && (
            <div className="mt-3 overflow-hidden rounded-xl border border-slate-200 dark:border-line">
              <img
                src={post.imageUrl}
                alt=""
                className="max-h-[480px] w-full object-cover transition duration-700 hover:scale-[1.02]"
              />
            </div>
          )}

          {post.linkUrl && (
            <a
              href={post.linkUrl}
              target="_blank"
              rel="noreferrer"
              className="mt-3 flex items-center gap-2 truncate rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-mono text-brand-800 hover:border-brand-300 hover:bg-white dark:border-line dark:bg-surface-2/60 dark:text-brand-300 dark:hover:border-brand-400/40 dark:hover:bg-surface-2 transition"
            >
              <span>↗</span>
              <span className="truncate">{post.linkUrl}</span>
            </a>
          )}

          <div className="mt-4 flex items-center gap-1 text-xs text-slate-500 dark:text-ink-subtle">
            <Link
              to={`/p/${post.id}`}
              className="flex items-center gap-1.5 rounded-md px-2 py-1.5 hover:bg-slate-100 hover:text-slate-900 dark:hover:bg-ink/[0.05] dark:hover:text-ink transition"
            >
              <CommentIcon width={16} height={16} /> {formatCount(post.commentsCount)} comments
            </Link>
            <button
              type="button"
              className="flex items-center gap-1.5 rounded-md px-2 py-1.5 hover:bg-slate-100 hover:text-slate-900 dark:hover:bg-ink/[0.05] dark:hover:text-ink transition"
            >
              <ShareIcon width={16} height={16} /> Share
            </button>
            <Link
              to={`/u/${post.author.username}`}
              className="ml-auto flex items-center gap-2 rounded-md px-1 py-1 hover:bg-slate-100 dark:hover:bg-ink/[0.05] transition"
            >
              <Avatar src={post.author.avatarUrl} alt={post.author.displayName} size={22} />
              <span className="text-xs text-slate-600 dark:text-ink-muted">{post.author.displayName}</span>
            </Link>
          </div>
        </div>
      </div>
    </Card>
  );
}
