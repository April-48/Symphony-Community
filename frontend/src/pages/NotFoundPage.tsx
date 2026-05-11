import { Link } from 'react-router-dom';
import { Card } from '@/components/common/Card';

export function NotFoundPage() {
  return (
    <Card className="p-12 text-center">
      <h1 className="text-6xl font-bold text-gradient-brand font-mono">404</h1>
      <p className="mt-3 text-sm text-ink-muted">This route doesn't exist.</p>
      <Link
        to="/"
        className="mt-6 inline-block text-sm text-brand-500 dark:text-brand-300 hover:underline"
      >
        ← Back to feed
      </Link>
    </Card>
  );
}
