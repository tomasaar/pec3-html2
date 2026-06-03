/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{html,js}"],
  theme: {
    extend: {
      colors: {
        // Estos deben ser los HEX exactos de tu PEC 2
        'primary': '#1e3967',
        'secondary': '#2c6d90',
        'aqua': '#4ab5b1',
        'warning': '#f7c64b',
        'danger': '#e67a4c',
        'surface': '#eff5fb',
        'surface-dark': '#d7e5f2',
      },
      fontFamily: {
        'montserrat': ['Montserrat', 'sans-serif'],
      },
      backgroundImage: {
        'header-gradient': 'linear-gradient(135deg, #162a4d 0%, #2c6d90 100%)',
        'footer-gradient': 'linear-gradient(135deg, #e67a4c, #2c6d90, #4ab5b1)',
        'hero-overlay': 'linear-gradient(180deg, rgba(30, 57, 103, 0.96), rgba(44, 109, 144, 0.92))',
        'body-gradient': 'radial-gradient(circle at top, rgba(44, 109, 144, 0.2), transparent 35%), linear-gradient(180deg, #eff5fb 0%, #e9eff5 100%)',
      }
    },
  },
  plugins: [],
}