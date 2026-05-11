import { Card } from './Card';

/** Single skeleton bar */
export function Skeleton({ className = 'h-4 w-full' }: { className?: string }) {
  return <div className={`skeleton ${className}`} />;
}

/** Pre-built skeleton for a PostCard slot — used while feed loads */
export function PostCardSkeleton() {
  return (
    <Card className="overflow-hidden">
      <div className="flex">
        <div className="flex w-12 flex-col items-center gap-2 border-r border-line bg-surface-1/50 py-4">
          <Skeleton className="h-4 w-4 rounded-full" />
          <Skeleton className="h-3 w-6" />
          <Skeleton className="h-4 w-4 rounded-full" />
        </div>
        <div className="flex-1 p-4 space-y-3">
          <div className="flex items-center gap-2">
            <Skeleton className="h-3 w-20" />
            <Skeleton className="h-3 w-16" />
            <Skeleton className="h-3 w-14" />
          </div>
          <Skeleton className="h-5 w-3/4" />
          <Skeleton className="h-3 w-full" />
          <Skeleton className="h-3 w-5/6" />
          <div className="flex gap-2 pt-2">
            <Skeleton className="h-6 w-24 rounded-md" />
            <Skeleton className="h-6 w-16 rounded-md" />
          </div>
        </div>
      </div>
    </Card>
  );
}

export function FeedSkeleton({ count = 3 }: { count?: number }) {
  return (
    <div className="space-y-4">
      {Array.from({ length: count }).map((_, i) => (
        <PostCardSkeleton key={i} />
      ))}
    </div>
  );
}
