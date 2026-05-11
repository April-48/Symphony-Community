import { NavLink } from 'react-router-dom';
import {
  BellIcon,
  CompassIcon,
  HomeIcon,
  MessageIcon,
  SettingsIcon,
  UserIcon,
  UsersIcon,
} from '@/components/common/Icon';
import { useAuthStore } from '@/store/authStore';
import { cn } from '@/utils/cn';

const itemClass = ({ isActive }: { isActive: boolean }) =>
  cn(
    'group relative flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition',
    isActive
      ? 'bg-white text-slate-900 shadow-sm border border-slate-200 dark:bg-gradient-to-r dark:from-brand-500/15 dark:to-accent-500/10 dark:text-ink dark:border-brand-400/30 dark:shadow-none'
      : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900 border border-transparent dark:text-ink-muted dark:hover:bg-ink/[0.04] dark:hover:text-ink',
  );

export function LeftSidebar() {
  const user = useAuthStore((s) => s.user);

  return (
    <aside className="hidden w-60 flex-shrink-0 lg:block">
      <nav className="sticky top-20 space-y-1">
        <NavLink to="/" end className={itemClass}>
          <HomeIcon /> <span>Feed</span>
        </NavLink>
        <NavLink to="/communities" className={itemClass}>
          <CompassIcon /> <span>Discover</span>
        </NavLink>
        <NavLink to="/messages" className={itemClass}>
          <MessageIcon /> <span>Messages</span>
        </NavLink>
        <NavLink to="/notifications" className={itemClass}>
          <BellIcon /> <span>Notifications</span>
        </NavLink>
        {user && (
          <NavLink to={`/u/${user.username}`} className={itemClass}>
            <UserIcon /> <span>Profile</span>
          </NavLink>
        )}
        <NavLink to="/settings" className={itemClass}>
          <SettingsIcon /> <span>Settings</span>
        </NavLink>

        <div className="pt-5 mt-3 border-t border-slate-200 dark:border-line">
          <div className="px-3 pb-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-slate-500 dark:text-ink-subtle">
            My communities
          </div>
          <NavLink to="/c/frontend" className={itemClass}>
            <UsersIcon /> <span className="font-mono text-xs">r/frontend</span>
          </NavLink>
          <NavLink to="/c/startups" className={itemClass}>
            <UsersIcon /> <span className="font-mono text-xs">r/startups</span>
          </NavLink>
        </div>
      </nav>
    </aside>
  );
}
