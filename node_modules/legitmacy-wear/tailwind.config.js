/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'brand': {
          'lime': '#B6FF3B',
          'dark': '#0C1A2B',
          'navy': '#0C1A2B',
          'accent': '#B6FF3B'
        }
      },
      fontSize: {
        'clamp-sm': 'clamp(0.875rem, 1vw, 1rem)',
        'clamp-base': 'clamp(1rem, 1.5vw, 1.25rem)',
        'clamp-lg': 'clamp(1.25rem, 2vw, 1.5rem)',
        'clamp-xl': 'clamp(1.5rem, 3vw, 2rem)',
        'clamp-2xl': 'clamp(1.875rem, 4vw, 2.25rem)',
        'clamp-3xl': 'clamp(2.25rem, 5vw, 3rem)',
      },
      animation: {
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      }
    },
  },
  plugins: [],
}
