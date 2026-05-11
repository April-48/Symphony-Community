import { FormEvent, useEffect, useState } from 'react';
import { Avatar } from '@/components/common/Avatar';
import { Button } from '@/components/common/Button';
import { Card } from '@/components/common/Card';
import { Input } from '@/components/common/Input';
import { Textarea } from '@/components/common/Textarea';
import { useRequireAuth } from '@/hooks/useRequireAuth';
import { useAuthStore } from '@/store/authStore';
import { useThemeStore, type ThemePref } from '@/store/themeStore';
import { api } from '@/api';
import { cn } from '@/utils/cn';

const THEME_OPTIONS: { id: ThemePref; label: string; hint: string }[] = [
  { id: 'light',  label: 'Light',  hint: 'Bright surfaces' },
  { id: 'dark',   label: 'Dark',   hint: 'Low-glare midnight' },
  { id: 'system', label: 'System', hint: 'Follow your OS' },
];

export function SettingsPage() {
  const user = useRequireAuth();
  const setUser = useAuthStore((s) => s.setUser);
  const themePref = useThemeStore((s) => s.pref);
  const setThemePref = useThemeStore((s) => s.setPref);

  const [displayName, setDisplayName] = useState('');
  const [bio, setBio] = useState('');
  const [avatarUrl, setAvatarUrl] = useState('');
  const [saving, setSaving] = useState(false);
  const [savedAt, setSavedAt] = useState<string | null>(null);

  useEffect(() => {
    if (!user) return;
    setDisplayName(user.displayName);
    setBio(user.bio ?? '');
    setAvatarUrl(user.avatarUrl);
  }, [user]);

  if (!user) return null;

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      const updated = await api.users.updateMe({ displayName, bio, avatarUrl });
      setUser(updated);
      setSavedAt(new Date().toLocaleTimeString());
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="max-w-2xl space-y-4">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-ink">Settings</h1>
        <p className="mt-1 text-sm text-ink-muted">Manage how you appear across Symphony.</p>
      </div>

      <Card className="p-6">
        <h2 className="mb-4 text-[10px] font-semibold uppercase tracking-[0.2em] text-ink-subtle">
          Appearance
        </h2>
        <div className="grid grid-cols-3 gap-2">
          {THEME_OPTIONS.map((opt) => (
            <button
              key={opt.id}
              type="button"
              onClick={() => setThemePref(opt.id)}
              className={cn(
                'group rounded-lg border p-3 text-left transition',
                themePref === opt.id
                  ? 'border-brand-400/60 bg-gradient-to-br from-brand-500/10 to-accent-500/5 shadow-glow'
                  : 'border-line bg-surface-2/40 hover:border-brand-400/30 hover:bg-surface-2',
              )}
            >
              <div className="text-sm font-semibold text-ink">{opt.label}</div>
              <div className="mt-0.5 mono-tag">{opt.hint}</div>
            </button>
          ))}
        </div>
      </Card>

      <Card className="p-6">
        <h2 className="mb-4 text-[10px] font-semibold uppercase tracking-[0.2em] text-ink-subtle">
          Profile
        </h2>
        <form onSubmit={submit} className="space-y-4">
          <div className="flex items-center gap-4">
            <Avatar src={avatarUrl} alt={displayName} size={64} ring />
            <Input
              label="Avatar URL"
              value={avatarUrl}
              onChange={(e) => setAvatarUrl(e.target.value)}
              className="flex-1"
            />
          </div>
          <Input
            label="Display name"
            value={displayName}
            onChange={(e) => setDisplayName(e.target.value)}
          />
          <Textarea
            label="Bio"
            value={bio}
            onChange={(e) => setBio(e.target.value)}
            rows={4}
            placeholder="A line or two about you"
          />
          <div className="flex items-center justify-between">
            <span className="mono-tag">
              {savedAt ? `Saved at ${savedAt}` : 'Unsaved changes'}
            </span>
            <Button type="submit" loading={saving}>Save changes</Button>
          </div>
        </form>
      </Card>

      <Card className="p-6">
        <h2 className="mb-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-ink-subtle">
          Account
        </h2>
        <div className="text-sm text-ink-muted">
          <p>
            Username <span className="font-mono text-ink ml-2">@{user.username}</span>
          </p>
          <p className="mt-1 text-xs text-ink-subtle">Username cannot be changed.</p>
        </div>
      </Card>
    </div>
  );
}
