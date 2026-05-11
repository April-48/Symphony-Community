import { HTMLAttributes } from 'react';
import { cn } from '@/utils/cn';

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  hoverable?: boolean;
}

export function Card({ className, hoverable, ...rest }: CardProps) {
  return (
    <div
      className={cn(
        'tech-card',
        hoverable && 'tech-card-hover',
        className,
      )}
      {...rest}
    />
  );
}
