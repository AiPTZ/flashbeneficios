import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./src/**/*.{ts,tsx,mdx}'],
  theme: {
    extend: {
      colors: {
        ink: {
          DEFAULT: '#0F172A',
          soft: '#334155',
          muted: '#475569',
          faint: '#94A3B8',
        },
        surface: {
          DEFAULT: '#FFFFFF',
          subtle: '#F8FAFC',
          sunken: '#F1F5F9',
          line: '#E2E8F0',
        },
        brand: {
          DEFAULT: '#FF2E7E',
          hover: '#E01E68',
          tint: '#FFF0F6',
          glow: 'rgba(255, 46, 126, 0.14)',
        },
        category: {
          meal: '#FF2E7E',
          food: '#10B981',
          mobility: '#3B82F6',
          culture: '#8B5CF6',
          health: '#06B6D4',
          free: '#F59E0B',
        },
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'system-ui', 'sans-serif'],
        display: ['var(--font-jakarta)', 'var(--font-inter)', 'sans-serif'],
      },
      letterSpacing: {
        tightest: '-0.045em',
        tighter: '-0.03em',
      },
      boxShadow: {
        float: '0 20px 40px -15px rgba(15, 23, 42, 0.07)',
        lift: '0 30px 60px -20px rgba(15, 23, 42, 0.16)',
        brand: '0 18px 40px -18px rgba(255, 46, 126, 0.55)',
        card: '0 40px 80px -30px rgba(15, 23, 42, 0.45)',
      },
      borderRadius: {
        '4xl': '2rem',
        '5xl': '2.75rem',
      },
      backgroundImage: {
        'brand-sweep':
          'linear-gradient(102deg, #FF2E7E 0%, #FF75A8 52%, #FFB4CC 100%)',
        'ink-sweep':
          'radial-gradient(circle at 12% 8%, #1E293B 0%, #0F172A 46%, #020617 100%)',
        grid: 'linear-gradient(to right, rgba(15,23,42,0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(15,23,42,0.05) 1px, transparent 1px)',
      },
      backgroundSize: {
        grid: '56px 56px',
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        shimmer: {
          '0%': { transform: 'translateX(-120%)' },
          '100%': { transform: 'translateX(220%)' },
        },
        floaty: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        pulseRing: {
          '0%': { transform: 'scale(0.85)', opacity: '0.7' },
          '70%': { transform: 'scale(1.6)', opacity: '0' },
          '100%': { transform: 'scale(1.6)', opacity: '0' },
        },
      },
      animation: {
        marquee: 'marquee 42s linear infinite',
        shimmer: 'shimmer 2.6s ease-in-out infinite',
        floaty: 'floaty 7s ease-in-out infinite',
        'pulse-ring': 'pulseRing 2.4s ease-out infinite',
      },
    },
  },
  plugins: [],
};

export default config;
