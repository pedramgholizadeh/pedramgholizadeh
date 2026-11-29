import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: {
          DEFAULT: '#101113',
          deep: '#08090B',
          warm: '#1A1B1D',
        },
        ivory: '#EAE7DF',
        gold: {
          DEFAULT: '#D4AF37',
          muted: '#B98B42',
        },
        ash: '#77736D',
      },
      fontFamily: {
        display: ['Sora', 'Vazirmatn', 'sans-serif'],
        sans: ['Inter', 'Vazirmatn', 'sans-serif'],
        fa: ['Vazirmatn', 'Inter', 'sans-serif'],
        mono: ['ui-monospace', 'SFMono-Regular', 'Menlo', 'monospace'],
      },
      letterSpacing: {
        tightest: '-0.055em',
        wider2: '0.18em',
      },
      transitionTimingFunction: {
        silk: 'cubic-bezier(0.22, 1, 0.36, 1)',
      },
      screens: {
        xs: '420px',
      },
    },
  },
  plugins: [],
};

export default config;
