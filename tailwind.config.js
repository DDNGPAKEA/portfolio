/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Archivo"', 'sans-serif'],
        sans: ['"Source Sans 3"', 'sans-serif'],
        mono: ['"IBM Plex Mono"', 'monospace'],
      },
      colors: {
        espresso: {
          50: '#f7f3ef',
          100: '#ece3d9',
          200: '#d8c5b2',
          300: '#bfa185',
          400: '#a37b5b',
          500: '#8a624a',
          600: '#6f4b37',
          700: '#56392a',
          800: '#3c271d',
          900: '#261913',
          950: '#170f0b',
        },
        ivory: {
          50: '#ffffff',
          100: '#faf7f2',
          200: '#f2ece3',
          300: '#e5dcd0',
        },
        gold: {
          300: '#ebd09a',
          400: '#dfb977',
          500: '#c89b54',
          600: '#a87d39',
          700: '#855f27',
        },
      },
    },
  },
  plugins: [],
}
