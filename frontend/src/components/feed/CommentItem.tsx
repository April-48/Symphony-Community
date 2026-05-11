import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Avatar } from '@/components/common/Avatar';
import { ArrowDownIcon, ArrowUpIcon } from '@/components/common/Icon';
import { CommentInput } from './CommentInput';
import type { Comment } from '@/types';
import { api } from '@/api';
import { formatRelativeTime } from '@/utils/format';
import { cn } from '@/utils/cn';

interface CommentItemProps {
  comment: Comment;
  postId: string;
  onReplyCreated?: (reply: Comment) => void;
  depth?: number;
}

export function CommentItem({ comment: initial, postId, onReplyCreated, depth = 0 }: CommentItemProps) {
  const [comment, setComment] = useState<Comment>(initial);
  const [replying, setReplying] = useState(false);
  const [replies, setReplies] = useState<Comment[]>(initial.replies ?? []);
  const [popKey, setPopKey] = useState(0);

  const score = comment.upvotes - comment.downvotes;

  const vote = async (value: -1 | 0 | 1) => {
    const next = comment.myVote === value ? 0 : value;
    setPopKey((k) => k + 1);
    try {
      const updated = await api.comments.vote(comment.id, next);
      setComment({ ...updated, replies });
    } catch {
      /* ignore */
    }
  };

  const handleReply = (reply: Comment) => {
    setReplies((prev) => [...prev, reply]);
    setReplying(false);
    onReplyCreated?.(reply);
  };

  return (
    <div className={cn('relative pl-3', depth > 0 && 'border-l border-line')}>
      <div className="flex items-start gap-2.5 py-2.5">
        <Avatar src={comment.author.avatarUrl} alt={comment.author.displayName} size={28} />
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2 text-xs">
            <Link
              to={`/u/${comment.author.username}`}
              className="font-medium text-ink hover:text-brand-500 dark:hover:text-brand-300 transition"
            >
              {comment.author.displayName}
            </Link>
            <span className="text-ink-faint">·</span>
            <span className="font-mono text-ink-subtle">{formatRelativeTime(comment.createdAt)}</span>
          </div>
          <p className="mt-1 whitespace-pre-wrap text-sm leading-relaxed text-ink-muted">
            {comment.content}
          </p>
          <div className="mt-1.5 flex items-center gap-1 text-xs text-ink-subtle">
            <button
              type="button"
              onClick={() => vote(1)}
              className={cn(
                'rounded p-1 transition active:scale-90 hover:bg-brand-500/10 hover:text-brand-500 dark:hover:text-brand-300',
                comment.myVote === 1 && 'text-brand-500 dark:text-brand-300',
              )}
              aria-label="Upvote"
            >
              <ArrowUpIcon width={14} height={14} />
            </button>
            <span
              key={popKey}
              className={cn(
                'min-w-[1.5rem] text-center font-mono font-medium animate-pop',
                comment.myVote === 1 && 'text-brand-500 dark:text-brand-300',
                comment.myVote === -1 && 'text-rose-500 dark:text-rose-400',
                !comment.myVote && 'text-ink-muted',
              )}
            >
              {score}
            </span>
            <button
              type="button"
              onClick={() => vote(-1)}
              className={cn(
                'rounded p-1 transition active:scale-90 hover:bg-rose-500/10 hover:text-rose-500 dark:hover:text-rose-400',
                comment.myVote === -1 && 'text-rose-500 dark:text-rose-400',
              )}
              aria-label="Downvote"
            >
              <ArrowDownIcon width={14} height={14} />
            </button>
            <button
              type="button"
              className="ml-2 rounded px-2 py-1 hover:bg-ink/[0.05] hover:text-ink transition"
              onClick={() => setReplying((r) => !r)}
            >
              Reply
            </button>
          </div>

          {replying && (
            <div className="mt-3 animate-fade-up">
              <CommentInput
                postId={postId}
                parentId={comment.id}
                onCreated={handleReply}
                placeholder={`Reply to @${comment.author.username}`}
                onCancel={() => setReplying(false)}
              />
            </div>
          )}

          {replies.length > 0 && (
            <div className="mt-1 space-y-1">
              {replies.map((r) => (
                <CommentItem key={r.id} comment={r} postId={postId} depth={depth + 1} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
