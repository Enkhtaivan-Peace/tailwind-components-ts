/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
    "./app/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: "#2C3E50",
          hovered: "#34495E",
        },
        secondary: {
          DEFAULT: "#8E44AD",
          hovered: "#9B59B6",
        },
        warning: {
          DEFAULT: "#F39C12",
          hovered: "#F1C40F",
        },
        danger: {
          DEFAULT: "#D35400",
          hovered: "#E67E22",
        },
        info: {
          DEFAULT: "#2980B9",
          hovered: "#3498DB",
        },
        success: {
          DEFAULT: "#27AE60",
          hovered: "#2ECC71",
        },
        bright: {
          DEFAULT: "#BDC3C7",
          hovered: "#ECF0F1",
        },
        disabled: {
          DEFAULT: "#7F8C8D",
          hovered: "#95A5A6",
        },
        transparentWhite: "rgba(255 , 255 , 255 , 0)",
        transparentBlack: "rgba(0 , 0 , 0 , .4)",
      },
    },
    fontFamily: {},
    plugins: [],
  },
};
