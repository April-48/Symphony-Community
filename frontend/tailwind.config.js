/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        // ---- Semantic surface scale ----
        // Wired to CSS variables — change theme by toggling .dark on <html>.
        surface: {
          DEFAULT: 'rgb(var(--surface) / <alpha-value>)',   // page background
          1: 'rgb(var(--surface-1) / <alpha-value>)',        // cards
          2: 'rgb(var(--surface-2) / <alpha-value>)',        // inputs / hover
          3: 'rgb(var(--surface-3) / <alpha-value>)',        // inset / chips
        },
        // Foreground (text) — key must not be "fg" (Tailwind won't emit text-fg for @apply).
        ink: {
          DEFAULT: 'rgb(var(--fg) / <alpha-value>)',
          muted: 'rgb(var(--fg-muted) / <alpha-value>)',
          subtle: 'rgb(var(--fg-subtle) / <alpha-value>)',
          faint: 'rgb(var(--fg-faint) / <alpha-value>)',
        },
        line: {
          DEFAULT: 'rgb(var(--line) / <alpha-value>)',
          strong: 'rgb(var(--line-strong) / <alpha-value>)',
        },
        // ---- Brand & accent (consistent across themes) ----
        brand: {
          50: '#ecfeff',
          100: '#cffafe',
          200: '#a5f3fc',
          300: '#67e8f9',
          400: '#22d3ee',
          500: '#06b6d4',
          600: '#0891b2',
          700: '#0e7490',
          800: '#155e75',
          900: '#164e63',
        },
        accent: {
          400: '#a78bfa',
          500: '#8b5cf6',
          600: '#7c3aed',
        },
      },
      fontFamily: {
        sans: ['Inter', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'sans-serif'],
        mono: ['JetBrains Mono', 'SF Mono', 'Menlo', 'Consolas', 'monospace'],
      },
      backgroundImage: {
        'gradient-brand': 'linear-gradient(135deg, #22d3ee 0%, #6366f1 50%, #a855f7 100%)',
        'shimmer':
          'linear-gradient(110deg, transparent 30%, rgb(var(--fg) / 0.08) 50%, transparent 70%)',
      },
      boxShadow: {
        glow: '0 0 0 1px rgba(34,211,238,0.4), 0 8px 32px -8px rgba(34,211,238,0.35)',
        'glow-violet':
          '0 0 0 1px rgba(168,85,247,0.4), 0 8px 32px -8px rgba(168,85,247,0.35)',
        'inset-line': 'inset 0 1px 0 0 rgb(var(--fg) / 0.04)',
      },
      keyframes: {
        'pulse-soft': {
          '0%, 100%': { opacity: '0.6' },
          '50%': { opacity: '1' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(8px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'pop': {
          '0%': { transform: 'scale(1)' },
          '40%': { transform: 'scale(1.35)' },
          '100%': { transform: 'scale(1)' },
        },
        'wave': {
          '0%, 100%': { transform: 'scaleY(1)' },
          '50%': { transform: 'scaleY(0.55)' },
        },
        'marquee': {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        'gradient-pan': {
          '0%, 100%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
        },
        'spin-slow': {
          to: { transform: 'rotate(360deg)' },
        },
      },
      animation: {
        'pulse-soft': 'pulse-soft 2.4s ease-in-out infinite',
        shimmer: 'shimmer 1.6s linear infinite',
        'fade-up': 'fade-up 0.45s cubic-bezier(0.22, 1, 0.36, 1) both',
        'pop': 'pop 0.35s ease-out',
        'wave-1': 'wave 1.4s ease-in-out infinite',
        'wave-2': 'wave 1.4s ease-in-out 0.18s infinite',
        'wave-3': 'wave 1.4s ease-in-out 0.36s infinite',
        'marquee': 'marquee 28s linear infinite',
        'gradient-pan': 'gradient-pan 8s ease-in-out infinite',
        'spin-slow': 'spin-slow 12s linear infinite',
      },
    },
  },
  plugins: [],
};
