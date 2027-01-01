/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        maroon: {
          DEFAULT: '#743B36',
          dark: '#592B27',
          light: '#8E4D47',
        },
        gold: {
          DEFAULT: '#C6A15B',
          light: '#DFC48C',
          dark: '#A4813E',
        },
        ivory: {
          DEFAULT: '#F7F0E3',
          light: '#FCF9F2',
          warm: '#EFE4D0',
        },
        champagne: '#E8D8BD',
        blush: '#D9B8A7',
        sage: '#52634C',
        brown: '#493224',
      },
      fontFamily: {
        script: ['"Great Vibes"', 'cursive'],
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['Poppins', 'system-ui', 'sans-serif'],
        gujarati: ['"Noto Sans Gujarati"', '"Shruti"', 'sans-serif'],
      },
      backgroundImage: {
        'royal-pattern': "radial-gradient(rgba(198, 161, 91, 0.14) 1px, transparent 1px)",
      },
    },
  },
  plugins: [],
}
