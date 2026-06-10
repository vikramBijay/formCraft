/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html','./src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: { sans: ['Inter','system-ui','sans-serif'], mono: ['JetBrains Mono','monospace'] },
      colors: {
        brand: { 50:'#f0f4ff',100:'#e0e9ff',200:'#c1d3fe',300:'#93b3fd',400:'#5f8afb',500:'#3b65f8',600:'#2246ed',700:'#1a33d4',800:'#1b2dab',900:'#1b2c87' },
        ink:   { 50:'#f8f9fc',100:'#f1f3f9',200:'#e4e7f0',300:'#cdd2e0',400:'#9aa3b8',500:'#6b7690',600:'#525c74',700:'#3d4660',800:'#28304d',900:'#171d35',950:'#0d1122' }
      }
    }
  },
  plugins: []
}
