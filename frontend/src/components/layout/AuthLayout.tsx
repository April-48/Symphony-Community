import { useEffect, useRef } from 'react';
import { Outlet } from 'react-router-dom';
import { Logo } from './Logo';

/** Auth screens with a mouse-tracking aurora that follows the cursor */
export function AuthLayout() {
  const auroraRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handler = (e: PointerEvent) => {
      const el = auroraRef.current;
      if (!el) return;
      const x = (e.clientX / window.innerWidth) * 100;
      const y = (e.clientY / window.innerHeight) * 100;
      el.style.setProperty('--mx', `${x}%`);
      el.style.setProperty('--my', `${y}%`);
    };
    window.addEventListener('pointermove', handler);
    return () => window.removeEventListener('pointermove', handler);
  }, []);

  return (
    <div className="relative min-h-screen flex flex-col items-center justify-center px-4 py-10 overflow-hidden">
      {/* Mouse-tracking aurora */}
      <div
        ref={auroraRef}
        className="absolute inset-0 pointer-events-none transition-[background] duration-300"
        style={{
          background:
            'radial-gradient(40% 35% at var(--mx, 50%) var(--my, 30%), rgba(34,211,238,0.20) 0%, transparent 60%), radial-gradient(45% 40% at calc(100% - var(--mx, 50%)) calc(100% - var(--my, 30%)), rgba(168,85,247,0.18) 0%, transparent 60%), radial-gradient(60% 45% at 50% 100%, rgba(99,102,241,0.12) 0%, transparent 60%)',
        }}
      />
      {/* Grid */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.5] dark:opacity-[0.4]"
        style={{
          backgroundImage:
            'linear-gradient(rgb(var(--fg) / 0.06) 1px, transparent 1px), linear-gradient(90deg, rgb(var(--fg) / 0.06) 1px, transparent 1px)',
          backgroundSize: '40px 40px',
          maskImage: 'radial-gradient(ellipse at center, black 30%, transparent 75%)',
        }}
      />

      <div className="relative mb-8">
        <Logo size="lg" />
        <p className="mt-2 text-sm text-ink-muted text-center">Where ideas resonate.</p>
      </div>

      <div className="relative w-full flex justify-center">
        <Outlet />
      </div>
    </div>
  );
}
