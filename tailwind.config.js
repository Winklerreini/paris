/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ['var(--font-cormorant)', 'serif'],
        body: ['var(--font-dm-sans)', 'sans-serif'],
      },
      colors: {
        cream: '#C5C0B8',
        charcoal: '#1A1A1A',
        blush: '#C9A882',
        muted: '#6E6A64',
        sage: '#6B7B5E',
      },
    },
  },
  plugins: [],
};
