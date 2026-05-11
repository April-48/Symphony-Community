import { ButtonHTMLAttributes, forwardRef } from 'react';
import { cn } from '@/utils/cn';

type Variant = 'primary' | 'secondary' | 'ghost' | 'danger' | 'outline';
type Size = 'sm' | 'md' | 'lg';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  size?: Size;
  loading?: boolean;
  block?: boolean;
}

const VARIANTS: Record<Variant, string> = {
  primary:
    'bg-gradient-to-r from-brand-500 to-accent-500 text-white shadow-[0_8px_24px_-8px_rgba(34,211,238,0.6)] hover:shadow-[0_8px_28px_-6px_rgba(168,85,247,0.7)] hover:brightness-110',
  secondary:
    'border border-slate-200 bg-slate-100 text-slate-800 hover:bg-slate-200 dark:bg-surface-2 dark:text-ink dark:border-line dark:hover:bg-surface-3',
  ghost:
    'text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-ink-muted dark:hover:bg-ink/[0.05] dark:hover:text-ink',
  danger:
    'bg-rose-600 text-white hover:bg-rose-500 shadow-[0_8px_24px_-8px_rgba(244,63,94,0.5)]',
  outline:
    'border border-slate-300 bg-white text-slate-800 hover:border-brand-400/50 dark:hairline dark:bg-transparent dark:text-ink',
};

const SIZES: Record<Size, string> = {
  sm: 'h-8 px-3 text-xs',
  md: 'h-9 px-4 text-sm',
  lg: 'h-11 px-6 text-base',
};

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  { variant = 'primary', size = 'md', loading, block, className, children, disabled, ...rest },
  ref,
) {
  return (
    <button
      ref={ref}
      disabled={disabled || loading}
      className={cn(
        'inline-flex items-center justify-center gap-2 rounded-lg font-medium transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed select-none active:scale-[0.97]',
        VARIANTS[variant],
        SIZES[size],
        block && 'w-full',
        className,
      )}
      {...rest}
    >
      {loading && (
        <span className="h-3.5 w-3.5 animate-spin rounded-full border-2 border-current border-t-transparent" />
      )}
      {children}
    </button>
  );
});
