import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        bite: {
          50:  '#fff5f5',
          100: '#ffe3e3',
          200: '#ffbdbd',
          300: '#ff9090',
          400: '#ff7676',
          500: '#ff4d4d',
          600: '#e63333',
          700: '#c22020',
          800: '#9e1818',
          900: '#7a1414',
        },
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'system-ui', 'sans-serif'],
      },
      borderRadius: {
        '2xl': '1rem',
        '3xl': '1.5rem',
      },
    },
  },
  plugins: [],
};

export default config;
