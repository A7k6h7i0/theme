/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        forest: "#18372b",
        moss: "#6d8b74",
        sage: "#8faf9b",
        mint: "#a8d0bf",
        terra: "#c96f4a",
        sand: "#e9e0cf",
        cream: "#f6f2ea",
        ink: "#18201b",
      },
      fontFamily: {
        display: ["Fraunces", "Georgia", "serif"],
        body: ["Space Grotesk", "Manrope", "ui-sans-serif", "system-ui", "sans-serif"],
      },
      boxShadow: {
        glow: "0 20px 70px rgba(24, 55, 43, 0.18)",
      },
    },
  },
  plugins: [],
};
