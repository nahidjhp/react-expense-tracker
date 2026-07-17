/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: { vazir: ['Vazirmatn', 'sans-serif'] },
      colors: {
        ink: '#100F26',
        panel: '#1B1A3B',
        panel2: '#242256',
        gold: '#F2B705',
        teal: '#2DD4BF',
        rose: '#FB6F92',
        mist: '#9691C4',
        cream: '#F5F3EE',
      },
    },
  },
  plugins: [],
};
