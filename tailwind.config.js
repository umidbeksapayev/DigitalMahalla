/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Plus Jakarta Sans', 'sans-serif'],
        display: ['Syne', 'sans-serif'],
      },
      colors: {
        primary: {
          50: '#f0f9f4',
          100: '#dcf1e6',
          200: '#bbe3ce',
          300: '#8bcead',
          400: '#56b284',
          500: '#339966',
          600: '#247a50',
          700: '#1d6241',
          800: '#194e35',
          900: '#16402c',
          950: '#0b2419',
        },
        accent: {
          400: '#fb923c',
          500: '#f97316',
          600: '#ea6a0a',
        }
      }
    },
  },
  plugins: [],
}
