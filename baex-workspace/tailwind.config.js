const { createGlobPatternsForDependencies } = require('@nx/angular/tailwind');
const { join } = require('path');

/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    join(__dirname, 'apps/**/!(*.stories|*.spec).{ts,html}'),
    join(__dirname, 'libs/**/!(*.stories|*.spec).{ts,html}'),
    ...createGlobPatternsForDependencies(__dirname),
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: 'var(--baexpress-primary-500)',
          50: 'var(--baexpress-primary-50)',
          100: 'var(--baexpress-primary-100)',
          200: 'var(--baexpress-primary-200)',
          300: 'var(--baexpress-primary-300)',
          400: 'var(--baexpress-primary-400)',
          500: 'var(--baexpress-primary-500)',
          600: 'var(--baexpress-primary-600)',
          700: 'var(--baexpress-primary-700)',
          800: 'var(--baexpress-primary-800)',
          900: 'var(--baexpress-primary-900)',
          A100: 'var(--baexpress-primary-A100)',
          A200: 'var(--baexpress-primary-A200)',
          A400: 'var(--baexpress-primary-A400)',
          A700: 'var(--baexpress-primary-A700)',
        },
        secondary: '#64748b',
        success: '#22c55e',
        danger: '#ef4444',
      },
    },
  },
  plugins: [],
};
