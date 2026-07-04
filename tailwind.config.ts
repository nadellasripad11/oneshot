import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        bg: {
          primary: '#000',
          secondary: 'rgba(0,0,0,0.35)',
          card: 'rgba(0,0,0,0.5)',
        },
        text: {
          primary: '#ffffff',
          secondary: 'rgba(255,255,255,0.65)',
        },
        border: {
          light: 'rgba(255,255,255,0.12)',
        },
        accent: '#ffffff',
        success: '#10b981',
        warning: '#f59e0b',
        error: '#ef4444',
      },
      fontFamily: {
        sans: ['system-ui', '-apple-system', 'sans-serif'],
        mono: ['Menlo', 'monospace'],
      },
      fontWeight: {
        normal: '400',
        medium: '500',
        semibold: '600',
        bold: '700',
      },
      borderRadius: {
        DEFAULT: '3px',
        sm: '2px',
        md: '4px',
        lg: '6px',
      },
      boxShadow: {
        sm: '0 2px 8px rgba(0, 0, 0, 0.4)',
        md: '0 8px 16px rgba(0, 0, 0, 0.5)',
        lg: '0 16px 24px rgba(0, 0, 0, 0.6)',
      },
      spacing: {
        xs: '2px',
        sm: '4px',
        md: '8px',
        lg: '16px',
        xl: '32px',
        '2xl': '64px',
        '3xl': '96px',
      },
      letterSpacing: {
        tight: '-0.02em',
        normal: '0em',
        wide: '0.04em',
      },
    },
  },
  plugins: [],
};

export default config;
