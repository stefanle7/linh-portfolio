/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        cream: '#f3ede1',
        'cream-2': '#efe7d8',
        paper: '#fbf8f1',
        ink: '#2a2622',
        'ink-soft': '#5d564e',
        pink: '#f3aacb',
        'pink-deep': '#e986b4',
        'pink-soft': '#f7cbdf',
        line: '#d9cfbd',
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'serif'],
        ital: ['"Cormorant Garamond"', 'serif'],
        script: ['"Parisienne"', 'cursive'],
        sans: ['"Jost"', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
