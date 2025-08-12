/** @type {import('tailwindcss').Config} */
module.exports = {
  // NOTE: Update this to include the paths to all files that contain Nativewind classes.
  content: ["./app/**/*.{js,jsx,ts,tsx}", "./components/**/*.{js,jsx,ts,tsx}"],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        primary: '#FE8C00',
        white: {
          DEFAULT: '#FFFFFF',
          100: '#FaFaFa',
          200: '#FE8C00',
        },
        gray: {
          100: '#878787',
          200: '#878787',
        },
        dark: {
          100:'#181c2E',
        },
        error: '#F14141',
        success: '#00B87C',
      },
      fontFamily: {
        quicksand: ['Quicksand-Regular', 'sans-serif'],
        "quicksand-bold": ['Quicksand-Bold', 'sans-serif'],
        "quicksand-medium": ['Quicksand-Medium', 'sans-serif'],
        "quicksand-light": ['Quicksand-Light', 'sans-serif'],
        "quicksand-semibold": ['Quicksand-SemiBold', 'sans-serif'],
      }
    },
  },
  plugins: [],
};
