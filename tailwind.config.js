/** @type {import('tailwindcss').Config} */
export default {
   darkMode: 'class', // important
  content: [
     './index.html',
    './src/**/*.{js,jsx}',
  ],
  theme: {
    extend: {
      colors: {
        lightBg: 'hsl(0,0%,98%)',
        darkBg: 'hsl(235,21%,11%)',
      },
    },
  },
  plugins: [],
}

