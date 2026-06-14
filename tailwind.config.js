/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,jsx}",
    "./components/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          DEFAULT: "#F5A623",
          dark: "#D98E0B",
        },
        navy: {
          DEFAULT: "#0C2233",
          light: "#16324c",
        },
        ink: "#1F2937",
      },
      fontFamily: {
        sans: ["var(--font-sans)", "ui-sans-serif", "system-ui", "sans-serif"],
      },
      keyframes: {
        spinSlow: {
          from: { transform: "rotate(0deg)" },
          to: { transform: "rotate(360deg)" },
        },
      },
      animation: {
        spinSlow: "spinSlow 12s linear infinite",
      },
    },
  },
  plugins: [],
};
