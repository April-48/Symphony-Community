import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { PostCard } from '@/components/feed/PostCard';
import { CommentItem } from '@/components/feed/CommentItem';
import { CommentInput } from '@/components/feed/CommentInput';
import { Card } from '@/components/common/Card';
import { PageSpinner } from '@/components/common/Spinner';
import { api } from '@/api';
import type { Comment, Post } from '@/types';

export function PostDetailPage() {
  const { postId = '' } = useParams();
  const [post, setPost] = useState<Post | null>(null);
  const [comments, setComments] = useState<Comment[] | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setPost(null);
    setComments(null);
    setError(null);
    api.posts.getById(postId).then(setPost).catch(() => setError('Post not found'));
    api.comments.listByPost(postId).then(setComments).catch(() => setComments([]));
  }, [postId]);

  if (error) {
    return (
      <Card className="p-8 text-center text-sm text-ink-muted">
        {error} ·{' '}
        <Link to="/" className="text-brand-500 dark:text-brand-300 hover:underline">
          back to feed
        </Link>
      </Card>
    );
  }

  if (!post) return <PageSpinner />;

  return (
    <>
      <PostCard post={post} asLink={false} />

      <Card className="p-4">
        <h3 className="mb-3 text-[10px] font-semibold uppercase tracking-[0.2em] text-ink-subtle">
          Add a comment
        </h3>
        <CommentInput
          postId={post.id}
          onCreated={(c) => setComments((prev) => [c, ...(prev ?? [])])}
        />
      </Card>

      <Card className="p-4">
        <h3 className="mb-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-ink-subtle">
          {post.commentsCount} comments
        </h3>
        {comments === null ? (
          <PageSpinner />
        ) : comments.length === 0 ? (
          <p className="py-8 text-center text-sm text-ink-subtle">No comments yet. Open the conversation.</p>
        ) : (
          <div className="space-y-1 divide-y divide-line">
            {comments.map((c) => (
              <CommentItem key={c.id} comment={c} postId={post.id} />
            ))}
          </div>
        )}
      </Card>
    </>
  );
}
