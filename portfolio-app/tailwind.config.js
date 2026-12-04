/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      colors: {
        bg: {
          primary: 'rgb(var(--background) / <alpha-value>)',
          secondary: 'rgb(var(--surface) / <alpha-value>)',
          card: 'rgb(var(--panel) / <alpha-value>)',
          border: 'rgb(var(--line) / <alpha-value>)',
        },
        accent: 'rgb(var(--accent) / <alpha-value>)',
        text: {
          primary: 'rgb(var(--foreground) / <alpha-value>)',
          secondary: 'rgb(var(--secondary) / <alpha-value>)',
          muted: 'rgb(var(--muted) / <alpha-value>)',
        },
      },
    },
  },
  plugins: [],
}
