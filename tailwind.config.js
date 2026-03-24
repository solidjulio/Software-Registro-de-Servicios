/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ink: {
          50: '#f6f6f6',
          100: '#e7e7e7',
          200: '#d1d1d1',
          300: '#b0b0b0',
          400: '#888888',
          500: '#6d6d6d',
          600: '#5d5d5d',
          700: '#4f4f4f',
          800: '#262626',
          900: '#111111',
        },
        brand: {
          50: '#eef8f0',
          100: '#d8eedb',
          200: '#b3ddb8',
          300: '#86c58b',
          400: '#59a961',
          500: '#38873f',
          600: '#2c6e32',
          700: '#245629',
          800: '#1c441f',
          900: '#153416',
        },
        sun: {
          50: '#fffbea',
          100: '#fff2bf',
          200: '#fde68a',
          300: '#f8d24f',
          400: '#f0c21d',
          500: '#d9a90f',
          600: '#b9870b',
          700: '#94670d',
          800: '#785112',
          900: '#644313',
        },
      },
      fontFamily: {
        sans: ['"Avenir Next"', '"Segoe UI"', '"Helvetica Neue"', 'sans-serif'],
        display: ['"Iowan Old Style"', '"Palatino Linotype"', '"Book Antiqua"', 'serif'],
      },
      boxShadow: {
        panel: '0 18px 45px -20px rgba(17, 17, 17, 0.28)',
      },
      backgroundImage: {
        grid:
          'linear-gradient(to right, rgba(17,17,17,0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(17,17,17,0.08) 1px, transparent 1px)',
      },
    },
  },
  plugins: [],
};
