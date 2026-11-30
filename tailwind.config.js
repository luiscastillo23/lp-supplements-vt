/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        'brand-lime': '#C8F550',
        'brand-dark': '#141613',
        'brand-gray': '#F3F4F1',
        'brand-card-light': '#E8EAE5',
        'brand-sage': '#9DA69C',
        'brand-white': '#FFFFFF',
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', 'sans-serif'],
      },
      backgroundImage: {
        'hero-sage': 'linear-gradient(135deg, #B5BEB4 0%, #9DA69C 50%, #7E877D 100%)',
      },
    },
  },
  plugins: [],
};
