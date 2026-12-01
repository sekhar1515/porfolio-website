/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['-apple-system', 'BlinkMacSystemFont', '"SF Pro Display"', '"SF Pro Text"', 'Inter', '"Helvetica Neue"', 'Arial', 'sans-serif'],
      },
      colors: {
        ink: '#1d1d1f',
        gray: { DEFAULT: '#86868b', soft: '#6e6e73', line: '#d2d2d7', dark: '#424245' },
        mist: '#f5f5f7',
        tile: '#161617',
        blue: { DEFAULT: '#0071e3', hover: '#0077ed', sky: '#2997ff' },
      },
      letterSpacing: {
        tightest: '-0.045em',
        tighter2: '-0.03em',
      },
    },
  },
  plugins: [],
};
