/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        burgundy: {
          DEFAULT: '#800020',
          dark: '#600018',
          light: '#A0002A'
        },
        'rose-gold': {
          DEFAULT: '#B76E79',
          dark: '#9A5A64',
          light: '#D4A5B3'
        },
        ivory: '#F5F5F5',
        charcoal: '#2E2E2E'
      },
      fontFamily: {
        'cinzel': ['Cinzel Decorative', 'serif'],
        'sans': ['Open Sans', 'sans-serif']
      },
      backdropBlur: {
        'xs': '2px',
      },
      animation: {
        'bounce': 'bounce 1s infinite',
        'ping': 'ping 1s cubic-bezier(0, 0, 0.2, 1) infinite',
        'pulse': 'pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      }
    },
  },
  plugins: [],
};