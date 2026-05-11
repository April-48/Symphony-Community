import { Link } from 'react-router-dom';

interface Props {
  size?: 'sm' | 'lg';
}

/** Animated waveform mark + brand wordmark */
export function Logo({ size = 'sm' }: Props) {
  const box = size === 'sm' ? 'h-8 w-8' : 'h-12 w-12';
  const iconSize = size === 'sm' ? 'h-4 w-4' : 'h-6 w-6';
  const text = size === 'sm' ? 'text-lg' : 'text-3xl';

  return (
    <Link to="/" className="inline-flex items-center gap-2 group">
      <span
        className={`relative flex ${box} items-center justify-center rounded-lg bg-gradient-brand shadow-[0_0_24px_-4px_rgba(34,211,238,0.55)] overflow-hidden`}
      >
        {/* Three animated bars suggesting a waveform */}
        <span className={`flex items-end gap-[2px] ${iconSize}`}>
          <span className="block w-[3px] h-full origin-bottom rounded-sm bg-white/95 animate-wave-1" />
          <span className="block w-[3px] h-full origin-bottom rounded-sm bg-white/95 animate-wave-2" />
          <span className="block w-[3px] h-full origin-bottom rounded-sm bg-white/95 animate-wave-3" />
        </span>
        {/* Subtle highlight sweep */}
        <span className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/20 to-transparent group-hover:translate-x-full transition-transform duration-1000" />
      </span>
      <span className={`${text} font-bold tracking-tight text-gradient-brand`}>Symphony</span>
    </Link>
  );
}
