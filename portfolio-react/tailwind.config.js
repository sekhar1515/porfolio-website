/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Bricolage Grotesque"', 'Inter', 'system-ui', 'sans-serif'],
        serif: ['"Instrument Serif"', 'Georgia', 'serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
        deva: ['"Tiro Devanagari Hindi"', 'serif'],
      },
      colors: {
        ink: '#F4F1EA',
        muted: '#8E8C96',
        dim: '#56545E',
        night: '#07070B',
        panel: '#0E0E14',
        saffron: '#FF9F1C',
        ember: '#FF6B2C',
        violet: '#8B5CF6',
        mint: '#2DD4BF',
      },
    },
  },
  plugins: [],
};
