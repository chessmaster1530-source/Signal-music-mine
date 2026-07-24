import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        void: '#0A0710',
        surface: '#140F1F',
        elevated: '#1C1528',
        line: '#2A2138',
        lime: '#C6FF3D',
        magenta: '#FF2E9A',
        ink: '#F5F3F7',
        muted: '#8B8399'
      },
      fontFamily: {
        display: ['var(--font-display)'],
        body: ['var(--font-body)'],
        mono: ['var(--font-mono)']
      },
      borderRadius: {
        none: '0px',
        sm: '2px',
        DEFAULT: '4px'
      },
      keyframes: {
        bar: {
          '0%, 100%': { transform: 'scaleY(0.3)' },
          '50%': { transform: 'scaleY(1)' }
        },
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' }
        }
      },
      animation: {
        bar1: 'bar 0.9s ease-in-out infinite',
        bar2: 'bar 1.2s ease-in-out infinite 0.15s',
        bar3: 'bar 0.7s ease-in-out infinite 0.3s',
        bar4: 'bar 1.1s ease-in-out infinite 0.45s',
        marquee: 'marquee 12s linear infinite'
      }
    }
  },
  plugins: []
};

export default config;
