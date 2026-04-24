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
        charcoal: '#2B2620',
        blush: '#A88B6E',
        muted: '#6B665F',
        sage: '#6B7B5E',
      },
    },
  },
  plugins: [],
};
