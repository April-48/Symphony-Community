import { TextareaHTMLAttributes, forwardRef } from 'react';
import { cn } from '@/utils/cn';

interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  error?: string;
}

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(function Textarea(
  { label, error, className, id, ...rest },
  ref,
) {
  return (
    <label className="block">
      {label && (
        <span className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-ink-subtle">
          {label}
        </span>
      )}
      <textarea
        id={id}
        ref={ref}
        className={cn(
          'block w-full rounded-lg px-3 py-2 text-sm resize-none transition',
          'border border-slate-200 bg-white text-slate-900 placeholder:text-slate-400',
          'focus:outline-none focus:border-brand-500/50 focus:ring-2 focus:ring-brand-500/25',
          'dark:border-line dark:bg-surface-2 dark:text-ink dark:placeholder:text-ink-subtle/70',
          'dark:focus:border-brand-400/60 dark:focus:ring-brand-500/20',
          error && 'border-rose-500/60 focus:border-rose-500',
          className,
        )}
        {...rest}
      />
      {error && <span className="mt-1 block text-xs text-rose-500">{error}</span>}
    </label>
  );
});
