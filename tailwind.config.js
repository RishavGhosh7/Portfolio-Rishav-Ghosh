/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: "#0a0a0a",
          light: "#ffffff",
        },
        secondary: {
          DEFAULT: "#aaa6c3",
          light: "#374151",
        },
        tertiary: {
          DEFAULT: "#151030",
          light: "#f8fafc",
        },
        "black-100": {
          DEFAULT: "#100d25",
          light: "#ffffff",
        },
        "black-200": {
          DEFAULT: "#090325",
          light: "#f9fafb",
        },
        "white-100": {
          DEFAULT: "#f3f3f3",
          light: "#111827",
        },
      },
      boxShadow: {
        card: "0px 35px 120px -12px #211e35",
        "card-light": "0px 35px 120px -12px rgba(0,0,0,0.1)",
      },
      screens: {
        xs: "450px",
      },
      backgroundImage: {
        "hero-pattern": "url('/src/assets/herobg.png')",
      },
    },
  },
  plugins: [],
};
