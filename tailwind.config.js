/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        cream: {
          DEFAULT: '#faf5ec',
          soft: '#f4ecdd',
          paper: '#f6efdf',
        },
        blush: {
          DEFAULT: '#e7b8b0',
          soft: '#f0d0ca',
          dust: '#d99b91',
        },
        lavender: {
          DEFAULT: '#b6a6c9',
          soft: '#d3c8e0',
          deep: '#8d7ba6',
        },
        plum: {
          DEFAULT: '#2c2137',
          deep: '#1d1626',
          soft: '#3a2c49',
        },
        bark: {
          DEFAULT: '#3d3027',
          soft: '#5a4636',
        },
        gold: {
          DEFAULT: '#c9a96a',
          soft: '#e2c999',
        },
        coral: {
          DEFAULT: '#ed9aa6',
          soft: '#f8cdd3',
        },
        butter: {
          DEFAULT: '#f3d892',
          soft: '#f9ecc4',
        },
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['"Jost"', 'system-ui', 'sans-serif'],
        hand: ['"Caveat"', 'cursive'],
      },
      boxShadow: {
        soft: '0 8px 32px rgba(29, 22, 38, 0.12)',
        lift: '0 18px 48px rgba(29, 22, 38, 0.18)',
        paper: '0 2px 3px rgba(61, 48, 39, 0.08), 0 12px 32px rgba(61, 48, 39, 0.12)',
      },
    },
  },
  plugins: [],
}
