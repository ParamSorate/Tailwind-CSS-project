/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        navy: {
          950: "#060816",
          900: "#111827",
          800: "#1f2937",
          700: "#374151",
        },
        gold: {
          400: "#f9c74f",
          500: "#f4b942",
          600: "#d98f0f",
        },
        violet: {
          400: "#8b5cf6",
          500: "#7c3aed",
          600: "#6d28d9",
        },
        sky: {
          400: "#38bdf8",
          500: "#0ea5e9",
          600: "#0284c7",
        },
      },
      fontFamily: {
        display: ["'Playfair Display'", "serif"],
        body: ["'Inter'", "sans-serif"],
      },
      boxShadow: {
        soft: "0 12px 35px rgba(17, 24, 39, 0.08)",
      },
    },
  },
  plugins: [],
};