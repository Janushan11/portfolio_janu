/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  content: ['./index.html', './qa-experience.html', './assets/js/**/*.js'],
  theme: {
    extend: {
      colors: {
        primary: { DEFAULT: '#0066FF', dark: '#0052CC', light: '#F0F7FF', 50: '#F0F7FF', 100: '#E0EDFF', 400: '#4D94FF', 500: '#0066FF', 600: '#0052CC' },
        navy: '#0F172A',
        ink: { 900: '#040B14', 800: '#0A1422', 700: '#111D2E', 600: '#1A283C' },
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'system-ui', '-apple-system', 'Segoe UI', 'Roboto', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'Menlo', 'monospace'],
      },
      boxShadow: {
        glow: '0 10px 40px -10px rgba(0, 102, 255, 0.55)',
        card: '0 1px 2px rgba(15, 23, 42, 0.04), 0 8px 24px -12px rgba(15, 23, 42, 0.12)',
      },
      maxWidth: { site: '76rem' },
    },
  },
  plugins: [],
};
