/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        maxprocess_blue: {
          50: '#e5f1ff',
          100: '#cce4fe',
          200: '#99c9ff',
          300: '#65afff',
          400: '#3294ff',
          500: '#003066',
          600: '#002751',
          700: '#001d3d',
          800: '#001328',
          900: '#000914',
          950: '#00040a',
        },
        maxprocess_teal: {
          50: '#e5fefe',
          100: '#ccfefd',
          200: '#99fefc',
          300: '#67fdfb',
          400: '#34fdfa',
          500: '#008886',
          600: '#006c6b',
          700: '#005150',
          800: '#003635',
          900: '#001b1a',
          950: '#000d0d',
        },
      },
    },
  },
  theme: {
    extend: {
      fontFamily: {
        sans: ["Open Sans", "sans-serif"],
      },
      colors: {
        maxprocess_blue: {
          50: '#e5f1ff',
          100: '#cce4fe',
          200: '#99c9ff',
          300: '#65afff',
          400: '#3294ff',
          500: '#003066',
          600: '#002751',
          700: '#001d3d',
          800: '#001328',
          900: '#000914',
          950: '#00040a',
        },
        maxprocess_teal: {
          50: '#e5fefe',
          100: '#ccfefd',
          200: '#99fefc',
          300: '#67fdfb',
          400: '#34fdfa',
          500: '#008886',
          600: '#006c6b',
          700: '#005150',
          800: '#003635',
          900: '#001b1a',
          950: '#000d0d',
        },
      },
    },
  },
  plugins: [],
}
