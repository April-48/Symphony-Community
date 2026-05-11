import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Avatar } from '@/components/common/Avatar';
import { Button } from '@/components/common/Button';
import { Card } from '@/components/common/Card';
import { Input } from '@/components/common/Input';
import { Textarea } from '@/components/common/Textarea';
import { useAuthStore } from '@/store/authStore';
import { api } from '@/api';
import type { Post } from '@/types';

interface Props {
  onCreated?: (post: Post) => void;
}

export function CreatePostBox({ onCreated }: Props) {
  const user = useAuthStore((s) => s.user);
  const [expanded, setExpanded] = useState(false);
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const reset = () => {
    setTitle('');
    setContent('');
    setImageUrl('');
    setExpanded(false);
  };

  const submit = async () => {
    if (!content.trim()) return;
    setSubmitting(true);
    try {
      const post = await api.posts.create({
        type: imageUrl ? 'image' : 'text',
        title: title.trim() || undefined,
        content: content.trim(),
        imageUrl: imageUrl.trim() || undefined,
      });
      onCreated?.(post);
      reset();
    } finally {
      setSubmitting(false);
    }
  };

  if (!user) {
    return (
      <Card className="p-4 text-center text-sm text-ink-muted">
        <Link to="/login" className="text-brand-500 dark:text-brand-300 hover:underline">
          Sign in
        </Link>{' '}
        to start a thread.
      </Card>
    );
  }

  return (
    <Card className="p-4">
      <div className="flex items-center gap-3">
        <Avatar src={user.avatarUrl} alt={user.displayName} />
        <button
          type="button"
          onClick={() => setExpanded(true)}
          className="flex-1 rounded-lg border border-slate-200 bg-slate-100 px-4 py-2 text-left text-sm text-slate-600 shadow-sm hover:bg-white hover:border-slate-300 hover:text-slate-800 dark:border-line dark:bg-surface-2/60 dark:text-ink-subtle dark:shadow-none dark:hover:bg-surface-2 dark:hover:border-brand-400/30 transition"
        >
          Share something with the community…
        </button>
      </div>

      {expanded && (
        <div className="mt-4 space-y-3 animate-fade-up">
          <Input
            placeholder="Title (optional, like a Reddit post)"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
          <Textarea
            placeholder="What's on your mind?"
            value={content}
            onChange={(e) => setContent(e.target.value)}
            rows={4}
            autoFocus
          />
          <Input
            placeholder="Image URL (optional)"
            value={imageUrl}
            onChange={(e) => setImageUrl(e.target.value)}
          />
          <div className="flex items-center justify-between pt-1">
            <span className="mono-tag">{content.length}/2000</span>
            <div className="flex gap-2">
              <Button variant="ghost" size="sm" onClick={reset} disabled={submitting}>
                Cancel
              </Button>
              <Button size="sm" onClick={submit} loading={submitting} disabled={!content.trim()}>
                Publish
              </Button>
            </div>
          </div>
        </div>
      )}
    </Card>
  );
}
