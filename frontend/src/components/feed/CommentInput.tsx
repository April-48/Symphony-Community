import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/common/Button';
import { Textarea } from '@/components/common/Textarea';
import { api } from '@/api';
import type { Comment } from '@/types';
import { useAuthStore } from '@/store/authStore';

interface Props {
  postId: string;
  parentId?: string;
  onCreated?: (comment: Comment) => void;
  onCancel?: () => void;
  placeholder?: string;
}

export function CommentInput({ postId, parentId, onCreated, onCancel, placeholder }: Props) {
  const user = useAuthStore((s) => s.user);
  const [text, setText] = useState('');
  const [submitting, setSubmitting] = useState(false);

  if (!user) {
    return (
      <div className="rounded-lg border border-slate-200 bg-slate-50 p-3 text-center text-sm text-slate-600 dark:border-line dark:bg-surface-2/60 dark:text-ink-muted">
        <Link to="/login" className="text-brand-700 dark:text-brand-300 hover:underline">
          Sign in
        </Link>{' '}
        to comment.
      </div>
    );
  }

  const submit = async () => {
    if (!text.trim()) return;
    setSubmitting(true);
    try {
      const c = await api.comments.create({ postId, parentId, content: text.trim() });
      onCreated?.(c);
      setText('');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="space-y-2">
      <Textarea
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder={placeholder ?? 'Add to the conversation…'}
        rows={3}
      />
      <div className="flex justify-end gap-2">
        {onCancel && (
          <Button variant="ghost" size="sm" onClick={onCancel} disabled={submitting}>
            Cancel
          </Button>
        )}
        <Button size="sm" onClick={submit} loading={submitting} disabled={!text.trim()}>
          Comment
        </Button>
      </div>
    </div>
  );
}
