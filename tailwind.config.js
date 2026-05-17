/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './src/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          black:     '#020805',
          green:     '#135029',
          orange:    '#FF7723',
          indigo:    '#4B0082',
          cyan:      '#00BCE3',
          lapis:     '#26619C',
          wine:      '#66023C',
          turquoise: '#40E0D0',
          gold:      '#EFBF04',
        },
      },
      fontFamily: {
        display: ["'Space Grotesk'", 'sans-serif'],
        serif:   ["'Playfair Display'", 'serif'],
        body:    ["'Inter'", 'sans-serif'],
      },
    },
  },
  plugins: [],
}
