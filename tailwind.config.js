/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./www/**/*.html", "./www/**/*.js"],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'Roboto', 'sans-serif'],
        display: ['Plus Jakarta Sans', 'system-ui', '-apple-system', 'Roboto', 'sans-serif'],
      },
      colors: {
        navy: {
          850: '#172033',
          900: '#0f172a',
          950: '#090e1a',
        }
      }
    }
  },
  plugins: [],
};
