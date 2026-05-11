import { cn } from '@/utils/cn';

interface AvatarProps {
  src?: string;
  alt?: string;
  size?: number;
  className?: string;
  ring?: boolean;
}

export function Avatar({ src, alt = '', size = 40, className, ring }: AvatarProps) {
  return (
    <img
      src={
        src ||
        `https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(alt || '?')}&backgroundColor=06b6d4`
      }
      alt={alt}
      width={size}
      height={size}
      className={cn(
        'rounded-full object-cover bg-surface-2 flex-shrink-0',
        ring && 'ring-2 ring-brand-500/40 ring-offset-2 ring-offset-surface',
        className,
      )}
      style={{ width: size, height: size }}
    />
  );
}
