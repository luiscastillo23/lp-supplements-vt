/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        'brand-lime': '#D9FD9A',
        'brand-dark': '#181818',
        'brand-gray': '#EEEEEE',
        'brand-card-light': '#EEEEEE',
        'brand-sage': '#B4B7B5',
        'brand-white': '#FFFFFF',
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'system-ui', '-apple-system', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
