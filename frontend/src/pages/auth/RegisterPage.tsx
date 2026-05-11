import { FormEvent, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Button } from '@/components/common/Button';
import { Card } from '@/components/common/Card';
import { Input } from '@/components/common/Input';
import { useAuthStore } from '@/store/authStore';

export function RegisterPage() {
  const navigate = useNavigate();
  const register = useAuthStore((s) => s.register);
  const loading = useAuthStore((s) => s.loading);

  const [username, setUsername] = useState('');
  const [displayName, setDisplayName] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    try {
      await register(username, password, displayName || username);
      navigate('/');
    } catch {
      setError('Could not create account. Try again later.');
    }
  };

  return (
    <Card className="w-full max-w-sm p-6 backdrop-blur-2xl bg-surface-1/85 shadow-[0_24px_60px_-20px_rgba(168,85,247,0.25)] animate-fade-up">
      <h2 className="text-xl font-semibold text-ink">Create your account</h2>
      <p className="mt-1 text-sm text-ink-muted">Join the conversation in 30 seconds.</p>
      <form onSubmit={submit} className="mt-5 space-y-3">
        <Input label="Username" value={username} onChange={(e) => setUsername(e.target.value)} required minLength={3} placeholder="lowercase letters" />
        <Input label="Display name" value={displayName} onChange={(e) => setDisplayName(e.target.value)} placeholder="optional" />
        <Input label="Password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} required minLength={6} />
        {error && <p className="text-sm text-rose-500">{error}</p>}
        <Button type="submit" block loading={loading}>Create account</Button>
      </form>
      <p className="mt-5 text-center text-sm text-ink-muted">
        Already a member?{' '}
        <Link to="/login" className="text-brand-500 dark:text-brand-300 hover:underline">
          Sign in
        </Link>
      </p>
    </Card>
  );
}
