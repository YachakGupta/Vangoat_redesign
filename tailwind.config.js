/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ["'Bebas Neue'", "sans-serif"],
        body: ["'DM Sans'", "sans-serif"],
      },
      colors: {
        vangoat: {
          black: "#0A0A0A",
          white: "#FAFAFA",
          accent: "#C8FF00",   // tactical neon-lime accent
          gray: "#F2F2F2",
          mid: "#888888",
        }
      }
    }
  },
  plugins: [],
}
