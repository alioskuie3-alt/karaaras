/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        coffee: {
          50: '#faf7f5',
          100: '#f5efeb',
          200: '#eadcd2',
          300: '#dcc4b3',
          400: '#c9a589',
          500: '#b8896d',
          600: '#5c3d2e',
          700: '#4a3126',
          800: '#3d281f',
          900: '#2c1e17',
        },
        cream: {
          50: '#fefdfb',
          100: '#fdfaf5',
          200: '#faf3e6',
          300: '#f5e9d4',
          400: '#ecdcc0',
        },
        caramel: {
          50: '#fdf9f3',
          100: '#f9f0e0',
          200: '#f2dfc2',
          300: '#e9c99e',
          400: '#deb07a',
          500: '#c49a5a',
          600: '#a67c3c',
          700: '#8a6332',
          800: '#6f4d29',
          900: '#5a3e22',
        },
        burgundy: {
          50: '#fdf2f4',
          100: '#fce7eb',
          200: '#f9d0d9',
          300: '#f4a9ba',
          400: '#ec7891',
          500: '#7c2d3b',
          600: '#6b2432',
          700: '#5a1d2a',
          800: '#4a1723',
          900: '#3d121d',
        },
        sage: {
          50: '#f6f7f5',
          100: '#e9ebe6',
          200: '#d3d7cf',
          300: '#b5bfae',
          400: '#97a48e',
          500: '#7a8a6f',
          600: '#5e6d54',
        },
      },
      fontFamily: {
        persian: ['Vazirmatn', 'Tahoma', 'Arial', 'sans-serif'],
      },
      backgroundImage: {
        'hero-pattern': 'radial-gradient(circle at 20% 80%, rgba(92, 61, 46, 0.1) 0%, transparent 50%), radial-gradient(circle at 80% 20%, rgba(196, 154, 90, 0.1) 0%, transparent 50%)',
      },
    },
  },
  plugins: [],
}
