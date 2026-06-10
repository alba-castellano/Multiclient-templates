/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,jsx}",
    "./components/**/*.{js,jsx}",
    "./config/**/*.{js,jsx}"
  ],
  theme: {
    extend: {
      colors: {
        ink: "#151515",
        paper: "#fbfaf7",
        clay: "#c85f3f",
        moss: "#556b46",
        skyglass: "#dce9e8"
      },
      boxShadow: {
        soft: "0 22px 55px rgba(21, 21, 21, 0.12)"
      }
    }
  },
  plugins: []
};
