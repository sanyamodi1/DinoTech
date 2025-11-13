/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {},
  },
  plugins: [
    function({ addUtilities }) {
      const newUtilities = {
        '.text-stroke': {
          '-webkit-text-stroke': '2px #CCCCCC', // You can customize the stroke color and size
          'color': 'transparent', // Optional: Makes the text fill transparent, leaving only the stroke
        },
        '.text-stroke-2': {
          '-webkit-text-stroke': '1px white', // Stroke size 2px
          'color': 'transparent',
        },
      }

      addUtilities(newUtilities, ['responsive', 'hover'])
    }
  ],
}


