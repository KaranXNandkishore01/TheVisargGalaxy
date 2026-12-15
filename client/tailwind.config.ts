import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        obsidian: '#050505',
        midnight: '#080D1B',
        electric: '#087BFA',
        cyan: '#06BBD9',
        violetAccent: '#6366F1',
        muted: '#A1A1AA',
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'system-ui', 'sans-serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      backgroundImage: {
        'visarg-gradient': 'linear-gradient(135deg, #087BFA 0%, #06BBD9 100%)',
        'visarg-radial':
          'radial-gradient(circle at 50% 0%, rgba(8, 123, 250, 0.16), rgba(6, 187, 217, 0.04) 45%, transparent 75%)',
      },
    },
  },
  plugins: [],
};

export default config;
