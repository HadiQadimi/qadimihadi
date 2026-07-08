/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    screens: {
      sm: '640px',
      md: '768px',
      lg: '1100px',
      xl: '1280px',
    },
    colors :{
      primary_1:"#121481",
      primary_2: '#FCBF49',
      primary_3: '#D62828',
      primary_4: '#F77F00',
      white: '#EEF7FF',
      hobby: "#2E2D56",
      cardback:"#DDE6ED",

    },
    fontFamily: {
      sans: ['Vazir', 'Vazir'],
      serif: ['Vazir', 'Vazir'],
      main_font:['font-Vazir']
    },
    extend: {
      
    },
  },
  plugins: [],
};
