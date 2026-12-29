import typography from '@tailwindcss/typography';

export default {
  darkMode: ['selector', '[data-theme="dark"]'],
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      fontFamily: {
        serif: ['Newsreader Variable', 'Newsreader Fallback', 'Georgia', 'serif'],
        sans: ['Figtree', 'Figtree Fallback', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'IBM Plex Mono', 'monospace'],
      },
      colors: {
        brand: {
          gold: '#EAAA00',
          orange: '#B86E00',
          blue: '#0066E9',
          surface: '#F6F6F6',
          code: '#EFEFEF',
        },
      },
    },
  },
  plugins: [typography],
};
