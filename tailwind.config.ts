import type { Config } from 'tailwindcss';

// Hope Arise design tokens: "Daybreak". See brand-dna.md.
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        linen: { DEFAULT: '#FBF6EE', 2: '#F4EADB' }, // morning light: page background
        clay: { DEFAULT: '#A64128', soft: '#D9714D', pale: '#F6DDD0' }, // terracotta sunrise: dominant brand
        dusk: { DEFAULT: '#2B2034', 2: '#3B2E46' }, // last of the night: deep text and dark sections
        sun: { DEFAULT: '#F2B544', pale: '#FBE7B9' }, // sunrise gold: accent and highlights
        bark: '#6B5A56', // body text on linen
        hairline: '#E7D9C6',
      },
      fontFamily: {
        serif: ['"Fraunces Variable"', 'Georgia', 'serif'],
        sans: ['"Nunito Sans"', 'system-ui', 'sans-serif'],
      },
      maxWidth: { page: '76rem' },
      borderRadius: { arch: '999px 999px 1.5rem 1.5rem' },
    },
  },
  plugins: [],
} satisfies Config;
