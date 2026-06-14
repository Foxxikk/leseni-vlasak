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
          DEFAULT: "#EC6A2C",
          dark: "#CC551A",
        },
        navy: {
          DEFAULT: "#15181E",
          light: "#222831",
        },
        cream: "#F4F1EC",
        ink: "#1A1A1A",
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
