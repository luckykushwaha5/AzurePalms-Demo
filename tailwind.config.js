/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#003366", // Deep Ocean Blue
        secondary: "#F5F5DC", // Sand Beige
        gold: "#D4AF37", // Luxury Gold
        premium: {
          900: "#0A0A0A",
          800: "#1A1A1A",
          700: "#2A2A2A",
        }
      },
      fontFamily: {
        serif: ["Playfair Display", "serif"],
        sans: ["Inter", "sans-serif"],
      },
    },
  },
  plugins: [],
}
