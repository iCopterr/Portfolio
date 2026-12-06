/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Space Grotesk', 'Segoe UI', 'sans-serif'],
        serif: ['Instrument Serif', 'Georgia', 'serif'],
        mono: ['IBM Plex Mono', 'Consolas', 'monospace'],
      },
      colors: {
        canvas: '#101719',
        surface: '#172124',
        ink: '#eeeae2',
        secondary: '#acb8b8',
        cyan: '#9ecac6',
        amber: '#d9bb85',
        rule: '#334144',
      },
    },
  },
  plugins: [],
}
